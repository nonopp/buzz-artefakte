# buzz-artefakte

*Sprache: [English](README.md) · [Español](README.es.md) · Deutsch*

> Hinweis: Diese Datei ist die unveränderte Original-Fassung des Upstream-Repos. Die Änderungen dieser Fork (Tickets: i18n, Markdown, `buzz://`-Links, manuelle Kartenreihenfolge, optionales Fälligkeitsdatum) stehen in [README.md](README.md) (Englisch) und [README.es.md](README.es.md) (Spanisch).

Buzz-Plugins für gemeinsame Artefakte in Kanälen. Sie speichern als NIP-AR-Kanal-Artefakte (kind 45010).
Zugriff = Kanal-Mitgliedschaft: Wer im Kanal ist, sieht und bearbeitet sie, Menschen wie Agents.

| Ordner | Plugin | Inhalt |
|---|---|---|
| `whiteboard/` | `uds.whiteboard` „Whiteboards“ | Excalidraw-Whiteboards, Agent-Werkzeuge `whiteboard_*` |
| `sheets/` | `uds.sheets` „Tabellen“ | Tabellen mit Formeln, Agent-Werkzeuge `sheet_*` |
| `slides/` | `uds.slides` „Folien“ | Foliensätze wie Slide-Artefakte: direkt auf der Folie bearbeiten, Layouts und Designs, Präsentieren, eigenes Fenster bzw. HTML-Datei, Export als PowerPoint, Agent-Werkzeuge `slides_*` |
| `tickets/` | `uds.tickets` „Tickets“ | Kanban-Board pro Kanal und über alle Kanäle („Alle Kanäle“) auf Buzz-Tasks (`buzz.task`), Agent-Werkzeuge `tickets_*` |
| `calendar/` | `uds.calendar` „Kalender“ | Termine pro Kanal mit NIP-52-Feldern (`uds.calendar.event`, Zusagen `uds.calendar.rsvp`), Monat und Liste, Termin-Karten im Chat, .ics und „In Outlook übernehmen“, Agent-Werkzeuge `calendar_*` |

Die gebauten Plugins liegen eingecheckt in `whiteboard/dist`, `sheets/dist`, `tickets/dist` und `calendar/dist`.

## Installieren

Buzz Desktop → Settings → Plugins → Manage plugins → Add from Git, je Plugin einmal:

| Plugin | Repository | Folder |
|---|---|---|
| Whiteboards | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `whiteboard/dist` |
| Tabellen | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `sheets/dist` |
| Tickets | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `tickets/dist` |
| Folien | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `slides/dist` |
| Kalender | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `calendar/dist` |

Die Plugins brauchen keine Zugangsdaten und starten keine Programme. Danach erscheinen
„Whiteboards“, „Tabellen“ und „Tickets“ im App-Dock. Tickets gibt es zusätzlich im Kanal-Menü neben dem Chat.

Plugins laufen in Buzz ohne Sandbox. Installiere sie nur aus diesem Repo.

## Bauen

```sh
cd whiteboard && npm ci && npm run build   # schreibt whiteboard/dist
cd sheets && npm ci && npm run build       # schreibt sheets/dist
cd tickets && npm ci && npm run build      # schreibt tickets/dist
cd slides && npm ci && npm run build       # schreibt slides/dist
cd calendar && npm ci && npm run build     # schreibt calendar/dist
```

Nach Änderungen an `src/` den Build mit einchecken, sonst bekommen andere die alte Fassung.

Hinweis: Das Excalidraw-Paket bringt eine öffentliche Firebase-Konfiguration von excalidraw.com mit
(`apiKey` in `whiteboard/dist/plugin.js`). Sie gehört zu Excalidraw, nicht zu uns, und wird nicht benutzt.

## UI-Test

Siehe `whiteboard/test/README.md` (echte Buzz-Bedienelemente, Mock-Relay, Playwright).
Der Pfad zu diesem Checkout kommt aus `ARTEFAKTE_DIR` (Standard `~/.buzz/REPOS/buzz-artefakte`).

## Folien: Speicherung und Grenzen

Ein Foliensatz ist ein NIP-AR-Artefakt (`type` `uds.slides.deck`) im Kanal, Inhalt deflate-komprimiertes JSON
(`{theme, slides:[{id, layout, title, body, …, notes}]}`), Rahmen 64 KB pro Event. Bilder werden nur als https-Link
eingebunden (später Upload in die Ablage). Gleichzeitige Änderungen werden pro Folie zusammengeführt.
Buzz gibt Plugins kein eigenes Fenster; „Eigenes Fenster“ versucht `window.open` und speichert sonst eine
eigenständige HTML-Präsentation (Pfeiltasten, F = Vollbild, N = Notizen, Drucken = PDF).

## Kalender: warum Artefakte statt NIP-52-Events

Der Buzz-Relay nimmt die NIP-52-Kinds 31922–31925 nicht an („restricted: unknown event kind“,
`crates/buzz-relay/src/handlers/ingest.rs` in block/buzz). Termine liegen deshalb als NIP-AR-Artefakte im Kanal,
mit denselben Tags wie NIP-52 (`start`, `end`, `start_tzid`, `location`, `t`, `r`; Teilnehmende als `participant`,
damit der Relay keine Erwähnungen daraus macht) und `nip52` = `31923` (mit Uhrzeit) oder `31922` (ganztägig).
Sobald der Relay NIP-52 annimmt, lassen sie sich 1:1 umsetzen. Termin-Karten im Chat: Nachrichten mit einem
`buzz://plugin?id=uds.calendar&…`-Link zeichnet das Plugin als Karte mit Zusagen.

## Buzz-Kurs: Wiki und Plugin `uds.course`

Die [Wiki des Forks](https://github.com/nonopp/buzz-artefakte/wiki) ist ein praktischer Kurs zu Buzz und Plugins auf Spanisch und Englisch: 12 Kapitel (was Buzz ist, Identität und Communities, Nutzende/Agents/Teams, Kanäle und Nachrichten, Workflows, offizielle und Community-Plugins, das Tickets-Plugin, FAQ und Glossar).

Dieselbe Wiki lässt sich mit dem Plugin `uds.course` (Ordner `course/dist`) direkt in Buzz lesen: Es fügt den Tab **Curso de Buzz** mit Kapitelverzeichnis, Sprachauswahl Spanisch/Englisch und Navigation zwischen den Seiten hinzu. Die Inhalte liegen in `course/content/es` und `course/content/en`; `npm run build` erzeugt das Paket neu und bricht ab, wenn es 8 MiB überschreitet.
