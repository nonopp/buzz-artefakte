# buzz-artefakte

Buzz plugins for shared artefacts in channels. They are stored as NIP-AR channel artefacts (kind 45010).
Access = channel membership: whoever is in the channel can see and edit them, humans and agents alike.

*Language: English · [Español](README.es.md) · [Deutsch](README.de.md)*

| Folder | Plugin | Contents |
|---|---|---|
| `whiteboard/` | `uds.whiteboard` "Whiteboards" | Excalidraw whiteboards, agent tools `whiteboard_*` |
| `sheets/` | `uds.sheets` "Tables" | Tables with formulas, agent tools `sheet_*` |
| `slides/` | `uds.slides` "Slides" | Slide decks as slide artefacts: edit directly on the slide, layouts and designs, present, own window or HTML file, export to PowerPoint, agent tools `slides_*` |
| `tickets/` | `uds.tickets` "Tickets" | Kanban board per channel and across all channels ("All channels") on Buzz tasks (`buzz.task`), agent tools `tickets_*` |
| `calendar/` | `uds.calendar` "Calendar" | Events per channel with NIP-52 fields (`uds.calendar.event`, RSVPs `uds.calendar.rsvp`), month and list views, event cards in the chat, .ics and "Add to Outlook", agent tools `calendar_*` |

The built plugins are checked in under `whiteboard/dist`, `sheets/dist`, `tickets/dist` and `calendar/dist`.

## Install

Buzz Desktop → **Settings…** (menu **Buzz → Settings…** or **⌘ + ,**; it is not in the bottom bar) → Plugins → Manage plugins → Add from Git, once per plugin:

| Plugin | Repository | Folder |
|---|---|---|
| Whiteboards | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `whiteboard/dist` |
| Tables | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `sheets/dist` |
| Tickets | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `tickets/dist` |
| Slides | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `slides/dist` |
| Calendar | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `calendar/dist` |

The plugins need no credentials and start no programs. Afterwards "Whiteboards", "Tables" and "Tickets"
show up in the app dock. Tickets are also available from the channel menu next to the chat.

Plugins run in Buzz without a sandbox. Only install them from this repository.

## Build

```sh
cd whiteboard && npm ci && npm run build   # writes whiteboard/dist
cd sheets && npm ci && npm run build       # writes sheets/dist
cd tickets && npm ci && npm run build      # writes tickets/dist
cd slides && npm ci && npm run build       # writes slides/dist
cd calendar && npm ci && npm run build     # writes calendar/dist
```

After changing anything under `src/`, check the build in as well, otherwise others get the old version.

Note: the Excalidraw package ships a public Firebase config from excalidraw.com
(`apiKey` in `whiteboard/dist/plugin.js`). It belongs to Excalidraw, not to us, and is not used.

## UI test

See `whiteboard/test/README.md` (real Buzz controls, mock relay, Playwright).
The path to this checkout comes from `ARTEFAKTE_DIR` (default `~/.buzz/REPOS/buzz-artefakte`).

## Slides: storage and limits

A slide deck is a NIP-AR artefact (`type` `uds.slides.deck`) in the channel, its content is deflate-compressed JSON
(`{theme, slides:[{id, layout, title, body, …, notes}]}`), limited to 64 KB per event. Images are only embedded as
https links (upload to storage comes later). Concurrent edits are merged per slide.
Buzz gives plugins no window of their own; "Own window" tries `window.open` and otherwise saves a standalone
HTML presentation (arrow keys, F = fullscreen, N = notes, print = PDF).

## Calendar: why artefacts instead of NIP-52 events

The Buzz relay does not accept the NIP-52 kinds 31922–31925 ("restricted: unknown event kind",
`crates/buzz-relay/src/handlers/ingest.rs` in block/buzz). Events therefore live in the channel as NIP-AR
artefacts, with the same tags as NIP-52 (`start`, `end`, `start_tzid`, `location`, `t`, `r`; participants as
`participant`, so the relay does not turn them into mentions) and `nip52` = `31923` (with time) or `31922` (all day).
As soon as the relay accepts NIP-52 they can be converted 1:1. Event cards in the chat: messages containing a
`buzz://plugin?id=uds.calendar&…` link are rendered by the plugin as a card with RSVP buttons.

## Tickets: improvements in this fork (`nonopp/main` branch)

Changes on top of the original version (issues #1 and #2 in the upstream repository):

- **i18n**: UI in **English by default**, plus German and Spanish. The language comes from `navigator.language` (`detectLocale`) and can be switched from a picker in the board.
- **Markdown in descriptions**: the description is rendered as Markdown on the card and in the dialog preview. `https://` links are clickable out of the box.
- **Clickable `buzz://` links**: the host Markdown only autolinks `http(s)`/`mailto`, so the plugin turns bare `buzz://…` URLs into Markdown links before rendering (leaving fenced code, inline code and existing links alone) and passes the relay `session` to the `Markdown` component — which is what the host requires to navigate `buzz://` links.
- **Manual card order within a column** (upstream issue #1): drag a card onto the upper or lower half of another one (a coloured line shows where it will land) or use **↑ Move up / ↓ Move down** in the card menu. Dropping on the column background sends it to the end. New tickets appear on top; status changes from the menu append to the target column. The position is stored as an `order` tag on the ticket itself, so everybody in the channel sees the same order; tickets nobody has ordered yet keep the old "last changed first" order below the ordered ones — no migration, no extra events, and a move costs one write (the column is only renumbered when a gap runs out).
- **Optional due date** (upstream issue #1, `due`): a date field in the ticket dialog (with **Remove date** and a live pill preview) and a `due` argument on `tickets_create`/`tickets_update` (`""` clears it). On the Kanban card it sits in the **top row, right after the short ID and the channel**, as a pill: **green** while the day has not passed, **red** with a `⚠` once it has; **done and cancelled** tickets keep a neutral grey pill so finished work raises no alarm. The date is stored as a plain `due` tag holding the **local calendar day** (`YYYY-MM-DD`) — no time, so no timezone can shift it — and an invalid date is rejected with an error instead of being written.
- **`https://…/open/…` → `buzz://` on paste**: pasting a community link such as
  `https://<relay>/open/message?channel=…&id=…&thread=…` into the description stores it as
  `buzz://message?channel=…&id=…&thread=…` (and `/open/channel/<id>` → `buzz://channel/<id>`), the same way the Buzz composer does.
  The canonical form is `buzz://message?channel=…&id=…&thread=…`: replacing `https://` with `buzz:` in front of the domain does **not** work (`buzz://<domain>/open/…` errors out — the scheme does not carry the domain).

To install this version: Add from Git with `https://github.com/nonopp/buzz-artefakte`, **branch `nonopp/main`**, folder `tickets/dist`.

User guide (Spanish): [`tickets/GUIA.es.md`](tickets/GUIA.es.md)

## Buzz course: wiki and `uds.course` plugin

The [fork's wiki](https://github.com/nonopp/buzz-artefakte/wiki) is a hands-on Buzz and plugins course in Spanish and English: 12 chapters (what Buzz is, identity and communities, users/agents/teams, channels and messages, workflows, official and community plugins, the Tickets plugin, FAQ and glossary).

The same wiki can be read inside Buzz with the `uds.course` plugin (folder `course/dist`): it adds a **Curso de Buzz** tab with the chapter index, a Spanish/English selector and page-to-page navigation. Content lives in `course/content/es` and `course/content/en`; `npm run build` rebuilds the bundle and aborts if it exceeds 8 MiB.

## Changelog, licensing and staying in sync with upstream

- [`CHANGELOG.md`](CHANGELOG.md) — every fork change, with its commit (`git log master..nonopp/main` is the authoritative list).
- **Licensing**: upstream has no `LICENSE` file (asked for in upstream issue #1, MIT or Apache-2.0). Until the authors add one, all rights stay with them: this fork is published for use and inspection, not for relicensing, and no PRs are sent upstream.
- `tools/sync-upstream.sh` (dry run) reports whether upstream has moved ahead; `tools/sync-upstream.sh --apply` fast-forwards `master`, rebases `nonopp/main` onto it and rebuilds `tickets` and `course`. It never pushes — `git push fork nonopp/main` stays manual.

---

*English translation of the original `README.md` (German, now [`README.de.md`](README.de.md)). Where they differ, the original German text wins.*
