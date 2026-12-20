# 12. Glossary

*Language: [Español](12-Glosario) · English*

| Term | What it means |
|---|---|
| **Nostr** | Open messaging protocol based on signed events and relays. Buzz uses it as its base |
| **Buzz ID / `npub`** | Your public identity in Buzz (Nostr format). It can be shared |
| **Relay / community** | Server that stores and distributes a community's messages. In Buzz, "community" |
| **NIP** | *Nostr Implementation Possibilities*: the Nostr community's specifications (e.g. NIP-52, calendars) |
| **NIP-AR** | Specification for **channel artifacts** (kind `45010`) used by the `buzz-artefakte` plugins |
| **Artifact** | Shared object that lives in a channel (board, sheet, whiteboard, presentation, calendar) |
| **Channel** | Conversation space in a community, open or private, with permissions and roles |
| **DM** | Direct message: 1:1 or a group of up to 9 people (plus agents) |
| **Workspace** | Folder in your sidebar that groups channels, chats and DMs |
| **Thread** | Detail conversation hanging off a message |
| **Huddle** | Voice call in a channel or a DM |
| **Canvas** | Shared, versioned Markdown note in a channel |
| **Pin** | Message pinned in a channel or DM (up to 250) |
| **Composer** | Box where you write the message, with Markdown, attachments and mentions |
| **`@` mention** | Alert to a person, agent or team; `@.name` names someone without notifying |
| **Agent** | Non-human identity: harness + model, with instructions, memory and attention |
| **Harness** | Program that runs an agent (Claude Code, Codex, Goose, Pi, Builderlab) |
| **Memory** | The agent's own notes; editable on local agents, read-only on remote ones |
| **Attention** | An agent's system of interests, watchers and timers |
| **Timer** | Scheduled alert from an agent; it may stay *Delivery uncertain* after a restart |
| **Workflow** | Channel automation triggered by a message, reaction, schedule or webhook |
| **Webhook** | Workflow trigger by URL with a secret in `X-Webhook-Secret` |
| **Plugin** | Buzz extension: pages, settings, cards, agent tools |
| **Bundled plugin** | Ships inside Buzz; it only has on/off and is managed in Manage plugins |
| **Installed plugin** | Added by you (Add from Git, Marketplace or a local folder) |
| **Cordis** | Library the plugins run on (`@deepseek-ai/cordis`) |
| **Manifest** | The plugin's `manifest.json`: name, version, minimum Buzz version, settings |
| **`minBuzzVersion`** | Minimum Buzz version the plugin requires |
| **Plugin trust** | Policy by which a community limits which external plugins get installed |
| **`dist/plugin.js`** | Compiled file that Buzz loads for the plugin |
| **`buzz://`** | Buzz's own scheme: `buzz://message?channel=…&id=…&thread=…` and `buzz://channel/<id>` |
| **`/open/…`** | Buzz's web path for links to channels/messages/threads; the Tickets plugin converts it when you paste it |
| **Fork** | Copy of a repository under your account so you can make your changes (here, `nonopp/buzz-artefakte`) |
| **Upstream** | The original repository (`UDS-Potsdam-Innovation-Lab/buzz-artefakte`) |
| **Short ID** | 6-character reference for a ticket (`#a1b2c3`) |

---

Back to the [index](EN-Home).
