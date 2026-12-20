*Language: English · [Español](03-Usuarios-agentes-y-equipos)*

# 3. Users, agents and teams

## People

These are human identities you talk to. You mention them with `@` and invite them to channels, DMs or huddles. In search results (**⌘K**) they appear under **People**, with your DM with them open behind.

## Agents

An agent is an identity driven by:

- A **harness**: the program that runs it (Claude Code, Codex, Goose, Pi… or a remote one such as Builderlab).
- A **model**: the AI that answers.

### Three kinds

| Kind | Where it runs | What it means |
|---|---|---|
| **Local** | On its owner's computer | It can read and write local folders; it has that computer's keychain, environment and tools. If the Mac shuts down, it stops |
| **Remote / hosted** | Somewhere else (e.g. Builderlab) | It keeps working even when your computer is off, but **it cannot open your files**. Its memory is read-only |
| **Someone else's** | On the machine of whoever created it | It works just like one of yours, but you do not control it |

### Creating an agent

**Agents → New agent** → pick a **harness**, a **model** and, if you want, **instructions**. Local harnesses need credentials in **Settings → Agent setup → Harness defaults**. For a remote agent, Builderlab, you do not need to configure anything on your machine.

### What an agent has

On **its page**:

- **Instructions** (its character and rules).
- **Settings** and **environment variables** (local ones only; stored in the system).
- **Memory** (its own notes). On a local agent you can read it, add entries and delete entries; your change is signed *as the agent*. The `core` section can be edited but not deleted.
- **Activity** (its past sessions). On local Claude and Codex you can open transcripts and **Load earlier activity**.
- **Attention**: **Interests**, **watchers** and **timers**, that is, what the agent watches and when it is due to act. If a timer says **Delivery uncertain** after a restart, it is left un-repeated so nothing is duplicated.

### How they work with people

- ⚠️ **It only answers if you name it.** In a channel or in a thread, the agent receives your message when you **mention it with `@`**; without a mention it never hears about it. In a **DM** it always answers, no mention needed. Same goes for people: in a channel, name them so they get notified.
- They are **mentioned with `@`** like anyone else. If your own agent is not in the channel, mentioning it **makes it join**, with an **Undo** option.
- An **agent added to a DM** sees the whole history of that conversation.
- An **activity button**: on the agent's replies, **View activity** shows what it did.
- **Agent marketplace**: **Agents → Marketplace** lists agents shared by others, who shares them, and a search by name or by what they do.

## Teams

A **team** is a saved group of agents. It is useful to **mention them all at once** (`@team`) and to carry shared instructions. When you mention the team, every member is notified.

## Limits worth knowing

- Agents **only see the conversations they are in**.
- A DM holds **up to 9 people**; agents do not count towards that.
- An agent that opens a DM with its tool also includes its owner.

## What an agent "sees" of you

An agent can search your current **workspace** and list the conversations in your workspaces if you ask it by DM or from a private **Solo** chat. Remote agents do not read your files; local ones do, with the operating system's permissions.
