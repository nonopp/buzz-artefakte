# Changelog — fork `nonopp/buzz-artefakte` (`nonopp/main`)

Everything on `nonopp/main` that is **not** in the upstream
`UDS-Potsdam-Innovation-Lab/buzz-artefakte`. `master` is kept as a fast-forward mirror of
upstream, so `git log master..nonopp/main` is always the authoritative list — this file is the
human summary of it (newest first).

Upstream issues that these changes answer: **#1** (i18n, manual card order, labels/due/priority,
discussion, license) and **#2** (Markdown in descriptions → clickable links).

## Tickets (`tickets/`)

- **Optional due date** (upstream issue #1) — a `due` tag holding a local calendar day
  (`YYYY-MM-DD`, no time, so no timezone shifts it), set from a native date field in the ticket
  dialog (plus **Remove date** and a live pill preview) or from an agent with `due` on
  `tickets_create`/`tickets_update` (`""` clears it). On the card a pill sits in the top row,
  right after the short ID and channel: green while the day has not passed, red with `⚠` once it has, neutral grey on done or
  cancelled tickets. Invalid dates (`2026-02-30`, `31/12/2026`) are rejected with an error.
  (`ccf9bdd`)
- **Free labels between people and agents** — anyone in the channel can label anyone (person or
  agent) on a ticket, up to 8; `+` row to add, `add_assignees`/`remove_assignees` in the store,
  and the `tickets_members` agent tool so an agent can look up pubkeys. (`dde3754`)
- **Kanban board of the Buzz course** — `Pendiente` / `En curso` / `Pendiente de validación`
  (`review`) / `Hecho`, colour labels per assignee (red for agents, cool tones per person by
  pubkey), `#xxxxxx` short code with a copy menu. Touches `STATUSES` in `store.js`, `COLUMNS`
  in `plugin.js`, `i18n.js` (en/de/es) and the default filter of `tickets_list`. (`30a8921`)
- **Manual card order within a column** (upstream issue #1) — drag a card onto the upper or lower
  half of another one, or **↑ Move up / ↓ Move down** in the card menu. Stored as an `order` tag
  on the ticket itself, so the whole channel sees the same order; un-ordered tickets keep the old
  "last changed first" order below. No migration, no extra events. (`607d7da`)
- **Markdown in descriptions** (upstream issue #2) — description rendered as Markdown on the card
  and in the dialog preview; `https://` links clickable out of the box. (`57c1e0b`)
- **Clickable `buzz://` links** — the host Markdown only autolinks `http(s)`/`mailto`, so the
  plugin turns bare `buzz://…` into Markdown links before rendering (`linkifyBuzz()`) and passes
  the relay `session` to `Markdown`, which is what makes the click navigate. (`8bb6f69`, `71a5a72`)
- **`https://…/open/…` → `buzz://` on paste** — same conversion the Buzz composer does
  (`buzzLinkFromUrl()` in the `onPaste` of the textarea). (`8bb6f69`)
- **i18n: English by default, plus German and Spanish** (upstream issue #1) — strings in
  `tickets/src/i18n.js` (`translator(locale)`), locale from `navigator.language`, override in
  `localStorage "uds.tickets.locale"`, picker in the board bar. (`b23cc26`)

Reverted on purpose: a sidebar card / DM-row badge for tickets assigned to me (`4b2765e`,
`c47db79`, `3ec218a`). It worked, but a card in the sidebar turned out to be the wrong place;
the board itself plus the label filter covers it. The `sidebarRows` recipe is in
`references/tickets-kanban-curso.md` of the Hermes skill if it is ever needed again.

## Docs and course

- `README.md` in English, German original kept untouched in `README.de.md`, `README.es.md` in
  Spanish, each with the list of fork improvements. (`34a1813`, `e631088`, `a418231`)
- `tickets/GUIA.es.md` — a Spanish user guide for the Tickets plugin. (`792e3ac`)
- `course/` — the `uds.course` plugin, serving the fork wiki as a course inside Buzz (ES/EN).
  (`c4fffb9`, `a0a4527`, `654dde0`, `142cbfb`, `be69eb4`)

## Licensing

The upstream repository has **no `LICENSE` file**, so all rights stay with its authors and this
fork is published for use and inspection, not for relicensing. That is asked for in upstream
issue #1. Until they answer, the fork does not send PRs upstream; once a license exists, these
commits can be offered one branch at a time.
