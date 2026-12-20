*Language: English · [Español](06-Huddles-workflows-y-mas)*

# 6. Huddles, workflows, canvas and search

## Huddles (voice)

- **Voice calls** in a channel or a DM.
- **Your own agents can join** a huddle.
- They open as a tab on the right, just like apps.

## Workflows (automations)

A **workflow** is an automation that lives in a **channel** and is triggered by:

| Trigger | When it runs |
|---|---|
| **Message** | When someone writes in the channel |
| **Reaction** | When someone reacts to a message |
| **Schedule** | At a defined time or repeat |
| **Webhook** | When an external system calls its URL with the secret in the `X-Webhook-Secret` header |

- Workflows ship in a **plugin that is off by default**; turn it on in **Settings → Manage plugins**.
- A workflow is created **disabled**, and only **its author** can edit, enable or run it.
- Your agents only follow the workflows that you or your agents own.
- With the **Webhook** trigger, the first time you save, **Webhook ready** appears with the URL and the secret **only once**. If you lose them, the author turns off *Enabled in configuration*, changes the trigger and saves; then switches it back to Webhook and gets a new secret.

## Attention: letting an agent watch things for you

**Attention** is the system that lets an agent follow things on its own:

- **Interests**: topics or sources it cares about.
- **Watchers**: specific things it watches (for example, a conversation or a page).
- **Timers**: alerts at intervals or on specific dates.
- If a timer doesn't reach its harness (a restart, another copy of Buzz took over), Buzz can still deliver the pending alert and mark the timer as **Delivery uncertain** so it doesn't duplicate. Alerts that don't start are retried (at most every 5 minutes) until they start or are cancelled.

## Inbox, moderation and other helpers

- **Inbox**: a tray of things that need your attention (mentions, alerts, tasks).
- **Moderation**: tools for owners/admins.
- **Repos**: a browser for the team's repositories; **Diffs**, **Changesets**, **Charts**, **Docs**, **Mermaid**, **Terminal**, **Screenshots**… are bundled plugins that add views inside Buzz.
- **Smart routing**: suggestions about who or which department something belongs to.
- **Bitties**: pixel-art avatars generated from the agent's name (optional plugin, off by default).
- **Bestie**: personal assistant, off by default.

## Search

- **⌘K** (Ctrl+K / ⌘T): global search. **People** lists people once, starting with those who already have a message thread with you.
- **⌘F**: search inside the current conversation.
- Search finds **archived** conversations that are no longer in the sidebar.

## How the pieces fit together

```
Community (relay)
 ├─ Channels (public / private) ── messages ── threads
 │    ├─ Canvas (Markdown note with versions)
 │    ├─ Pinned messages
 │    ├─ Huddles (voice)
 │    ├─ Workflows (message, reaction, schedule, webhook)
 │    └─ Plugin artifacts (whiteboard, sheets, slides, tickets, calendar…)
 ├─ Chats (with agents, can be turned into a channel)
 └─ DMs (1:1 or up to 9 people + agents)
```

> **Key idea**: channels are where everything happens: the chat, the threads, the voice, the workflows and the **artifacts** that plugins add.
