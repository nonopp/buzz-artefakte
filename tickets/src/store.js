// Tickets als NIP-AR-Kanal-Artefakte (kind 45010, type buzz.task).
// Datenmodell wie Buzz' Tasks-Entwurf (block/buzz-app#3561, src/bundled/tasks/model.ts):
// Tags: d (UUID), h (Kanal), type, title, op, prev, status, assignee (je Person),
// creator (Unterzeichner der ersten Fassung, wird weitergetragen), via (Agent, nur Hinweis),
// parent (UUID des Elterntickets im selben Kanal; UDS-Erweiterung, NIP-AR erlaubt Client-Tags),
// order (Nummer für die manuelle Reihenfolge in der Spalte; UDS-Erweiterung, fehlt sie,
// gilt wie bisher „zuletzt geändert zuerst"),
// due (Fälligkeitstag als lokales Datum JJJJ-MM-TT; UDS-Erweiterung, optional).
// Unbekannte Tags und Inhaltsfelder anderer Clients bleiben beim Bearbeiten erhalten (NIP-AR „Client behavior“).
// root (Gesprächsanker) zählt mit zu den erhaltenen Tags; auth-Tags gehören zur alten Fassung und fallen weg.
// Kurz-ID: die ersten 6 Hex-Zeichen der UUID (#23df51), nur Anzeige und Suche.
// Fehlertexte kommen über den Übersetzer (i18n.js), Standard ist Englisch.
// Inhalt: {"version":3,"description":"…","images":[]}.
// Jede Fassung ist ein vollständiger Stand; der Relay lehnt eine Änderung mit
// veraltetem prev ab, dann wird die eigene Änderung auf den neuen Stand gelegt.

import { translator } from "./i18n.js";

export const KIND = 45010;
export const TYPE = "buzz.task";
export const STATUSES = ["todo", "in_progress", "review", "done", "cancelled"];
export const MAX_ASSIGNEES = 8;
const MAX_TITLE = 200;
const H_BATCH = 50;
const MAX_CONTENT = 56_000;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const HEX64 = /^[0-9a-f]{64}$/;
const en = translator("en");

const tag = (e, n) => e?.tags?.find((t) => t[0] === n)?.[1];
const KNOWN = new Set(["ar", "d", "h", "type", "title", "op", "prev", "status", "assignee", "creator", "via", "parent", "order", "due", "auth"]);
// Fälligkeitsdatum: lokaler Kalendertag JJJJ-MM-TT (kein Zeitstempel, damit die Zeitzone
// den Tag nicht verschiebt). dayOf() gibt den Tag zurück oder undefined.
const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
export function dayOf(value) {
  const s = typeof value === "string" ? value.trim() : "";
  const m = DAY.exec(s);
  if (!m) return undefined;
  const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
  const dt = new Date(y, mo - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d ? s : undefined;
}
// Schrittweite beim Durchnummerieren einer Spalte; dazwischen wird der Mittelwert gebildet.
export const ORDER_STEP = 1000;
export const shortId = (id) => String(id ?? "").replace(/-/g, "").slice(0, 6);
// Findet ein Ticket per UUID, Kurz-ID oder Präfix (ab 4 Hex-Zeichen, „#“ optional).
export function findTicket(list, ref, t = en) {
  const q = String(ref ?? "").trim().toLowerCase().replace(/^#/, "").replace(/-/g, "");
  if (!/^[0-9a-f]{4,32}$/.test(q)) return { error: t("err.idInvalid", { ref }) };
  const hits = list.filter((t) => t.id.replace(/-/g, "").startsWith(q));
  if (hits.length > 1) return { error: t("err.idAmbiguous", { ref, ids: hits.map((x) => x.id).join(", ") }) };
  return { ticket: hits[0] ?? null };
}
const tags = (e, n) => (e?.tags ?? []).filter((t) => t[0] === n).map((t) => t[1]);

export function ticketOf(event) {
  if (!event || event.kind !== KIND || tag(event, "type") !== TYPE) return null;
  if (tag(event, "op") === "delete") return null;
  const id = tag(event, "d"), channel = tag(event, "h");
  if (!UUID.test(id ?? "") || !UUID.test(channel ?? "")) return null;
  let content = {};
  try { const c = JSON.parse(event.content || "{}"); if (c && typeof c === "object" && !Array.isArray(c)) content = c; } catch { return null; }
  const creator = tag(event, "creator"), via = tag(event, "via"), parent = tag(event, "parent");
  const orderRaw = tag(event, "order");
  const orderNum = orderRaw === undefined || orderRaw.trim() === "" ? NaN : Number(orderRaw);
  const { version: _v, description: _d, images: _i, ...extraContent } = content;
  return {
    id, channel,
    title: (tag(event, "title") ?? "").slice(0, MAX_TITLE),
    description: typeof content.description === "string" ? content.description : "",
    images: Array.isArray(content.images) ? content.images : [],
    status: STATUSES.includes(tag(event, "status")) ? tag(event, "status") : "todo",
    assignees: [...new Set(tags(event, "assignee").filter((p) => HEX64.test(p)))].slice(0, MAX_ASSIGNEES),
    creator: HEX64.test(creator ?? "") ? creator : undefined,
    via: HEX64.test(via ?? "") ? via : undefined,
    parent: UUID.test(parent ?? "") && parent !== id ? parent : undefined,
    order: Number.isFinite(orderNum) ? orderNum : undefined,
    due: dayOf(tag(event, "due")),
    shortId: shortId(id),
    extraTags: (event.tags ?? []).filter((t) => !KNOWN.has(t[0])),
    extraContent,
    revision: event.id, editor: event.pubkey, updatedAt: event.created_at,
  };
}

function newest(events) {
  const byD = new Map();
  for (const e of events) {
    const t = ticketOf(e);
    if (t && (!byD.has(t.id) || byD.get(t.id).updatedAt <= t.updatedAt)) byD.set(t.id, t);
  }
  return [...byD.values()].sort((a, b) => b.updatedAt - a.updatedAt || a.id.localeCompare(b.id));
}

// Anzeigereihenfolge einer Spalte: Tickets mit order aufsteigend (manuell sortiert),
// danach die noch nicht sortierten wie bisher (zuletzt geändert zuerst).
export function sortColumn(list) {
  return list.slice().sort((a, b) => {
    const ao = Number.isFinite(a.order) ? a.order : null;
    const bo = Number.isFinite(b.order) ? b.order : null;
    if (ao !== null && bo !== null) return (ao - bo) || (b.updatedAt - a.updatedAt) || a.id.localeCompare(b.id);
    if (ao !== null) return -1;
    if (bo !== null) return 1;
    return (b.updatedAt - a.updatedAt) || a.id.localeCompare(b.id);
  });
}

function checked(f, t = en) {
  const title = String(f.title ?? "").trim().replace(/\s+/g, " ");
  if (!title) throw new Error(t("err.titleRequired"));
  if (title.length > MAX_TITLE) throw new Error(t("err.titleTooLong", { n: MAX_TITLE }));
  if (!STATUSES.includes(f.status)) throw new Error(t("err.unknownStatus", { status: f.status }));
  const assignees = [...new Set(f.assignees ?? [])];
  if (!assignees.every((p) => HEX64.test(p))) throw new Error(t("err.assigneeHex"));
  if (assignees.length > MAX_ASSIGNEES) throw new Error(t("err.tooManyAssignees", { n: MAX_ASSIGNEES }));
  const parent = f.parent || undefined;
  if (parent && !UUID.test(parent)) throw new Error(t("err.parentInvalid"));
  const order = f.order === undefined || f.order === null || f.order === "" ? undefined : Number(f.order);
  if (order !== undefined && !Number.isFinite(order)) throw new Error(t("err.orderInvalid"));
  const due = f.due === undefined || f.due === null || f.due === "" ? undefined : dayOf(f.due);
  if (f.due && !due) throw new Error(t("err.dueInvalid"));
  return { title, description: String(f.description ?? ""), status: f.status, images: f.images ?? [], assignees, parent, order, due };
}

const isConflict = (e) => /conflict|prev|current revision|stale|outdated/i.test(String(e?.message ?? e));

export function createStore(getSession, t = en) {
  const session = () => {
    const s = getSession();
    if (!s?.snapshotRead) throw new Error(t("err.connected"));
    return s;
  };
  const read = (filters, signal) => session().snapshotRead(filters, signal ? { signal } : {});

  async function publish(fields, target, signal) {
    const s = session();
    const writer = s.configArtifactWriter;
    if (!writer) throw new Error(t("err.writer"));
    const f = checked(fields, t);
    const base = target.base;
    const creator = base ? base.creator : s.viewer;
    const via = base ? base.via : target.via;
    const id = base?.id ?? target.id;
    if (f.parent === id) throw new Error(t("err.notOwnChild"));
    const content = JSON.stringify({ ...(base?.extraContent ?? {}), version: 3, description: f.description, images: f.images });
    if (content.length > MAX_CONTENT) throw new Error(t("err.descTooLong"));
    const ac = signal ?? AbortSignal.timeout(20_000);
    const event = await writer.sign({
      kind: KIND,
      created_at: Math.floor(Date.now() / 1000),
      content,
      tags: [
        ["ar", "1"], ["d", id], ["h", base?.channel ?? target.channel], ["type", TYPE],
        ["title", f.title], ["op", base ? "update" : "create"],
        ...(base ? [["prev", base.revision]] : []),
        ["status", f.status], ...f.assignees.map((p) => ["assignee", p]),
        ...(creator ? [["creator", creator]] : []),
        ...(via ? [["via", via]] : []),
        ...(f.parent ? [["parent", f.parent]] : []),
        ...(f.order !== undefined ? [["order", String(f.order)]] : []),
        ...(f.due ? [["due", f.due]] : []),
        ...(base?.extraTags ?? []),
      ],
    }, ac);
    await writer.publish(event, ac);
    return ticketOf(event);
  }

  // Mehrere Kanäle: in Gruppen zu je 50 (Relay-Grenze max_h). Scheitert eine Gruppe
  // (z. B. ein Kanal ohne Zugriff), werden ihre Kanäle einzeln gelesen und Fehler übergangen.
  const query = (channels) => [{ kinds: [KIND], "#h": channels, "#type": [TYPE], artifact: "current", limit: 500 }];
  async function list(channels, signal) {
    const ids = [...new Set(channels)].filter((c) => UUID.test(c));
    if (!ids.length) return [];
    if (ids.length === 1) return newest(await read(query(ids), signal));
    const groups = [];
    for (let i = 0; i < ids.length; i += H_BATCH) groups.push(ids.slice(i, i + H_BATCH));
    const parts = await Promise.all(groups.map(async (g) => {
      try { return await read(query(g), signal); } catch (error) {
        if (signal?.aborted) throw error;
        const one = await Promise.allSettled(g.map((c) => read(query([c]), signal)));
        if (one.every((r) => r.status === "rejected")) throw one[0].reason;
        return one.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
      }
    }));
    return newest(parts.flat());
  }
  async function get(channel, id, signal) {
    return newest(await read([{ kinds: [KIND], "#h": [channel], "#d": [id], "#type": [TYPE], artifact: "current", limit: 2 }], signal))[0] ?? null;
  }
  async function create(channel, fields, signal, via) {
    if (!UUID.test(channel)) throw new Error(t("err.channelInvalid"));
    return publish({ status: "todo", assignees: [], description: "", ...fields }, { id: crypto.randomUUID(), channel, via }, signal);
  }
  // patch: nur die geänderten Felder; bei Konflikt auf den neuesten Stand legen.
  async function update(ticket, patch, signal) {
    let base = ticket;
    for (let attempt = 0; ; attempt++) {
      try {
        return await publish({ ...base, ...patch }, { base }, signal);
      } catch (error) {
        if (!isConflict(error) || attempt === 2) throw error;
        const current = await get(base.channel, base.id, signal);
        if (!current) throw new Error(t("err.ticketRemoved"));
        base = current;
      }
    }
  }
  // Manuelle Reihenfolge in einer Spalte. column: die Tickets der Zielspalte in
  // Anzeigereihenfolge (sortColumn) OHNE das verschobene Ticket; moved: das Ticket mit
  // der Zielspalte in moved.status; index: 0..column.length.
  // Sind alle Tickets der Spalte schon nummeriert, kostet eine Verschiebung genau einen
  // Schreibvorgang (order als Mittelwert der Nachbarn); sonst wird die Spalte einmal in
  // 1000er-Schritten durchnummeriert. Gibt alle Tickets der Spalte zurück (Stand danach).
  async function reorder(column, moved, index, signal) {
    const seq = column.slice();
    const at = Math.max(0, Math.min(Math.trunc(index) || 0, seq.length));
    seq.splice(at, 0, moved);
    const ordered = column.every((x) => Number.isFinite(x.order));
    const gap = ordered && at > 0 && at < seq.length - 1 ? seq[at + 1].order - seq[at - 1].order : Infinity;
    if (ordered && gap > 1e-6) {
      const order = at === 0 ? (seq.length > 1 ? seq[1].order - 1 : ORDER_STEP)
        : at === seq.length - 1 ? seq[at - 1].order + 1
        : (seq[at - 1].order + seq[at + 1].order) / 2;
      return [await update(moved, { order }, signal)];
    }
    return Promise.all(seq.map((x, i) => {
      const want = (i + 1) * ORDER_STEP;
      return x.id !== moved.id && x.order === want ? x : update(x, { order: want }, signal);
    }));
  }
  return { list, get, create, update, reorder };
}