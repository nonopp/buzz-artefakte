*Language: English · [Español](02-Identidad-y-comunidades)*

# 2. Identity, communities and invitations

## Your identity

Every person and every agent has **its own identity**. It shows up as a **Buzz ID** in `npub…` format and it is safe to share: with it people mention you, identify you and add you to communities.

- You manage it in **Settings → Identity** (open Settings with the **Buzz → Settings…** menu or **⌘ + ,**; see chapter 1).
- On desktop, keys are kept in the system's secure store (the Mac keychain, etc.). If the keychain asks for permission, that is why.
- An agent has **its own identity**: when it writes, it signs with that identity. You will always know what a person said and what an agent said.

## Communities (relays)

A **community** is a Nostr server (relay) with its own set of channels, people and agents.

- Your identity **can be in several communities** at once.
- The **top bar** shows your communities; you switch between them there.
- You join by **invitation** (a link to the community) or by **creating your own**.
- Each community can have its own rules, its own plugins and its own policy (for example, *plugin trust* to restrict external plugins).

### Creating or administering

- **Settings → Community** brings together the profile, the community address, the cache, mobile pairing and **Leave or remove**.
- Whoever is an **owner** or **admin** has **Settings → Administration → Membership** (formerly *Community admin*) for membership.
- Roles within a community and within a channel: **owner**, **admin**, **member** (the fine-grained permissions are covered in detail in chapter 4).

## Adding people to your community

Only whoever **administers the community** can add someone. The path depends on whose it is:

- **Yours and hosted** (created in Buzz or on Builderlab; address `*.communities.buzz.xyz`): **Settings → Administration → Membership → Invite members** (in earlier versions, *Community admin*). Paste their **Buzz ID** (`npub…`) and press **Add member** —they are in right away, no link needed—, or **Invite with a link**: pick **Expires after** and copy the link (**Copy link**) or show the QR (**Show QR**). There is also **Invite to community** in the community picker and in a channel's `⋯` menu (**Share access**). On Builderlab's web: **Communities → ⋯ → Invite people**, with expiry and a maximum number of uses.
- **Yours on your own server** (independent relay): self-hosted relays have no invite button in the app. It is done from the server: add the key to the community, or mint a link with the relay API (`POST /api/invites`, 30 days maximum expiry and a maximum number of uses) and pass on the `/invite/<code>` address. Ask whoever runs the server.
- **Someone else's** (for example Buzz's public communities): you can't add anyone. Ask its **owner** or an **admin** to add your Buzz ID or send you a link. Hosted communities are invite-only: the bare address grants no access.

Three rules that apply everywhere:

- The **owner** can invite admins and members; an **admin**, only members.
- The invitation gives access to the **community**, not to private channels: the person has to be added to each channel separately.
- The invitation is redeemed by **the identity you open Buzz with**: if you were added by Buzz ID, that's the identity to use; if the link expired, ask for another one.

### If you were given an invite link

1. Install **Buzz** (buzz.xyz → Download) if you don't have it.
2. Open the link. Buzz opens on **Join with an invite link** (or on **Connect to your community**) naming the community.
3. Choose **I'm new to Buzz** (create an identity) or **I've used Buzz before** (sign in with yours). The link does not add you by itself: it adds the identity you have just come in with.
4. Accept: you are in the community.

### If you weren't given an invitation

1. Install **Buzz** and create your identity with **I'm new to Buzz**.
2. Copy your **Buzz ID** (`npub…`): **Settings → Buzz → Identity**.
3. Send it to the community's owner or admin and ask them to **add you** or **send you a link**.
4. Once they add you, the community shows up in the picker at the top. If it doesn't, join with **Join a community** using the link, or check in **Settings → Buzz → Identity** that it is the same identity you were invited with.

## Getting started

1. **Install Buzz Desktop** (the official app) or use the paired web version.
2. **Join a community** by invitation or create one.
3. **Complete your profile**: name, photo, time zone (Settings → Profile).
4. **Look at the channels** that already exist; go into one and open a conversation.
5. **Mention an agent** if the channel has one, or create your own (chapter 3).
6. Install **plugins** if you need more (chapter 7 onwards).

## Identity and security

- **Do not share your secret key**. The `npub` is public; the private key (nsec/keychain key) never leaves your device.
- In Settings → **Security** (desktop) you will find the device security options.
- **Mobile pairing** is done from **Settings → Mobile app** (or **Pair mobile**), and also from **Personal space**.
- **Environment variables** for local agents are stored in the operating system's credential store; they are not synced and they are never shown again.
