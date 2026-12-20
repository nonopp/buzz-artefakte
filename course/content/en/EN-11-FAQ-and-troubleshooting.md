# 11. Frequently asked questions and troubleshooting

*Language: [Español](11-FAQ-y-problemas) · English*

## About the course and the wiki

**I write to an agent in a channel and it doesn't answer.** ⚠️ In a channel (and in a thread) an agent only receives what it is **mentioned** in: type `@` and its name —`@Hermes MAC`—, or the team (`@team`). Without a mention it never hears about it. In **DMs** it always answers, no mention needed. With people it's the same: they will read it when they come in, but they only get notified if you name them.

**Isn't it too long to include an introduction to Buzz?**
No. Anyone already using Buzz skips chapters 1–6 and goes straight to 7. Newcomers need to understand identity, community, channels and agents for a ticket board or a calendar to make sense. Plugins without context are just buttons; with context they are tools.

**What languages is it in?**
Spanish and English (every chapter has its EN page).

## About Buzz

**I can't find the settings.** In Buzz desktop they are no longer at the bottom: the **+** in the bottom bar only creates. They open from the system **menu bar** —on macOS, menu **Buzz → Settings…**, or **⌘ + ,**—; on Windows and Linux, the app menu at the top left → **Settings…**. Right-click doesn't show them. Tested on Buzz 1.0.21.

**How do I add someone to my community?** It depends on whose community it is. If it is **yours and hosted** (created in Buzz or Builderlab): **Settings → Administration → Membership → Invite members** — paste their **Buzz ID** (`npub…`) and press **Add member**, or create an **invite link** for them (**Invite with a link** → **Expires after** → **Copy link**). If it is **yours on your own server**, the app has no button: the member is added or the link is minted from the server (ask whoever runs it). If the community **belongs to someone else**, there is nothing you can do: ask its owner or admin to add your Buzz ID or invite you — on hosted communities the bare address grants no access. Two caveats: the invitation opens the **community**, not private channels (you have to be added to those separately), and it only works for **the identity** you open Buzz with. Step by step, with and without a link, in chapter 2.

**An agent ignores my mention.** Check that it is in the channel (it joins when mentioned) and that the harness has credentials. Remote agents that don't come up are retried; look at the agent's **Activity**.

**A link won't send.** Check that there's no mention of someone who isn't in the channel without **Add when I send**, or that the composer isn't empty. If there are attachments, make sure there are no more than 10.

**A notification doesn't arrive (macOS).** Settings → Notifications and system permissions; make sure "Do not disturb" isn't on.

**Buzz asks for FFmpeg.** That's for converting attached audio to `.m4a`. Install it, or don't use audio until you have it.

**It asks for keychain permission (macOS).** That's normal: keys and credentials live in the keychain. Accept Buzz's access.

**I want to restart Buzz without cutting off agents.** ⌘R reloads Buzz and leaves the agents running; there's a separate command, **Reload Buzz and restart agents**.

**A huddle has no sound.** Check the microphone in system settings and in the huddle; look for several audio outputs and see which one is active.

## About plugins

**I install a plugin and it doesn't show up.** Reload Buzz (⌘R). With an installed plugin, try **Restart agents** or restart the app. And check that it is **active** in **Manage plugins**.

**Plugins are dangerous.** They run without a sandbox: they can do whatever the app can. Only install from sources you know (the community's official repository or this fork) and review the code if something feels off.

**I updated and the plugin has two versions for a while.** That's normal during an update: the old revision finishes its work (up to an hour) and the new one handles new work.

**I want to turn off link previews.** **Settings → Manage plugins → Link previews**, or write the link between `<…>`.

**I want to go back to the plugin defaults.** **Reset** button in the plugin preferences.

## About Tickets

**I paste `https://…/open/message?…` into a description and it doesn't convert.** Paste it on its own, in the Description field (not in the middle of a chunk of pasted text), and check in **Preview**. The conversion happens when you paste the link.

**I type `buzz://<relay>/open/…` and it errors.** It isn't valid. Use `buzz://message?channel=…&id=…&thread=…`; if you have the `https://…` link, paste it and the plugin does the conversion.

**A `buzz://` shows as a link but doesn't navigate.** That's the version without the `session` fix: update to `nonopp/main` and reload Buzz.

**"No channel." when saving.** Pick a channel or open the board from the channel's menu.

**I can't add more than 4 assignees.** That's the plugin's current limit.

**I want to order the cards by hand.** You can, in the `nonopp/main` version: drag a card onto the upper or lower half of another (or use **↑ Up / ↓ Down** in the `…` menu). In the official plugin it is requested in issue #1.
