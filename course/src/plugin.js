// Curso de Buzz: la wiki de buzz-artefakte (nonopp) como plugin de Buzz.
// Muestra los capítulos en Markdown con el componente del host y navega entre ellos
// aunque los enlaces del texto apunten a la wiki (se interceptan con openLink).
import { buzzKit, ensureStyle } from "../../shared/buzz-kit.js";
import { PAGES } from "./content.gen.js";

export const inject = ["react", "pages", "relay", "conversation"];

const WIKI = "https://github.com/nonopp/buzz-artefakte/wiki/";
const LANG_KEY = "uds.course.lang";
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/></svg>';
const ICON = "data:image/svg+xml," + encodeURIComponent(SVG);
const LABELS = {
  es: { title: "Curso de Buzz", home: "Inicio", back: "Volver al índice", lang: "Idioma", prev: "Anterior", next: "Siguiente", index: "Capítulos", source: "Ver en la wiki", missing: "Esta página todavía no está traducida." },
  en: { title: "Buzz Course", home: "Start", back: "Back to the index", lang: "Language", prev: "Previous", next: "Next", index: "Chapters", source: "View on the wiki", missing: "This page has not been translated yet." },
};
const CSS = `
.uds-cr-chapters{display:grid;gap:var(--space-2);list-style:none;margin:0;padding:0}
.uds-cr-chapter{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:2px;width:100%;padding:var(--space-3) var(--space-4);border:1px solid var(--border-standard,rgba(127,127,127,.3));border-radius:var(--radius-card,10px);color:inherit;text-align:start}
.uds-cr-chapter:hover,.uds-cr-chapter:focus-visible{background:var(--affordance-subtle-hover)}
.uds-cr-chapter:focus-visible{outline:2px solid var(--text-standard);outline-offset:2px}
.uds-cr-doc{font-size:var(--text-body);line-height:1.6}
.uds-cr-doc h1{font-size:1.6em;margin:.2em 0 .4em}
.uds-cr-doc h2{font-size:1.25em;margin:1.2em 0 .4em}
.uds-cr-doc h3{font-size:1.05em;margin:1em 0 .3em}
.uds-cr-doc table{border-collapse:collapse;width:100%;display:block;overflow-x:auto}
.uds-cr-doc td,.uds-cr-doc th{border:1px solid var(--border-standard,rgba(127,127,127,.3));padding:4px 8px;vertical-align:top}
.uds-cr-doc code{font-family:var(--font-mono,monospace);font-size:.92em}
.uds-cr-doc blockquote{margin:.8em 0;padding-inline-start:.8em;border-inline-start:2px solid var(--border-prominent,rgba(127,127,127,.5));color:var(--text-metadata)}
.uds-cr-doc pre{overflow-x:auto;padding:var(--space-3);border-radius:var(--radius-card,10px);background:var(--affordance-subtle)}
.uds-cr-nav{display:flex;justify-content:space-between;gap:var(--space-2);padding-block:var(--space-2)}
`;

const readLang = () => { try { return localStorage.getItem(LANG_KEY) === "en" ? "en" : "es"; } catch { return "es"; } };

// Título visible de un capítulo: la primera línea "# …".
const heading = (md) => (md.match(/^#\s+(.+)$/m)?.[1] ?? "").trim();

const SLUGS = new Map();
for (const p of PAGES) for (const [lang, slug] of Object.entries(p.slugs)) SLUGS.set(slug, p.key);
const linkify = (md) => md.replace(/\]\(([^)\s]+)\)/g, (all, target) => {
  const base = target.split("#")[0];
  return SLUGS.has(base) ? `](${WIKI}${target})` : all;
});

export function apply(ctx) {
  const React = ctx.react;
  const kit = buzzKit(ctx);
  const { h, Btn, muted } = kit;
  const Markdown = ctx.conversation?.ui?.Markdown;
  ensureStyle("uds-course-css", CSS);

  function Page() {
    const [lang, setLang] = React.useState(readLang);
    const [key, setKey] = React.useState(null);
    const t = LABELS[lang] ?? LABELS.es;
    const chooseLang = (next) => {
      setLang(next);
      try { localStorage.setItem(LANG_KEY, next); } catch { /* sin almacenamiento */ }
    };
    const pages = PAGES.filter((p) => p.md[lang]);
    const current = key ? pages.find((p) => p.key === key) : null;
    const position = current ? pages.indexOf(current) : -1;
    const openLink = (url) => {
      if (typeof url === "string" && url.startsWith(WIKI)) {
        const slug = decodeURIComponent(url.slice(WIKI.length)).split("#")[0].replace(/\/+$/, "");
        const target = SLUGS.get(slug);
        if (target && PAGES.some((p) => p.key === target && p.md[lang])) { setKey(target); return true; }
      }
      return false;
    };
    const langSelect = h("select", {
      value: lang, onChange: (e) => chooseLang(e.target.value), "aria-label": t.lang, title: t.lang,
      style: { font: "inherit", fontSize: "var(--text-caption, 12px)", color: "inherit", padding: "4px 6px",
        background: "var(--surface-input, transparent)", border: "1px solid var(--border-standard, rgba(127,127,127,.3))", borderRadius: "var(--radius-control, 8px)" },
    }, h("option", { value: "es" }, "Español"), h("option", { value: "en" }, "English"));

    const header = h(kit.Header, {
      title: current ? heading(current.md[lang]) : t.title,
      onBack: current ? () => setKey(null) : undefined,
      backLabel: t.back,
      actions: langSelect,
    });

    if (!current) {
      const rows = pages.map((p) => {
        const title = heading(p.md[lang]);
        return h("li", { key: p.key },
          h("button", { type: "button", className: "uds-cr-chapter", onClick: () => setKey(p.key) },
            h("span", { className: "text-card-title" }, title || p.key),
            p.key === "Home" ? null : h("span", { className: "text-caption text-subtle" }, t.source)));
      });
      return h(React.Fragment, null,
        h(kit.Panel, { label: t.title }, header,
          h(kit.Body, null,
            h("p", { className: "text-body-sm", style: muted }, t.index),
            h("ul", { className: "uds-cr-chapters" }, ...rows))));
    }

    const session = ctx.relay?.snapshot?.()?.session;
    const content = h("div", { className: "uds-cr-doc" },
      Markdown
        ? h(Markdown, { content: linkify(current.md[lang]), scale: "document", session, openLink })
        : h("pre", { style: { whiteSpace: "pre-wrap" } }, current.md[lang]));
    const go = (delta) => { const p = pages[position + delta]; if (p) { setKey(p.key); const el = document.querySelector(".uds-body"); el?.scrollTo?.(0, 0); } };
    return h(kit.Panel, { label: t.title }, header,
      h(kit.Body, null, content,
        h("div", { className: "uds-cr-nav" },
          position > 0 ? h(Btn, { variant: "subtle", size: "sm", onClick: () => go(-1) }, "← " + t.prev) : h("span"),
          position >= 0 && position < pages.length - 1 ? h(Btn, { variant: "subtle", size: "sm", onClick: () => go(1) }, t.next + " →") : h("span"))));
  }

  ctx.pages.register({ id: "main", title: "Curso de Buzz", primary: true, layout: "workspace", placement: "dock", icon: ICON, component: Page });
}
