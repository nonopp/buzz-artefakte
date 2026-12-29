// UDS Tickets: Kanban-Board pro Kanal auf Buzz-Tasks (NIP-AR, type buzz.task).
// Menschen und Agents sind gleichwertig: Agents signieren mit ihrem eigenen Schlüssel.
import { createStore, STATUSES, MAX_ASSIGNEES, shortId, findTicket, sortColumn } from "./store.js";
import { LOCALES, OVERRIDE_KEY, detectLocale, matchLocale, translator, localeTag } from "./i18n.js";
import { buzzKit, ensureStyle } from "../../shared/buzz-kit.js";

export const inject = ["react", "pages", "panels", "agents", "relay", "conversation"];

const TARGET = /^uds-tickets:([0-9a-f-]{36})$/;
const targetOf = (channel) => `uds-tickets:${channel}`;
// Tabler "layout-kanban" (currentColor, Strich 2) wie die Buzz-Icons.
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4l6 0"/><path d="M14 4l6 0"/><path d="M4 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M14 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/></svg>';
const ICON = "data:image/svg+xml," + encodeURIComponent(SVG);
const COLUMNS = ["todo", "in_progress", "review", "done"];
const LAST = "uds.tickets.channel";
const ALL = "*"; // Pseudo-Kanal „Alle Kanäle“
const SELECT_STYLE = { width: "100%", boxSizing: "border-box", font: "inherit", color: "inherit", padding: "8px 10px",
  background: "var(--surface-input, transparent)", border: "1px solid var(--border-standard, rgba(127,127,127,.3))", borderRadius: "var(--radius-control, 8px)" };
const readOverride = () => { try { return localStorage.getItem(OVERRIDE_KEY) || ""; } catch { return ""; } };

// Buzz-Links: Das Host-Markdown verlinkt nur http(s)/mailto automatisch. Nackte buzz://-URLs
// werden deshalb vor dem Rendern in Markdown-Links umgewandelt, und beim Einfügen wird ein
// Community-Link (…/open/message?…) in die buzz://-Form umgeschrieben – wie im Composer.
const CHANNEL_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,255}$/;
const HEX64_RE = /^[a-f0-9]{64}$/i;
const BUZZ_URL_HEAD = /^buzz:\/\/(channel\/|message[\/?]|dm\/|agent\/|settings|plugin|entity\/)/i;

function trimUrlTail(u) {
  let s = u;
  for (;;) {
    const c = s.slice(-1);
    if (!c) break;
    if (c === ")" && (s.match(/\)/g) || []).length > (s.match(/\(/g) || []).length) { s = s.slice(0, -1); continue; }
    if (".,;:!?'\"”’»>]".indexOf(c) !== -1) { s = s.slice(0, -1); continue; }
    break;
  }
  return s;
}

// Nackte buzz://-URLs in Textsegmenten (außerhalb von Code) in [url](<url>) verwandeln.
function linkifyBuzzSegment(text) {
  if (text.indexOf("buzz://") === -1) return text;
  let out = "", i = 0;
  while (i < text.length) {
    const start = text.indexOf("buzz://", i);
    if (start === -1) { out += text.slice(i); break; }
    const prev = start > 0 ? text[start - 1] : "";
    if (prev && /[\w(<"'[=\/]/.test(prev)) { out += text.slice(i, start + 7); i = start + 7; continue; }
    let end = start + 7;
    while (end < text.length && !/[\s<>\[\]()]/.test(text[end])) end++;
    const url = trimUrlTail(text.slice(start, end));
    if (!BUZZ_URL_HEAD.test(url)) { out += text.slice(i, start + 7); i = start + 7; continue; }
    out += text.slice(i, start) + "[" + url + "](<" + url + ">)";
    i = start + url.length;
  }
  return out;
}

export function linkifyBuzz(md) {
  if (typeof md !== "string" || md.indexOf("buzz://") === -1) return md;
  let fence = false;
  let open = "";
  return md.split("\n").map((line) => {
    const f = /^\s*(```|~~~)/.exec(line);
    if (f) { if (!fence) { fence = true; open = f[1]; } else if (f[1] === open) { fence = false; open = ""; } return line; }
    if (fence) return line;
    const parts = line.split(/(`+[^`]*`+)/);
    return parts.map((part, idx) => (idx % 2 === 1 ? part : linkifyBuzzSegment(part))).join("");
  }).join("\n");
}

// Community-Link (…/open/message?channel=…&id=…[&thread=…] oder …/open/channel/<id>) → buzz://-Form.
export function buzzLinkFromUrl(text) {
  const s = String(text || "").trim();
  const m = /^https?:\/\/[^\/\s?#]+\/open\/(.+)$/i.exec(s);
  if (!m) return null;
  const rest = m[1];
  const msg = /^message\?([^\s#]*)$/.exec(rest);
  if (msg) {
    let q;
    try { q = new URLSearchParams(msg[1]); } catch { return null; }
    const ch = q.get("channel") || "", id = q.get("id") || "", th = q.get("thread");
    if (!CHANNEL_RE.test(ch) || !HEX64_RE.test(id)) return null;
    if (th !== null && !HEX64_RE.test(th)) return null;
    return "buzz://message?channel=" + ch + "&id=" + id + (th ? "&thread=" + th : "");
  }
  const ch = /^channel\/([^\/\s?#]+)(?:\/([a-f0-9]{64}))?$/i.exec(rest);
  if (ch && CHANNEL_RE.test(ch[1])) return "buzz://channel/" + ch[1] + (ch[2] ? "/" + ch[2].toLowerCase() : "");
  return null;
}

export function apply(ctx) {
  const React = ctx.react;
  const kit = buzzKit(ctx);
  const { h, ui, Btn, TextInput, FieldBox, muted } = kit;
  // Host-Markdown aus der Unterhaltung: erkennt Links (buzz://, https://) und macht sie anklickbar.
  const Markdown = ctx.conversation?.ui?.Markdown;
  ensureStyle("uds-tickets-css", ".uds-tk-carddesc p,.uds-tk-carddesc ul,.uds-tk-carddesc ol,.uds-tk-carddesc blockquote{margin:0 !important}.uds-tk-carddesc ul,.uds-tk-carddesc ol{padding-left:1.1em}.uds-tk-labels{scrollbar-width:none}.uds-tk-labels::-webkit-scrollbar{display:none}");
  // Sprache: Override aus localStorage, sonst Systemsprache, sonst Englisch (siehe i18n.js).
  let locale = detectLocale(readOverride());
  const localeSubs = new Set();
  const trCache = new Map();
  function t(key, vars) {
    let f = trCache.get(locale);
    if (!f) { f = translator(locale); trCache.set(locale, f); }
    return f(key, vars);
  }
  function setLocale(next) {
    const id = matchLocale(next);
    if (!id) return;
    locale = id;
    try { localStorage.setItem(OVERRIDE_KEY, id); } catch { /* ohne Speicher */ }
    localeSubs.forEach((f) => f());
  }
  function useLocale() {
    const [, force] = React.useState(0);
    React.useEffect(() => {
      const f = () => force((n) => n + 1);
      localeSubs.add(f);
      return () => { localeSubs.delete(f); };
    }, []);
    return locale;
  }
  const st = (status) => t("status." + status);
  const allEntry = () => ({ id: ALL, special: true, name: t("board.allChannels"), hint: t("board.allChannelsHint"), type: "all", dm: false, last: 0 });

  const session = () => ctx.relay.snapshot()?.session;
  const store = createStore(session, t);
  const agentSession = (client) => (ctx.agents.relay?.(client?.key)?.snapshot() ?? ctx.relay.snapshot())?.session;
  const agentStore = (client) => createStore(() => agentSession(client), t);

  // Mitglieder eines Kanals mit Namen; Agents nach ihrem Profil markiert.
  async function membersIn(s, channel) {
    const row = s?.channels?.list?.()?.channels?.find((c) => c.id === channel);
    const keys = [...new Set(row?.members ?? [])];
    if (keys.length && s.profiles?.ensure) { try { await s.profiles.ensure(keys); } catch { /* Namen optional */ } }
    const prof = s?.profiles?.snapshot?.() ?? new Map();
    return keys.map((pk) => ({ pubkey: pk, name: prof.get(pk)?.name || pk.slice(0, 8), agent: Boolean(prof.get(pk)?.isAgent) }))
      .sort((a, b) => (a.agent - b.agent) || a.name.localeCompare(b.name, localeTag(locale)));
  }
  const members = (channel) => membersIn(session(), channel);
  const profileOf = (pk) => session()?.profiles?.snapshot?.()?.get(pk);
  const agentOf = (people, pk) => people.find((p) => p.pubkey === pk)?.agent ?? Boolean(profileOf(pk)?.isAgent);
  function nameOf(people, pk) {
    const p = people.find((x) => x.pubkey === pk);
    if (p) return p.name;
    return session()?.profiles?.snapshot?.()?.get(pk)?.name || pk.slice(0, 8);
  }

  // Untertickets: Kinder eines Tickets und alle Nachfahren (gegen Zyklen beim Umhängen).
  const childrenOf = (list, id) => { const ch = list.find((x) => x.id === id)?.channel; return list.filter((t) => t.parent === id && t.channel === ch); };
  function descendants(list, id) {
    const out = new Set(), todo = [id];
    while (todo.length) { const cur = todo.pop(); for (const c of list) if (c.parent === cur && !out.has(c.id)) { out.add(c.id); todo.push(c.id); } }
    return out;
  }
  const progress = (kids) => { const live = kids.filter((k) => k.status !== "cancelled"); return { done: live.filter((k) => k.status === "done").length, all: live.length }; };

  // Kurz-ID zum Referenzieren: Klick kopiert „#23df51“, Rechtsklick öffnet das Kopiermenü.
  function IdChip({ ticket, onMenu }) {
    const [copied, setCopied] = React.useState(false);
    const ref = "#" + shortId(ticket.id);
    const copy = async (e) => {
      e.stopPropagation();
      try { await navigator.clipboard.writeText(ref); setCopied(true); setTimeout(() => setCopied(false), 1200); } catch { /* ohne Zwischenablage */ }
    };
    return h("button", { type: "button", onClick: copy, onContextMenu: (e) => onMenu?.(e, ticket),
      title: t("id.copy", { ref, id: ticket.id }), "aria-label": t("id.copyLabel", { ref }), "aria-haspopup": "menu",
      style: { all: "unset", cursor: "copy", fontFamily: "var(--font-mono, ui-monospace, monospace)", fontSize: "var(--text-caption, 12px)",
        color: "var(--text-metadata, var(--text-secondary))", padding: "0 2px", borderRadius: "4px", whiteSpace: "nowrap", flex: "0 0 auto" } },
      copied ? t("id.copied") : ref);
  }

  // Rechtsklick-Menü (auf der ID oder irgendwo auf der Karte): Kurz-ID oder volle UUID kopieren.
  function IdMenu({ at, ticket, onClose, closeRef }) {
    const [done, setDone] = React.useState("");
    React.useEffect(() => {
      if (!at) return;
      setDone("");
      const close = () => onClose();
      const key = (e) => { if (e.key === "Escape") onClose(); };
      document.addEventListener("pointerdown", close);
      document.addEventListener("keydown", key);
      window.addEventListener("blur", close);
      return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", key); window.removeEventListener("blur", close); };
    }, [at]);
    if (!at) return null;
    const ref = "#" + shortId(ticket.id);
    const copy = async (text, mark) => {
      try { await navigator.clipboard.writeText(text); setDone(mark); setTimeout(() => { setDone(""); onClose(); }, 800); } catch { onClose(); }
    };
    const item = (label, text, mark) => h("button", { type: "button", role: "menuitem",
      onPointerDown: (e) => { e.stopPropagation(); void copy(text, mark); },
      style: { all: "unset", display: "block", boxSizing: "border-box", width: "100%", cursor: "pointer", padding: "6px 10px",
        borderRadius: "6px", fontSize: "var(--text-body-sm, 13px)", color: "inherit", whiteSpace: "nowrap" } },
      done === mark ? (mark === "ref" ? t("id.copied") : t("id.copiedId")) : label);
    return h("div", { ref: closeRef, role: "menu", "aria-label": t("id.menuAria"), onPointerDown: (e) => e.stopPropagation(),
      onContextMenu: (e) => e.preventDefault(),
      style: { position: "fixed", left: Math.max(4, Math.min(at.x, (window.innerWidth || 1200) - 230)), top: Math.max(4, Math.min(at.y, (window.innerHeight || 800) - 96)),
        zIndex: 9999, minWidth: "210px", padding: "4px", borderRadius: "8px", background: "var(--surface-raised, var(--background-primary, #fff))",
        border: "1px solid var(--border-standard, rgba(127,127,127,.3))", boxShadow: "0 8px 24px rgba(0,0,0,.28)" } },
      item(t("id.copyCode", { ref }), ref, "ref"), item(t("id.copyId"), ticket.id, "id"));
  }

  // Farbige Zuständigkeits-Etiketten: Agents rot, Menschen in kühlen Tönen (fester Ton je Pubkey).
  const AGENT_HUE = 2;
  const HUMAN_HUES = [214, 262, 187, 152];
  const HUE_OF = new Map();
  function chipHue(pk, agent) {
    if (agent) return AGENT_HUE;
    const k = String(pk);
    if (!HUE_OF.has(k)) { let n = 0; for (let i = 0; i < k.length; i++) n = (n * 31 + k.charCodeAt(i)) % 997; HUE_OF.set(k, HUMAN_HUES[n % HUMAN_HUES.length]); }
    return HUE_OF.get(k);
  }
  const hueBg = (hue, a) => `hsl(${hue} 80% 50% / ${a})`;
  const dot = (hue, key) => h("span", { key, "aria-hidden": "true",
    style: { width: "6px", height: "6px", borderRadius: "999px", background: `hsl(${hue} 80% 48%)`, flex: "0 0 auto" } });
  function chip(name, agent, pk) {
    const hue = chipHue(pk, agent);
    return h("span", { key: pk, title: agent ? t("badge.agent") : t("badge.human"), "data-agent": agent ? "1" : "0",
      style: { display: "inline-flex", alignItems: "center", gap: "4px", flex: "0 0 auto", maxWidth: "170px", padding: "1px 8px 1px 6px",
        borderRadius: "999px", fontSize: "var(--text-caption, 12px)", lineHeight: 1.5, whiteSpace: "nowrap", overflow: "hidden",
        textOverflow: "ellipsis", color: "inherit", background: hueBg(hue, 0.16), border: `1px solid ${hueBg(hue, 0.5)}` } },
      dot(hue), (agent ? "🤖 " : "") + name);
  }

  // ---------- Formular (Anlegen und Bearbeiten) ----------
  function TicketDialog({ open, ticket, channel: fixed, channelChoices, initialStatus, initialParent, tickets = [], onClose, onSave, onCancelTicket, onOpenTicket, onNewChild }) {
    const [parent, setParent] = React.useState("");
    const [chan, setChan] = React.useState("");
    const [people, setPeople] = React.useState([]);
    const [title, setTitle] = React.useState("");
    const [desc, setDesc] = React.useState("");
    const [descEdit, setDescEdit] = React.useState(true);
    const [status, setStatus] = React.useState("todo");
    const [assignees, setAssignees] = React.useState([]);
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState("");
    React.useEffect(() => {
      if (!open) return;
      setTitle(ticket?.title ?? ""); setDesc(ticket?.description ?? ""); setDescEdit(!ticket?.description); setStatus(ticket?.status ?? initialStatus ?? "todo");
      setAssignees(ticket?.assignees ?? []); setError(""); setBusy(false);
      const pre = initialParent ? tickets.find((t) => t.id === initialParent) : null;
      setParent(ticket?.parent ?? pre?.id ?? "");
      setChan(ticket?.channel ?? pre?.channel ?? (fixed && fixed !== ALL ? fixed : ""));
    }, [open, ticket?.revision, initialParent]);
    React.useEffect(() => {
      if (!open || !chan) { setPeople([]); return; }
      let live = true;
      void members(chan).then((p) => { if (live) setPeople(p); }).catch(() => { if (live) setPeople([]); });
      return () => { live = false; };
    }, [open, chan]);
    const pickChannel = (id) => { setChan(id); setAssignees([]); setParent(""); };
    const toggle = (pk) => setAssignees((a) => a.includes(pk) ? a.filter((x) => x !== pk) : a.length >= MAX_ASSIGNEES ? a : [...a, pk]);
    async function save() {
      setBusy(true); setError("");
      try { await onSave({ title, description: desc, status, assignees, parent: parent || null }, chan); onClose(); }
      catch (e) { setError(String(e?.message ?? e)); } finally { setBusy(false); }
    }
    const statusMenu = ui?.Menu
      ? h(ui.Menu, { label: st(status) + " ▾", "aria-label": t("badge.status"), items: STATUSES.map((s) => ({ label: st(s), onSelect: () => setStatus(s) })) })
      : h("select", { value: status, onChange: (e) => setStatus(e.target.value), "aria-label": t("badge.status") }, ...STATUSES.map((s) => h("option", { key: s, value: s }, st(s))));
    const person = (p) => {
      const on = assignees.includes(p.pubkey);
      const hue = chipHue(p.pubkey, p.agent);
      return h("button", { key: p.pubkey, type: "button", role: "checkbox", "aria-checked": on, onClick: () => toggle(p.pubkey),
        disabled: !on && assignees.length >= MAX_ASSIGNEES,
        style: { display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", borderRadius: "999px", font: "inherit", cursor: "pointer", color: "inherit",
          border: "1px solid " + (on ? hueBg(hue, 0.6) : "var(--border-standard, rgba(127,127,127,.3))"),
          background: on ? hueBg(hue, 0.16) : "transparent" } },
        on ? "✓" : "", dot(hue), (p.agent ? "🤖 " : "") + p.name);
    };
    const choosing = !ticket && channelChoices?.length && !initialParent;
    const blocked = ticket ? descendants(tickets, ticket.id) : new Set();
    const parents = tickets.filter((t) => t.channel === chan && t.id !== ticket?.id && !blocked.has(t.id) && (t.status !== "cancelled" || t.id === parent));
    const kids = ticket ? childrenOf(tickets, ticket.id) : [];
    const selectStyle = SELECT_STYLE;
    const parentField = chan ? h(FieldBox, { label: t("dlg.parent") }, h("select", {
      value: parent, onChange: (e) => setParent(e.target.value), "aria-label": t("dlg.parentAria"), style: selectStyle,
    }, h("option", { value: "" }, t("dlg.noParent")), ...parents.map((x) => h("option", { key: x.id, value: x.id }, `#${shortId(x.id)} ${x.title}`)))) : null;
    const kidList = ticket ? h("div", { style: { display: "grid", gap: "6px" } },
      h("div", { style: { display: "flex", alignItems: "center", gap: "6px" } },
        h("span", { style: muted }, kids.length ? t("dlg.subticketsProgress", { done: progress(kids).done, all: progress(kids).all }) : t("dlg.subtickets")),
        onNewChild ? h("span", { style: { marginLeft: "auto" } }, h(Btn, { variant: "ghost", size: "sm", onClick: () => onNewChild(ticket) }, t("dlg.newChild"))) : null),
      kids.length ? h("ul", { "aria-label": t("dlg.subtickets"), style: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "4px" } },
        ...kids.map((k) => h("li", { key: k.id, style: { display: "flex", gap: "8px", alignItems: "center" } },
          h(kit.Badge, { title: t("badge.status") }, st(k.status)),
          h("button", { type: "button", onClick: () => onOpenTicket?.(k), style: { all: "unset", cursor: "pointer", overflowWrap: "anywhere", textDecoration: k.status === "done" || k.status === "cancelled" ? "line-through" : "none" } },
            h("span", { style: { fontFamily: "var(--font-mono, ui-monospace, monospace)", fontSize: "var(--text-caption, 12px)", color: "var(--text-metadata)" } }, "#" + shortId(k.id) + " "), k.title))))
        : h("span", { style: { ...muted, fontSize: "var(--text-body-sm, 13px)" } }, t("dlg.subticketsEmpty"))) : null;
    const channelField = choosing ? h(FieldBox, { label: t("dlg.channel") }, h("select", {
      value: chan, onChange: (e) => pickChannel(e.target.value), "aria-label": t("dlg.channel"), style: selectStyle,
    }, h("option", { value: "" }, t("dlg.channelPick")), ...channelChoices.map((c) => h("option", { key: c.id, value: c.id }, kit.label(c))))) : null;
    // Eingefügte Community-Links (…/open/message?…) werden zu buzz://-Links wie im Composer.
    const onDescPaste = (e) => {
      const txt = e.clipboardData?.getData?.("text/plain") || "";
      const link = buzzLinkFromUrl(txt);
      if (!link) return;
      e.preventDefault();
      const el = e.currentTarget;
      const from = typeof el.selectionStart === "number" ? el.selectionStart : desc.length;
      const to = typeof el.selectionEnd === "number" ? el.selectionEnd : from;
      setDesc(desc.slice(0, from) + link + desc.slice(to));
      const pos = from + link.length;
      requestAnimationFrame(() => { try { el.selectionStart = el.selectionEnd = pos; } catch {} });
    };
    const descInput = h("textarea", { value: desc, onChange: (e) => setDesc(e.target.value), onPaste: onDescPaste, rows: 4, "aria-label": t("dlg.description"),
        placeholder: t("dlg.descPlaceholder"),
        style: { width: "100%", boxSizing: "border-box", resize: "vertical", font: "inherit", color: "inherit", padding: "8px 10px",
          background: "var(--surface-input, transparent)", border: "1px solid var(--border-standard, rgba(127,127,127,.3))", borderRadius: "var(--radius-control, 8px)" } });
    const descBox = h("div", { style: { padding: "8px 10px", minHeight: "2.6em", border: "1px solid var(--border-standard, rgba(127,127,127,.3))",
        borderRadius: "var(--radius-control, 8px)", overflowWrap: "anywhere", maxHeight: "260px", overflowY: "auto" } },
      h(Markdown, { content: linkifyBuzz(desc), scale: "message", session: session(), openLink: () => { onClose(); return false; } }));
    const descField = h(FieldBox, { label: t("dlg.description") }, Markdown && desc.trim()
      ? h("div", { style: { display: "grid", gap: "6px" } },
          h("div", { role: "group", "aria-label": t("dlg.descEditorAria"), style: { display: "flex", gap: "6px" } },
            h(Btn, { variant: descEdit ? "subtle" : "ghost", size: "sm", onClick: () => setDescEdit(true), "aria-pressed": descEdit }, t("edit")),
            h(Btn, { variant: descEdit ? "ghost" : "subtle", size: "sm", onClick: () => setDescEdit(false), "aria-pressed": !descEdit }, t("preview"))),
          descEdit ? descInput : descBox)
      : descInput);
    const body = h("div", { style: { display: "grid", gap: "var(--space-3, 12px)" } },
      channelField,
      h(FieldBox, { label: t("dlg.title") }, h(TextInput, { value: title, onValueChange: setTitle, maxLength: 200, placeholder: t("dlg.titlePlaceholder"), "aria-label": t("dlg.title") })),
      descField,
      parentField,
      h("div", { style: { display: "flex", alignItems: "center", gap: "var(--space-2, 8px)" } }, h("span", { style: muted }, t("badge.status")), statusMenu),
      kidList,
      h("div", { style: { display: "grid", gap: "6px" } },
        h("span", { style: muted }, t("dlg.assignees", { n: MAX_ASSIGNEES })),
        people.length
          ? h("div", { role: "group", "aria-label": t("dlg.assigneesAria"), style: { display: "flex", flexWrap: "wrap", gap: "6px" } }, ...people.map(person))
          : h("span", { style: muted }, chan ? t("dlg.membersUnavailable") : t("dlg.pickChannelFirst"))),
      ticket ? h("span", { style: { ...muted, fontSize: "var(--text-body-sm, 13px)", display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" } }, h(IdChip, { ticket }),
        t("dlg.created", { creator: ticket.creator ? nameOf(people, ticket.creator) : t("unknown") })
        + (ticket.via ? " " + t("dlg.via", { via: nameOf(people, ticket.via) }) : "")
        + " · " + t("dlg.last", { editor: nameOf(people, ticket.editor), date: new Date(ticket.updatedAt * 1000).toLocaleString(localeTag(locale)) })) : null,
      error ? h("p", { role: "alert", style: { margin: 0, color: "var(--text-danger, #c00)" } }, error) : null);
    const actions = h(React.Fragment, null,
      ticket && ticket.status !== "cancelled" && onCancelTicket ? h(Btn, { variant: "ghost", onClick: async () => { setBusy(true); try { await onCancelTicket(); onClose(); } catch (e) { setError(String(e?.message ?? e)); setBusy(false); } } }, t("dlg.cancelTicket")) : null,
      h(Btn, { variant: "subtle", onClick: onClose }, t("close")),
      h(Btn, { variant: "prominent", onClick: save, loading: busy, disabled: !title.trim() || !chan }, ticket ? t("save") : t("create")));
    if (!ui?.Dialog) return open ? h("div", { role: "dialog", style: { ...kit.card, cursor: "default" } }, body, h("div", { style: { display: "flex", gap: 8 } }, actions)) : null;
    return h(ui.Dialog, { open, onOpenChange: (o) => { if (!o) onClose(); }, title: ticket ? t("dlg.titleEdit", { id: shortId(ticket.id) }) : initialParent ? t("dlg.titleNewSub") : t("dlg.titleNew"), actions }, body);
  }

  // ---------- Board ----------
  // channel: Kanal-ID oder ALL; channels: alle wählbaren Kanäle ({id, name}) für ALL.
  function Board({ channel, channels = [], toolbar, page = false, note }) {
    useLocale();
    const all = channel === ALL;
    const scope = all ? channels.map((c) => c.id) : [channel];
    const scopeKey = scope.join(",");
    const chanName = (id) => { const c = channels.find((x) => x.id === id); return c ? kit.label(c) : "#" + id.slice(0, 8); };
    const [, setNamesTick] = React.useState(0);
    const [tickets, setTickets] = React.useState([]);
    const [people, setPeople] = React.useState([]);
    const [status, setStatus] = React.useState("loading"); // "" | "loading" | "noChannels" | Meldung
    const [error, setError] = React.useState("");
    const [edit, setEdit] = React.useState(null); // {ticket} | {status} für neu
    const [showCancelled, setShowCancelled] = React.useState(false);
    const [onlyMine, setOnlyMine] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [dragOver, setDragOver] = React.useState(null);
    const [dragId, setDragId] = React.useState(null);
    const [dropMark, setDropMark] = React.useState(null); // {id, above}: Einfügemarke über/unter einer Karte
    const [idMenu, setIdMenu] = React.useState(null); // {ticket, x, y}: Rechtsklick-Menü zum Kopieren von ID/Code
    const openIdMenu = (e, tk) => { e.preventDefault(); e.stopPropagation(); setIdMenu({ ticket: tk, x: e.clientX, y: e.clientY }); };
    const frame = React.useRef(null);
    const fs = kit.useFullscreen(frame, frame);
    const viewer = session()?.viewer;

    const reload = React.useCallback(async (signal) => {
      try {
        if (!scope.length) { setTickets([]); setStatus(all ? "noChannels" : ""); return; }
        const list = await store.list(scope, signal);
        setTickets(list); setStatus(""); setError("");
        if (all) {
          const keys = [...new Set(list.flatMap((t) => [...t.assignees, t.creator, t.editor]).filter(Boolean))];
          const s = session();
          if (keys.length && s?.profiles?.ensure) { try { await s.profiles.ensure(keys); setNamesTick((n) => n + 1); } catch { /* Namen optional */ } }
        }
      } catch (e) { if (!signal?.aborted) setError(String(e?.message ?? e)); }
    }, [channel, scopeKey]);
    React.useEffect(() => {
      const ac = new AbortController();
      setTickets([]); setStatus("loading");
      void reload(ac.signal);
      if (all) setPeople([]); else void members(channel).then(setPeople).catch(() => setPeople([]));
      const timer = setInterval(() => { if (!document.hidden) void reload(ac.signal); }, 5000);
      return () => { ac.abort(); clearInterval(timer); };
    }, [channel, scopeKey, reload]);

    const replace = (t) => setTickets((all) => [t, ...all.filter((x) => x.id !== t.id)]);
    const replaceMany = (ts) => setTickets((all) => {
      const m = new Map(ts.map((x) => [x.id, x]));
      return all.map((x) => m.get(x.id) ?? x);
    });
    async function run(fn) {
      setError("");
      try {
        const r = await fn();
        if (Array.isArray(r)) replaceMany(r); else if (r) replace(r);
        return r;
      }
      catch (e) { setError(String(e?.message ?? e)); throw e; }
    }
    // Anzeigereihenfolge eines Status: manuell sortiert (order), sonst zuletzt geändert zuerst.
    const colAll = (s) => sortColumn(tickets.filter((x) => x.status === s));
    // Verschiebt t an Position index der Zielspalte s (0 = oben) und schreibt die neue
    // order; ein einziger Schreibvorgang, solange die Spalte schon nummeriert ist.
    const place = (t, s, index) => run(() => store.reorder(
      colAll(s).filter((x) => x.id !== t.id), { ...t, status: s }, index)).catch(() => {});
    // Statuswechsel per Menü: landet am Ende der Zielspalte.
    const move = (t, s) => t.status === s ? undefined : place(t, s, colAll(s).filter((x) => x.id !== t.id).length);
    // Neue Tickets kommen an den Anfang einer schon manuell sortierten Spalte.
    const topOrder = (s) => {
      const xs = tickets.filter((x) => x.status === s && Number.isFinite(x.order)).map((x) => x.order);
      return xs.length ? Math.min(...xs) - 1 : undefined;
    };

    const q = query.trim().toLowerCase();
    const idHit = q ? findTicket(tickets, q, t).ticket : null;
    const matches = (t) => !q || t.id === idHit?.id || t.title.toLowerCase().includes(q) || t.parent === idHit?.id;
    const show = (t) => (!onlyMine || t.assignees.includes(viewer) || t.creator === viewer) && matches(t);
    const byId = new Map(tickets.map((t) => [t.id, t]));
    const cols = showCancelled ? [...COLUMNS, "cancelled"] : COLUMNS;

    const statusNote = status === "loading" ? t("board.loading") : status === "noChannels" ? t("board.noChannels") : status;
    const card = (tk) => {
      const kids = childrenOf(tickets, tk.id), pr = progress(kids);
      const up = tk.parent ? byId.get(tk.parent) : null;
      const col = colAll(tk.status), pos = col.findIndex((x) => x.id === tk.id);
      const mark = dropMark && dropMark.id === tk.id && dragId !== tk.id ? dropMark : null;
      const onCardDrop = (e) => {
        e.preventDefault(); e.stopPropagation();
        const r = e.currentTarget.getBoundingClientRect();
        const above = e.clientY < r.top + r.height / 2;
        const id = e.dataTransfer.getData("text/x-ticket");
        setDragOver(null); setDropMark(null); setDragId(null);
        const src = tickets.find((x) => x.id === id);
        if (!src || src.id === tk.id) return;
        // Index in der Zielspalte ohne das gezogene Ticket: vor oder hinter dieser Karte.
        const rest = colAll(tk.status).filter((x) => x.id !== src.id);
        const i = rest.findIndex((x) => x.id === tk.id);
        if (i < 0) return;
        void place(src, tk.status, above ? i : i + 1);
      };
      return h("div", {
      key: tk.id, draggable: true, role: "listitem", onContextMenu: (e) => openIdMenu(e, tk),
      onDragStart: (e) => { e.dataTransfer.setData("text/x-ticket", tk.id); e.dataTransfer.effectAllowed = "move"; setDragId(tk.id); },
      onDragEnd: () => { setDragId(null); setDropMark(null); setDragOver(null); },
      onDragOver: (e) => {
        if (dragId === tk.id) return;
        e.preventDefault(); e.stopPropagation();
        const r = e.currentTarget.getBoundingClientRect();
        const above = e.clientY < r.top + r.height / 2;
        setDragOver(tk.status);
        setDropMark((m) => (m && m.id === tk.id && m.above === above ? m : { id: tk.id, above }));
      },
      onDragLeave: () => setDropMark((m) => (m && m.id === tk.id ? null : m)),
      onDrop: onCardDrop,
      style: { ...kit.card, cursor: "grab", gap: "6px", padding: "var(--space-3, 12px)",
        ...(mark ? { boxShadow: mark.above ? "0 -3px 0 0 var(--border-focus, #6366f1)" : "0 3px 0 0 var(--border-focus, #6366f1)" } : null) },
    },
      h("div", { style: { display: "flex", alignItems: "center", gap: "6px", minWidth: 0 } },
        h(IdChip, { ticket: tk, onMenu: openIdMenu }),
        all ? h("span", { style: { maxWidth: "100%", overflow: "hidden" } }, h(kit.Badge, { title: t("badge.channel") }, chanName(tk.channel))) : null),
      up ? h("button", { type: "button", onClick: () => setEdit({ ticket: up }), title: t("board.openParent"),
        style: { all: "unset", cursor: "pointer", fontSize: "var(--text-caption, 12px)", color: "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } },
        t("board.partOf", { id: shortId(up.id), title: up.title })) : null,
      h("button", { type: "button", onClick: () => setEdit({ ticket: tk }), style: { all: "unset", cursor: "pointer", fontWeight: 600, lineHeight: 1.35, overflowWrap: "anywhere" } }, tk.title),
      tk.description ? (Markdown
        ? h("div", { className: "uds-tk-carddesc", style: { ...muted, fontSize: "var(--text-body-sm, 13px)", lineHeight: 1.4, maxHeight: "2.9em", overflow: "hidden", overflowWrap: "anywhere" } },
            h(Markdown, { content: linkifyBuzz(tk.description), scale: "message", session: session() }))
        : h("span", { style: { ...muted, fontSize: "var(--text-body-sm, 13px)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" } }, tk.description)) : null,
      h("div", { style: { display: "flex", gap: "4px", alignItems: "center", minWidth: 0 } },
        h("div", { className: "uds-tk-labels", style: { display: "flex", flexWrap: "nowrap", gap: "4px", alignItems: "center", flex: "1 1 auto", minWidth: 0, overflowX: "auto", padding: "1px 0" } },
          pr.all ? h(kit.Badge, { key: "sub", title: t("board.subProgress", { done: pr.done, all: pr.all }), tone: pr.done === pr.all ? "success" : undefined }, `☑ ${pr.done}/${pr.all}`) : null,
          ...tk.assignees.map((pk) => chip(nameOf(people, pk), agentOf(people, pk), pk)),
          tk.assignees.length < MAX_ASSIGNEES ? h("button", { type: "button", key: "add-tag",
            onClick: (e) => { e.stopPropagation(); setEdit({ ticket: tk }); }, title: t("board.addAssignee"), "aria-label": t("board.addAssignee"),
            style: { all: "unset", cursor: "pointer", flex: "0 0 auto", display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: "20px", height: "20px", borderRadius: "999px", border: "1px dashed var(--border-standard, rgba(127,127,127,.45))",
              color: "var(--text-metadata, var(--text-secondary))", fontSize: "13px", lineHeight: 1 } }, "+") : null),
        h("span", { style: { marginLeft: "auto", flex: "0 0 auto" } },
          ui?.Menu ? h(ui.Menu, { "aria-label": t("board.changeStatus", { title: tk.title }), align: "end",
            items: [...STATUSES.filter((s) => s !== tk.status).map((s) => ({ label: "→ " + st(s), onSelect: () => move(tk, s) })),
              ...(pos > 0 ? [{ label: "↑ " + t("board.moveUp"), onSelect: () => place(tk, tk.status, pos - 1) }] : []),
              ...(pos >= 0 && pos < col.length - 1 ? [{ label: "↓ " + t("board.moveDown"), onSelect: () => place(tk, tk.status, pos + 1) }] : []),
              { label: t("board.edit"), onSelect: () => setEdit({ ticket: tk }) },
              ...(tk.status !== "cancelled" ? [{ label: t("board.newSub"), onSelect: () => setEdit({ status: "todo", parent: tk.id }) }] : [])] }) : null)));
    };

    const column = (s) => {
      const list = colAll(s).filter(show);
      const dropEnd = (e) => {
        e.preventDefault(); setDragOver(null); setDropMark(null); setDragId(null);
        const src = tickets.find((x) => x.id === e.dataTransfer.getData("text/x-ticket"));
        if (!src || src.status === s) return;
        void place(src, s, colAll(s).filter((x) => x.id !== src.id).length);
      };
      return h("section", {
        key: s, "aria-label": st(s), title: dragId ? t("board.dropToReorder") : undefined,
        onDragOver: (e) => { e.preventDefault(); setDragOver(s); setDropMark(null); },
        onDragLeave: () => setDragOver((d) => (d === s ? null : d)),
        onDrop: dropEnd,
        style: { flex: "1 1 240px", minWidth: "220px", display: "flex", flexDirection: "column", gap: "var(--space-2, 8px)", padding: "var(--space-2, 8px)",
          borderRadius: "var(--radius-card, 10px)", background: dragOver === s ? "var(--affordance-subtle-hover, rgba(127,127,127,.14))" : "var(--affordance-subtle, rgba(127,127,127,.06))",
          outline: dragOver === s ? "2px dashed var(--border-focus, #6366f1)" : "none" },
      },
        h("div", { style: { display: "flex", alignItems: "center", gap: "6px", padding: "2px 4px" } },
          h("strong", { className: "text-label-sm" }, st(s)), h(kit.CountBadge, { count: list.length, label: t("board.ticketsCount", { n: list.length }) }),
          s !== "cancelled" ? h("span", { style: { marginLeft: "auto" } }, h(Btn, { variant: "ghost", size: "sm", onClick: () => setEdit({ status: s }), "aria-label": t("board.newTicketIn", { status: st(s) }), title: t("board.newTicket") }, "+")) : null),
        h("div", { role: "list", style: { display: "grid", gap: "var(--space-2, 8px)", alignContent: "start", overflowY: "auto", minHeight: "60px" } },
          ...list.map(card),
          list.length || statusNote ? null : h("p", { style: { margin: "4px", ...muted, fontSize: "var(--text-body-sm, 13px)" } }, s === "todo" ? t("board.emptyTodo") : t("board.empty"))));
    };

    const sw = (label, checked, set) => ui?.Switch ? h(ui.Switch, { label, checked, onCheckedChange: set })
      : h("label", null, h("input", { type: "checkbox", checked, onChange: (e) => set(e.target.checked) }), " ", label);

    const actions = h(React.Fragment, null, h(kit.IconBtn, { icon: "refresh", label: t("refresh"), onClick: () => reload() }), fs.button);
    const headed = page || fs.full;
    return h(page ? kit.Panel : kit.Plain, { ref: frame, label: "Tickets", full: fs.full },
      headed ? h(kit.Header, { title: "Tickets", icon: ICON, status: statusNote, actions }) : null,
      h("div", { style: { display: "flex", gap: "var(--space-2, 8px)", alignItems: "center", flexWrap: "wrap", padding: "var(--space-3, 12px) var(--space-4, 16px)" } },
        toolbar ?? null,
        h(Btn, { variant: "prominent", size: "sm", onClick: () => setEdit({ status: "todo" }) }, t("board.newTicket")),
        h("div", { style: { flex: "0 1 260px", minWidth: "160px" } }, h(kit.Search, { value: query, onValueChange: setQuery, placeholder: t("board.searchPlaceholder"), label: t("board.searchLabel") })),
        sw(t("board.onlyMine"), onlyMine, setOnlyMine),
        sw(t("board.cancelled"), showCancelled, setShowCancelled),
        headed ? null : h("span", { className: "text-caption", style: { marginLeft: "auto", color: "var(--text-metadata)" } }, statusNote),
        headed ? null : actions),
      note ? h("p", { role: "status", className: "text-body-sm text-subtle", style: { margin: "0 var(--space-4, 16px) var(--space-2, 8px)" } }, note) : null,
      error ? h("p", { role: "alert", className: "uds-error", style: { margin: "0 var(--space-4, 16px) var(--space-2, 8px)" } }, error) : null,
      h("div", { style: { flex: 1, minHeight: page ? 0 : "320px", display: "flex", gap: "var(--space-3, 12px)", alignItems: "stretch", overflowX: "auto", padding: "0 var(--space-4, 16px) var(--space-4, 16px)" } },
        ...cols.map(column)),
      h(IdMenu, { at: idMenu, ticket: idMenu?.ticket, onClose: () => setIdMenu(null) }),
      h(TicketDialog, {
        open: Boolean(edit), ticket: edit?.ticket, initialStatus: edit?.status, initialParent: edit?.parent, tickets, channel, channelChoices: all ? channels : null,
        onOpenTicket: (k) => setEdit({ ticket: k }),
        onNewChild: (t) => setEdit({ status: "todo", parent: t.id }),
        onClose: () => setEdit(null),
        onSave: (f, ch) => edit?.ticket
          ? run(async () => {
              const was = edit.ticket.status;
              const saved = await store.update(edit.ticket, f);
              if (f.status === was) return saved;
              const rest = colAll(f.status).filter((x) => x.id !== saved.id);
              return store.reorder(rest, saved, rest.length);
            })
          : run(() => store.create(ch, { ...f, order: topOrder(f.status) })),
        onCancelTicket: edit?.ticket ? () => run(() => store.update(edit.ticket, { status: "cancelled" })) : undefined,
      }));
  }

  // ---------- Seite im App-Dock ----------
  function Page() {
    useLocale();
    const [chans, setChans] = React.useState([]);
    const [channel, setChannel] = React.useState(() => { try { return localStorage.getItem(LAST) || ALL; } catch { return ALL; } });
    const [note, setNote] = React.useState("");
    const [error, setError] = React.useState("");
    React.useEffect(() => {
      kit.channels().then((cs) => setChans(cs.filter((c) => !c.dm))).catch((e) => setError(String(e?.message ?? e)));
    }, []);
    React.useEffect(() => { if (chans.length && channel !== ALL && !chans.some((c) => c.id === channel)) setChannel(ALL); }, [chans]);
    const choose = (id) => { setChannel(id); setNote(""); try { localStorage.setItem(LAST, id); } catch { /* egal */ } };
    const beside = () => {
      const ok = ctx.panels.requestOpen({ target: targetOf(channel), channelId: channel });
      setNote(ok ? t("board.noteBeside") : t("board.noteBesideFail"));
    };
    const picker = h(kit.ChannelPicker, { channels: chans.length ? [allEntry(), ...chans] : [], value: channel, onChange: choose, size: "sm" });
    const all = channel === ALL;
    const lang = h("select", { value: locale, onChange: (e) => setLocale(e.target.value), "aria-label": t("board.languageAria"), title: t("board.language"),
      style: { ...SELECT_STYLE, width: "auto", padding: "4px 6px", fontSize: "var(--text-caption, 12px)" } },
      ...LOCALES.map((l) => h("option", { key: l.id, value: l.id }, l.label)));
    const toolbar = h(React.Fragment, null, picker,
      all ? null : h(Btn, { variant: "ghost", size: "sm", onClick: beside, title: t("board.besideTitle") }, t("board.beside")), lang);
    return h(Board, { key: channel, channel, channels: chans, page: true, toolbar, note: error || note });
  }
  ctx.pages.register({ id: "main", title: "Tickets", primary: true, layout: "workspace", placement: "dock", icon: ICON, component: Page });

  // ---------- Board neben dem Chat (Kanal-Menü → Tickets, oder tickets_open) ----------
  ctx.panels.register({
    id: "board",
    title: "Tickets",
    inline: false,
    keepOpen: true,
    matches: (target) => typeof target === "string" && TARGET.test(target),
    channelMenu: {
      label: "Tickets",
      eligible: (c, s) => !c.cached && !c.readOnly && c.channelType !== "dm" && (!c.viewerMembership || c.viewerMembership.joined) && (!c.members || c.members.includes(s?.viewer)),
    },
    component: ({ target, channelContext }) => {
      ctx.panels.useTabTitle?.("Tickets");
      const channel = (typeof target === "string" && TARGET.exec(target)?.[1]) || channelContext?.channelId;
      if (!channel) return h("p", { role: "status", style: { padding: 16 } }, t("noChannel"));
      return h(Board, { channel });
    },
  });

  // ---------- Seitenleiste: eigene offene Etiketten (Pendientes) ----------
  // Alles, wo ich (Person oder Agent) etikettiert bin und noch etwas zu tun ist:
  // todo (wartet auf jemanden), in_progress (läuft), review (wartet auf meine Prüfung).
  const PENDING = ["todo", "in_progress", "review"];
  const pendingBox = { list: [], chans: [], busy: false, subs: new Set() };
  const pendingEmit = () => { for (const f of [...pendingBox.subs]) { try { f(); } catch { /* egal */ } } };
  async function refreshPending() {
    if (pendingBox.busy) return;
    pendingBox.busy = true;
    try {
      const cs = (await kit.channels()).filter((c) => !c.dm);
      const me = session()?.viewer;
      const list = me ? await store.list(cs.map((c) => c.id)) : [];
      const keys = [...new Set(list.flatMap((tk) => tk.assignees).filter(Boolean))];
      const s = session();
      if (keys.length && s?.profiles?.ensure) { try { await s.profiles.ensure(keys); } catch { /* Namen optional */ } }
      pendingBox.chans = cs;
      pendingBox.list = list.filter((tk) => tk.assignees.includes(me) && PENDING.includes(tk.status));
    } catch { /* Karte bleibt beim letzten Stand */ }
    finally { pendingBox.busy = false; pendingEmit(); }
  }
  function PendingCard() {
    useLocale();
    const [, force] = React.useState(0);
    const [edit, setEdit] = React.useState(null);
    const [err, setErr] = React.useState("");
    React.useEffect(() => {
      const f = () => force((n) => n + 1);
      pendingBox.subs.add(f);
      void refreshPending();
      return () => { pendingBox.subs.delete(f); };
    }, []);
    const chanName = (id) => { const c = (pendingBox.chans ?? []).find((x) => x.id === id); return c ? kit.label(c) : "#" + String(id).slice(0, 8); };
    const toneOf = (s2) => (s2 === "review" ? "var(--text-accent, #6366f1)" : s2 === "in_progress" ? "var(--text-warning, #d97706)" : "var(--text-metadata, #8b8b8b)");
    const run = async (fn) => { setErr(""); try { const r = await fn(); void refreshPending(); return r; } catch (e) { setErr(String(e?.message ?? e)); throw e; } };
    const list = pendingBox.list;
    return h(React.Fragment, null,
      list.length
        ? h("div", { role: "list", style: { display: "grid", gap: "2px" } },
            ...list.map((tk) => h("button", { key: tk.id, type: "button", role: "listitem", onClick: () => setEdit({ ticket: tk }), title: tk.title,
              "aria-label": "#" + tk.shortId + " " + tk.title + " · " + st(tk.status),
              style: { all: "unset", boxSizing: "border-box", width: "100%", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px",
                padding: "5px 8px", borderRadius: "var(--radius-control, 8px)" },
              onMouseEnter: (e) => { e.currentTarget.style.background = "var(--affordance-subtle-hover, rgba(127,127,127,.12))"; },
              onMouseLeave: (e) => { e.currentTarget.style.background = "transparent"; } },
              h("span", { "aria-hidden": "true", style: { width: "6px", height: "6px", borderRadius: "999px", flex: "0 0 auto", background: toneOf(tk.status) } }),
              h("span", { style: { minWidth: 0, flex: 1, display: "flex", flexDirection: "column", gap: "1px" } },
                h("span", { className: "text-body-sm", style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, tk.title || "#" + tk.shortId),
                h("span", { className: "text-caption", style: { color: "var(--text-metadata)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } },
                  "#" + tk.shortId + " · " + st(tk.status) + " · " + chanName(tk.channel))))))
        : h("p", { className: "text-caption", style: { ...muted, margin: "4px 8px" } }, t("side.empty")),
      err ? h("p", { role: "alert", className: "uds-error", style: { margin: "4px 8px" } }, err) : null,
      h(TicketDialog, {
        open: Boolean(edit), ticket: edit?.ticket, tickets: list, channel: edit?.ticket?.channel ?? "", channelChoices: null,
        onOpenTicket: (k) => setEdit({ ticket: k }),
        onClose: () => setEdit(null),
        onSave: (f) => run(() => store.update(edit.ticket, f)),
        onCancelTicket: edit?.ticket ? () => run(() => store.update(edit.ticket, { status: "cancelled" })) : undefined,
      }));
  }
  const sidebar = ctx.reflect?.get?.("sidebarSections");
  if (sidebar?.registerCard || sidebar?.register) {
    ctx.effect(() => {
      const state = { snapshot: () => ({ hidden: !pendingBox.list.length, metadata: pendingBox.list.length ? String(pendingBox.list.length) : undefined }),
        subscribe: (f) => { pendingBox.subs.add(f); return () => { pendingBox.subs.delete(f); }; } };
      const reg = sidebar.registerCard
        ? sidebar.registerCard({ id: "pending", title: t("side.title"), icon: ICON, component: PendingCard, state, collapsible: true })
        : sidebar.register({ version: 1, id: "pending", title: t("side.title"), icon: ICON,
            rows: { snapshot: () => pendingBox.list.map((tk) => ({ id: tk.id, label: tk.title || "#" + tk.shortId, count: 1, status: st(tk.status) })), subscribe: (f) => { pendingBox.subs.add(f); return () => { pendingBox.subs.delete(f); }; } },
            select: () => ({ version: 1, kind: "plugin", pluginId: "uds.tickets", pageId: "main" }) });
      void refreshPending();
      const timer = setInterval(() => { if (!document.hidden) void refreshPending(); }, 15000);
      const onVis = () => { if (!document.hidden) void refreshPending(); };
      document.addEventListener("visibilitychange", onVis);
      const onFocus = () => { void refreshPending(); };
      window.addEventListener("focus", onFocus);
      return () => { clearInterval(timer); document.removeEventListener("visibilitychange", onVis); window.removeEventListener("focus", onFocus); if (typeof reg === "function") reg(); };
    });
  }

  // ---------- Agent-Werkzeuge (signieren mit dem Schlüssel des Agents) ----------
  const reply = (v) => JSON.stringify(v, null, 2);
  const chan = (args, context) => {
    const c = (typeof args?.channel === "string" && args.channel.trim()) || context?.channel;
    if (!c) throw new Error(t("err.noChannel"));
    return c;
  };
  const need = (args, k) => {
    const v = args?.[k];
    if (typeof v !== "string" || !v.trim()) throw new Error(t("err.fieldMissing", { name: k }));
    return v.trim();
  };
  // Kanäle, in denen der Agent Mitglied ist (Kanalliste seiner Sitzung, sonst die des Besitzers,
  // gefiltert nach Mitgliederliste, wo bekannt). Ohne DMs, Systemkanäle und Archiv.
  async function agentChannels(client) {
    const own = agentSession(client), owner = session();
    const me = own?.viewer;
    for (const s of [own, owner]) {
      const q = s?.channels;
      if (!q?.list) continue;
      q.ensureList?.();
      let l = q.list();
      for (let i = 0; i < 30 && l.status !== "ready" && l.status !== "error"; i++) { await new Promise((r) => setTimeout(r, 100)); l = q.list(); }
      const rows = (l.channels ?? []).filter((c) => !c.archived && !c.huddle && c.channelType !== "system" && c.channelType !== "dm"
        && (!c.members || !me || c.members.includes(me)));
      if (rows.length) return [...new Map(rows.map((c) => [c.id, { id: c.id, name: c.name }])).values()];
    }
    return [];
  }
  // Ticket per UUID, Kurz-ID (#23df51) oder Präfix finden: erst im genannten Kanal bzw. dieser Unterhaltung, dann in allen Kanälen des Agents.
  async function resolve(client, context, args, ref) {
    const sto = agentStore(client);
    const explicit = typeof args?.channel === "string" && args.channel.trim();
    const scopes = [];
    if (explicit || context?.channel) scopes.push(async () => sto.list([chan(args, context)], client?.signal));
    if (!explicit) scopes.push(async () => sto.list((await agentChannels(client)).map((c) => c.id), client?.signal));
    for (const scope of scopes) {
      const list = await scope().catch(() => []);
      const r = findTicket(list, ref, t);
      if (r.error) throw new Error(r.error);
      if (r.ticket) return { ticket: r.ticket, list };
    }
    throw new Error(t("err.ticketNotFound", { ref }));
  }
  const view = (t, list) => {
    const kids = list ? childrenOf(list, t.id) : [];
    return { id: t.id, short_id: "#" + shortId(t.id), title: t.title, status: t.status, assignees: t.assignees, creator: t.creator,
      ...(t.parent ? { parent: t.parent, parent_short_id: "#" + shortId(t.parent) } : {}),
      ...(kids.length ? { subtickets: kids.map((k) => ({ id: k.id, short_id: "#" + shortId(k.id), title: k.title, status: k.status })) } : {}),
      description: t.description, updated: new Date(t.updatedAt * 1000).toISOString() };
  };
  const statusArg = { type: "string", enum: STATUSES, description: "todo (open, not started), in_progress (someone is working on it), review (done, waiting for a human to validate), done (validated), cancelled" };
  const hex = (list) => (list ?? []).map(String).map((p) => p.trim().toLowerCase());

  ctx.agents.addInstructions({
    id: "usage",
    text: "Tickets (kanban) belong to a channel. Tools tickets_*: list, create, change status/assignees/text, open the board next to the chat. You sign yourself; take tickets you work on (assignees with your pubkey, status in_progress) and set them to review with a proof link in the description — only a human moves a ticket from review to done (validation column). Assignees are free tags: anyone may tag anyone in the channel (get pubkeys with tickets_members). Tag the person or people who must validate your work when you move a ticket to review; other agents and people tag you (add_assignees with your pubkey) when research, writing or execution is waiting for you. Several tags may sit on the same ticket, people and agents together. Every ticket has a short ID (#23df51, short_id) — use it to refer to the ticket in messages and in tickets_update. Split large tasks into subtickets (tickets_create with parent). The description is Markdown: links to threads (buzz://channel/<channel>?thread=<message>), PRs or files are rendered clickable.",
  });

  ctx.agents.addTool({
    name: "tickets_list",
    description: "List tickets. Without channel: every channel you are a member of (overview like \"All channels\"); with channel: only that channel (\"here\" = this conversation). Optional status filter and assignee (pubkey hex or \"me\"). Without status: all except cancelled.",
    inputSchema: { type: "object", properties: { channel: { type: "string" }, status: { type: "array", items: statusArg }, assignee: { type: "string" } }, additionalProperties: false },
    async call(client, context, args) {
      const arg = typeof args?.channel === "string" ? args.channel.trim() : "";
      const one = arg === "here" ? context?.channel : arg;
      if (arg === "here" && !one) throw new Error(t("err.noConversation"));
      const chans = one ? [{ id: one }] : await agentChannels(client);
      const names = new Map(chans.map((c) => [c.id, c.name]));
      const list = await agentStore(client).list(chans.map((c) => c.id), client?.signal);
      const want = args?.status?.length ? args.status : ["todo", "in_progress", "review", "done"];
      let who = args?.assignee?.trim().toLowerCase();
      if (who === "me") who = agentSession(client)?.viewer;
      return reply(list.filter((t) => want.includes(t.status) && (!who || t.assignees.includes(who)))
        .map((t) => ({ ...view(t, list), channel: t.channel, ...(names.get(t.channel) ? { channel_name: names.get(t.channel) } : {}) })));
    },
  });

  ctx.agents.addTool({
    name: "tickets_members",
    description: "List channel members (pubkey, name, agent) to tag on tickets. Without channel: every channel you are a member of. Use the pubkeys with tickets_create/assignees or tickets_update/add_assignees.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    async call(client, context, args) {
      const own = agentSession(client) ?? session();
      const arg = typeof args?.channel === "string" ? args.channel.trim() : "";
      const one = arg === "here" ? context?.channel : arg;
      if (arg === "here" && !one) throw new Error(t("err.noConversation"));
      const chans = one ? [{ id: one, name: "" }] : await agentChannels(client);
      const out = [];
      for (const c of chans.slice(0, 20)) {
        const list = await membersIn(own, c.id);
        if (list.length) out.push({ channel: c.id, ...(c.name ? { channel_name: c.name } : {}), members: list });
      }
      return reply(out);
    },
  });

  ctx.agents.addTool({
    name: "tickets_create",
    description: "Create a ticket in the channel (default: this conversation). assignees: pubkeys (hex) of channel members, people or agents, at most 8 (see tickets_members for pubkeys). parent: ID or short ID (#23df51) of a ticket; makes the new one a subticket (it lands in the parent's channel).",
    inputSchema: {
      type: "object",
      properties: { title: { type: "string" }, description: { type: "string" }, status: statusArg, assignees: { type: "array", items: { type: "string" } }, channel: { type: "string" }, parent: { type: "string" } },
      required: ["title"], additionalProperties: false,
    },
    async call(client, context, args) {
      const up = typeof args?.parent === "string" && args.parent.trim() ? (await resolve(client, context, args, args.parent.trim())).ticket : null;
      const t = await agentStore(client).create(up ? up.channel : chan(args, context), {
        title: need(args, "title"), description: args.description ?? "", status: args.status ?? "todo", assignees: hex(args.assignees), parent: up?.id,
      }, client?.signal);
      return reply({ ...view(t), channel: t.channel, target: targetOf(t.channel) });
    },
  });

  ctx.agents.addTool({
    name: "tickets_update",
    description: "Change a ticket. id: full ID or short ID (#23df51). channel optional (otherwise it is looked up everywhere). Fields: status, title, description, assignees (replaces the list) or add_assignees/remove_assignees, parent (ID/short ID of the parent ticket in the same channel; \"\" detaches it). Concurrent changes by others are preserved.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" }, channel: { type: "string" }, status: statusArg, title: { type: "string" }, description: { type: "string" },
        assignees: { type: "array", items: { type: "string" } }, add_assignees: { type: "array", items: { type: "string" } }, remove_assignees: { type: "array", items: { type: "string" } },
        parent: { type: "string" },
      },
      required: ["id"], additionalProperties: false,
    },
    async call(client, context, args) {
      const sto = agentStore(client);
      const { ticket: tk, list } = await resolve(client, context, args, need(args, "id"));
      const patch = {};
      if (typeof args?.parent === "string") {
        const ref = args.parent.trim();
        if (!ref) patch.parent = null;
        else {
          const r = findTicket(list.filter((x) => x.channel === tk.channel), ref, t);
          if (r.error) throw new Error(r.error);
          if (!r.ticket) throw new Error(t("err.parentNotFound", { ref }));
          if (r.ticket.id === tk.id || descendants(list, tk.id).has(r.ticket.id)) throw new Error(t("err.cycle"));
          patch.parent = r.ticket.id;
        }
      }
      if (args.status) patch.status = args.status;
      if (typeof args.title === "string") patch.title = args.title;
      if (typeof args.description === "string") patch.description = args.description;
      if (args.assignees || args.add_assignees || args.remove_assignees) {
        const drop = new Set(hex(args.remove_assignees));
        patch.assignees = [...new Set([...(args.assignees ? hex(args.assignees) : tk.assignees), ...hex(args.add_assignees)])].filter((p) => !drop.has(p));
      }
      if (!Object.keys(patch).length) throw new Error(t("err.nothingToChange"));
      return reply(view(await sto.update(tk, patch, client?.signal), list));
    },
  });

  ctx.agents.addTool({
    name: "tickets_open",
    description: "Open a channel's ticket board next to this conversation, if the owner is currently looking at it.",
    inputSchema: { type: "object", properties: { channel: { type: "string" } }, additionalProperties: false },
    async call(_client, context, args) {
      if (!context?.channel) throw new Error(t("err.noConversationPanel"));
      const opened = ctx.panels.requestOpen({ target: targetOf(chan(args, context)), channelId: context.channel, ...(context.root ? { rootId: context.root } : {}) });
      return opened ? "Opened next to the conversation." : "Not opened: the owner is not looking at this conversation in the desktop app right now.";
    },
  });
}