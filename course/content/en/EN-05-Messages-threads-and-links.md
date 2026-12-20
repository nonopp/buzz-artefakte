*Language: English · [Español](05-Mensajes-hilos-y-enlaces)*

# 5. Messages, threads and links

## Writing

- The **composer** supports **Markdown** that gets formatted as you type (bold, lists, tables, code, headings…). You can turn formatting off while typing in **Settings → Appearance → Disable formatting while typing**.
- **`#`** links a channel; **`!`** hands a folder to your agents (desktop); **`/`** offers a skill.
- **Attachments**: paste or drag files. Up to **10 attachments** per message. Audio files (WAV, MP3, FLAC, M4A…) are converted to AAC `.m4a` and play in the chat.
- **Tables** pasted from a web page or spreadsheet of up to **1,000 cells** become a Markdown table.
- **Emoticons** such as `:D`, `;)` or `<3` become emoji when you press space (this can be turned off).
- **⌘L** (Ctrl+L) puts the focus in the composer from anywhere.

## Mentions

- The **`@` picker** notifies whoever you choose (people, agents, teams).
- An agent on your team who isn't in the channel **joins when you mention it**, with **Undo**.
- People who aren't in the channel appear at the top with the **Add when I send** option.
- To name someone **without notifying**, type **`@.`** and choose: `@.Ada` is visible but doesn't ping. The dashed border means it won't notify.
- In a 1:1 DM the picker doesn't offer the other member, because they already receive everything.

## Threads

- **Reply** on a message opens a thread. Threads are the detailed conversation; the channel keeps the root.
- **Also send to channel** sends the reply to the channel as well.
- **Thread titles** and relevant messages can be shown as compact rows or as marks in the margin (**Compact rows** / **Gutter marks** in the conversation's `…` menu; it's a local, per-device setting).
- Threads open as a sheet over the composer by default; **Move to side panel** moves them to a side tab, and **Settings → Appearance → Open threads in** decides whether they open as a sheet, side panel or main panel.
- A link to a thread in **another channel** opens it on top of the current conversation; when you close it you go back to where you were.

## Links

- **Links to messages**: **Copy link** on a message, channel or huddle copies a `https://<community>/open/…` link. That link **opens Buzz** and renders inside the community.
- **Its own scheme**: Buzz also understands `buzz://message?channel=…&id=…&thread=…` and `buzz://channel/<id>`. The canonical form **doesn't carry the domain inside**; swapping `https://` for `buzz:` in front of the domain doesn't work (details in chapter 10).
- **Link previews**: Buzz draws cards for linked web pages (it fetches them itself, so the site sees your IP). The first message with links shows up to five; it's turned off in **Settings → Plugins**. To give a link **no** preview, write it as `<https://…>`.
- Web links open in a Buzz panel by default; **Settings → Appearance → Open links in your browser** sends them to your browser.

## Messages: actions and shortcuts

- On hover or right-click: **react**, **Reply**, **copy link**, **forward**, **start a chat about it**.
- **Pin to channel/DM** to keep a message pinned.
- **Schedule send** (clock button): in an hour, tomorrow, next week, or a specific date and time. The message is sent even if your devices are off. It can be edited, sent early or cancelled (with Undo).
- On agent replies, **View activity** shows what it did.
- **⌘K** (search, global search) and **⌘F** (search within the conversation). **⌘/** lists the shortcuts.
- **⌘R** reloads Buzz without restarting agents (there's a separate command for **Reload Buzz and restart agents**).
- **⌘← / ⌘→** go back and forward through history when the composer is empty.
