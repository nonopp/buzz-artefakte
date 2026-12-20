*Language: English · [Español](09-Plugins-de-la-comunidad)*

# 9. Community plugins: buzz-artefakte

The **`buzz-artefakte`** repository (originally from the University of Potsdam, <https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte>) is a collection of community-made plugins that add **shared artifacts** to channels.

## What a channel artifact is

An **artifact** is an object that lives **inside a channel**, stored as a NIP-AR Nostr event (kind `45010`) on the relay.

- **Access = channel membership**: whoever is in the channel sees and edits the artifact; humans and agents alike.
- No separate server, no extra credentials: the plugin uses your Buzz session.
- The channel is the unit of permissions: if you leave, you stop seeing it; if the channel is deleted, it goes with it.

## The five plugins

| Plugin (`uds.*`) | Name in Buzz | What it adds |
|---|---|---|
| `whiteboard` | **Whiteboards** | Shared Excalidraw boards, with `whiteboard_*` tools for agents |
| `sheets` | **Sheets** | Spreadsheets with formulas, with `sheet_*` tools |
| `slides` | **Slides** | Slide decks: edit on the slide, layouts, present, its own window or exportable HTML, export to PowerPoint, with `slides_*` tools |
| `tickets` | **Tickets** | Per-channel and global kanban board ("All channels") over `buzz.task` tasks, with `tickets_*` tools |
| `calendar` | **Calendar** | Per-channel events with NIP-52 fields, month and list views, cards in the chat, `.ics`, "Add to Outlook", with `calendar_*` tools |

## Installation

**Settings → Plugins → Manage plugins → Add from Git** (menu **Buzz → Settings…** or **⌘ + ,**), once per plugin:

| Plugin | Repository | Folder |
|---|---|---|
| Whiteboards | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `whiteboard/dist` |
| Sheets | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `sheets/dist` |
| Tickets | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `tickets/dist` |
| Slides | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `slides/dist` |
| Calendar | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `calendar/dist` |

If you want the version **with this fork's improvements** (i18n, Markdown and `buzz://` links), use the repository `https://github.com/nonopp/buzz-artefakte` for Tickets, branch **`nonopp/main`**, folder `tickets/dist`.

## How to use them

- **Whiteboards, Sheets and Tickets** appear in the **app dock**.
- **Tickets** is also in the **channel's `…` menu** ("Tickets next to the chat").
- **Calendar** has its own view and cards in the chat.
- **Slides** opens from its page, and cards in the chat render `buzz://plugin?id=uds.slides&…` links.

## Good to know

- They **don't need credentials** and they don't launch external programs.
- Plugins run **without a sandbox**: only install them from this repository (or from the fork you know).
- Artifacts have a **size limit** per event (64 KB in Slides). Images are linked with `https://`, not embedded (for now).
- **Calendar** uses an artifact with NIP-52 fields instead of pure NIP-52 events, because the Buzz relay doesn't accept kinds 31922–31925 yet. Once it does, they can be converted 1:1.
- In the artifact plugins, the interface language may vary: the originals are in German; the Tickets fork adds **English by default, German and Spanish**.

## Repository structure

```
buzz-artefakte/
├─ whiteboard/   → src/ + dist/
├─ sheets/       → src/ + dist/
├─ slides/       → src/ + dist/
├─ tickets/      → src/ + dist/  (plus GUIA.es.md in the fork)
├─ calendar/     → src/ + dist/
└─ README.md / README.es.md / README.de.md  (in the fork: EN, ES, DE)
```

Each plugin is built with `npm ci && npm run build` inside its own folder and the result (`dist/`) is committed to the repo, because Buzz installs that folder directly.

> **Next stop**: chapter 10 goes deep into the most developed one: **Tickets**.
