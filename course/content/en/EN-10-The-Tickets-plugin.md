# 10. Tickets: the plugin we're building

*Language: [Español](10-Plugin-Tickets) · English*

**Tickets** (`uds.tickets`) adds a **kanban board** to Buzz. It started life in `buzz-artefakte`, and in the `nonopp/buzz-artefakte` fork (branch **`nonopp/main`**) we're adding improvements to it.

> Step-by-step usage guide: <https://github.com/nonopp/buzz-artefakte/blob/nonopp/main/tickets/GUIA.es.md>
> This chapter explains **why** it works the way it does and **what we've changed**.

## What it does

- **One board per channel**: tickets are stored as `buzz.task` tasks (NIP-AR artifacts, kind `45010`) of the channel.
- **Global "All channels" board**: brings together the tickets from every channel you're in.
- **Four columns**: Open, In progress, Done and Cancelled. The status changes by **dragging** the card or from the card's `…` menu.
- **Manual order within a column**: drag a card onto the upper or lower half of another one (a coloured line shows where it will land) or use **↑ Move up / ↓ Move down** in the `…` menu. Dropping on the column background sends it to the end. New tickets appear on top; the order is stored on the ticket itself (`order` tag) and everybody in the channel sees it.
- **Card**: short ID (`#a1b2c3`), title, the first lines of the description, creator, last editor, assignees and, if it's a sub-ticket, a link to the parent with the progress (e.g. *2 of 3 done*). If the ticket has a **due date**, a coloured pill sits in the top row, next to the short ID and channel: green while the day has not passed, red once it has.
- **Ticket dialog**: title, description, status, assignees (max **4**), parent, **+ Subticket**, **Cancel ticket** and copy ID.
- **Search** by title or by `#ID`, plus an **Only mine** filter.
- **Assignees**: people and agents in the channel.
- **Agents**: `tickets_create`, `tickets_list`, `tickets_open` and `tickets_update` tools. When an agent creates or edits, the card shows it.

## What this fork improves

### 1. Language (i18n)

The interface is available in **English (default), German and Spanish**, with a selector in the header. The initial language comes from your browser language; whichever you pick is remembered on the device. The labels shown in the guide (Assignees, "+ Subticket", "Next to the chat") are the ones in the Spanish version.

### 2. Markdown in the description

The description is rendered as Markdown on the card and in the dialog preview: bold, lists, code, tables and **clickable links**.

### 3. Links to messages and threads: `buzz://` and smart paste

This is where the real problem that gave rise to the fork was:

- Buzz copies a message's "Copy link" as `https://<community>/open/message?channel=…&id=…&thread=…`. That link opens the browser, not the app, and Buzz's Markdown only autolinks `http(s)`.
- On top of that, a `buzz://` link in the host's Markdown **is not autolinked**; it has to be turned into a link before rendering.
- And even when it is rendered as a link, `buzz://` **needs the relay session** to navigate. Without that `session` prop, the click does nothing.

What the fork does:

1. When **rendering** the description, `buzz://…` are turned into clickable links.
2. When **pasting** an `https://…/open/message?…` or `/open/channel/<id>` link into the description, it is converted on the fly to `buzz://message?…` / `buzz://channel/<id>` and **saved that way**.
3. When the link is opened, the relay **session** is passed in, so the click opens the thread inside Buzz.

**Correct form**: `buzz://message?channel=…&id=…&thread=…`. The canonical form **has no domain inside**: putting `buzz:` in front of the domain (`buzz://<relay>/open/…`) errors out.

### 4. Optional due date

A task without a date cannot be planned. Tickets accept an **optional** due date: set it in the dialog (date field, with **Remove date** and a pill preview) or, from an agent, with `due` on `tickets_create` / `tickets_update` (`""` clears it).

- On the card it sits in the **top row, next to the short ID and channel**, as a pill: **green** while the day has not passed, **red** with a `⚠` once it has. **Done** or **cancelled** tickets show it in grey: the work is closed and there is no point in keeping the alarm on.
- Stored as a `due` tag with the **local calendar day** (`YYYY-MM-DD`), no time: no timezone can shift it.
- An impossible date (`2026-02-30`) or a badly written one (`31/12/2026`) is rejected with an error; nothing is written.

### 5. Documentation

- README **in English** (`README.md`, cover), **Spanish** (`README.es.md`) and **original German** (`README.de.md`).
- Usage guide in Spanish: `tickets/GUIA.es.md`.
- Fork's default branch: `nonopp/main`.

## Installing the fork

**Settings → Plugins → Manage plugins → Add from Git**:

| Field | Value |
|---|---|
| Repository | `https://github.com/nonopp/buzz-artefakte` |
| Branch | `nonopp/main` |
| Folder | `tickets/dist` |

Install it, **reload Buzz** (⌘R) and open **Tickets** from a channel's `…` menu.

## Data model (for agents and the curious)

- Each ticket is a channel artifact with its own identifier, title, description, status, assignees, parent and creator/editor marks.
- It is referenced by **short ID** (`#a1b2c3`) in messages and descriptions.
- It is accessed through the `tickets_*` tools; agents sign with their own identity, which is why you can tell who did what.

## Status and pending work

Improvements already in `nonopp/main`: i18n, **manual card order within a column**, Markdown, `buzz://` + paste, the link session and the **optional due date**. **Pending upstream** (open issues at <https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte/issues>):

- #2: have the host's Markdown make `buzz://` links work directly, with the `session` proposal.
- #1: what is left of the list —labels, priority and discussion inside the ticket— (manual ordering and the due date are done in the fork and proposed on the issue).
- Add a `LICENSE` file to the original repository, which is what allows the improvements to be formalized upstream.

> **Key idea**: Tickets is a board that lives in the channel and shares its permissions; the fork fixes it so links to Buzz threads actually open the thread, and documents it in three languages.
