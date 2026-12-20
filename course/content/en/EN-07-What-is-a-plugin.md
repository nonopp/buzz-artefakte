*Language: English · [Español](07-Que-es-un-plugin)*

# 7. What a plugin is and how to install it

## What it is

A **plugin** is an extension you add to Buzz **without modifying the application**. It can provide:

- **Pages and panels** inside the app (a tab in the sidebar, a view inside a channel, a side panel).
- Its own **settings**.
- **Cards** inside messages or the chat (for example, a ticket or an event).
- **Tools for agents**: functions an agent can call (`tickets_create`, `pin`…).
- **Behaviour**: listening to events, processing messages, reacting.

The app provides the navigation, the settings, the installation and the error boundaries: if a plugin's page fails, the rest of Buzz stays alive.

## Where they live

- **Bundled plugins**: they come inside Buzz and they are what make up much of the app (Channels, Agents, Inbox, GitHub, agent harnesses…). Turn them on and off in **Settings → Manage plugins**.
- **Installed plugins**: the ones you add yourself. They are stored **one per folder** in your profile's plugins folder. Each one builds to a single JS file with its settings and its manifest (`dist/plugin.js`, `dist/manifest.json`).

## Installing a plugin

### 1. From Git (the usual way)

**Settings → Plugins → Manage plugins → Add from Git** (open Settings with the **Buzz → Settings…** menu or **⌘ + ,**; see chapter 1) and fill in:

| Field | What to put |
|---|---|
| **Repository** | Repo URL, e.g. `https://github.com/nonopp/buzz-artefakte` |
| **Branch** | optional; if you leave it out, the default branch. For our Tickets fork: `nonopp/main` |
| **Folder** | the folder containing `plugin.js`/`manifest.json`, e.g. `tickets/dist` |

### 2. From the community Marketplace

**Manage plugins → Marketplace** lists plugins from other people. Viewing a listing installs nothing; you need **Add**, which installs the commit you reviewed.

### 3. From a previous install

If you reinstall a plugin page you already had, Buzz keeps the on/off switch as your choice.

### 4. Uninstalling and updating

- **Remove** deletes the installation and its switch. A bundled plugin that was replacing an installation follows your choice.
- **Update** downloads the latest commit from the source and restarts the plugin. If the plugin had agent sessions working, that work isn't cut off: the new revision goes into new sessions and the old one lives until it finishes its last turn (at most an hour).
- If a plugin isn't **active**, it still updates but doesn't show up until **Restart agents** or a Buzz restart.

## Permissions and trust

- **Plugins run without a sandbox**: they can do whatever the app can. Only install from sources you trust. **Only from this repository** is a good rule for the community ones.
- A plugin can be **restricted** to a list of approved plugins (plugin trust), declare **environment variables** (`agentEnv`) for a process it launches, or require a **minimum Buzz version** (`minBuzzVersion`).
- If the plugin ships an **install link** or is installed by policy, Buzz shows the grant so you can review it before giving access to variables.
- Plugin settings are not edited by hand in the database: change them from their settings page or from the plugin API.

## Anatomy of a plugin (for anyone who wants to code)

- It's written in **TypeScript/React** and runs on **Cordis** (`@deepseek-ai/cordis`): the plugin declares the services it needs in `inject` (`pages`, `react`, `shortcuts`, `commands`, `notifications`…) and its `apply(ctx)` runs once they're ready.
- Everything it registers (pages, commands, shortcuts, timers, listeners) **cleans itself up** when the plugin is turned off or replaced.
- The API is a **preview**: details change between Buzz versions; the code of the bundled plugins in `src/bundled/` is the best reference.
- It's built with `npm ci && npm run build` and the result is uploaded to the repo (the `dist/` folders in `buzz-artefakte` are committed).

## Checking that it works

1. Install it and **reload Buzz** (⌘R) if it doesn't show up.
2. Look for its **page** in the sidebar or for its entry in the channel's **`…` menu**.
3. If it's an agent plugin, ask an agent to use one of its tools, or check its activity.
