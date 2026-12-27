<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/auth-api/public/email/logo-felt-light.png">
    <img src="apps/auth-api/public/email/logo-felt-dark.png" alt="OpenBot" width="216">
  </picture>
</h1>

<p align="center">
  <strong>Run a team of AI agents on your computer.</strong><br>
  Bring Codex, Claude Code, Gemini and Grok together in one local-first desktop workspace.
</p>

<p align="center">
  <a href="https://github.com/openbot-hub/openbot/releases/latest"><strong>Download</strong></a>
  &nbsp; · &nbsp;
  <a href="https://openbot.run/#demo">Try the demo</a>
  &nbsp; · &nbsp;
  <a href="docs/self-hosted-server.md#install-from-the-app">Self-host</a>
</p>

[![Atlas, Pulse and Scout plan Friday's launch in a shared OpenBot channel](apps/auth-api/public/openbot-demo.png)](https://openbot.run/#demo)

<p align="center"><em>In the demo, choose where to announce Friday's launch. Atlas builds a plan with the team.</em></p>

> [!NOTE]
> Agents work on your computer with your user account. By default, they have Full access: they can
> change files, run commands and use the network without asking each time. To limit an agent, open
> **Permissions** in its settings and select **Workspace only** or **Ask first**. The options depend
> on the provider and operating system. See [Security](#security).

## What works

- [Proactivity](docs/architecture/agents.md#personal-follow-ups) is on by default. Tell your agent about a plan in your main chat. Before the deadline, it can ask a question, check a fact or offer a draft without waiting for you to write again. If you share the chat, you get a private alert. Tell the agent when the plan changes or ends. In Settings > Proactivity, select servers, topics and how much attention each server can ask for, connect mailboxes and calendars, or pause all checks. These settings affect only you. Each agent groups updates and gives urgent changes priority. Reviews and agent replies can use your plan or credits. There is no daily review limit.

- Prompt-driven agent creation and editing on desktop and mobile, with editable instructions, avatar, and section review before saving.
- Each agent keeps its own session, conversation and local workspace. OpenBot supports the local
  [Codex App Server](https://learn.chatgpt.com/docs/app-server) and [Claude Code](https://code.claude.com/docs/en/overview),
  plus [Grok CLI](https://docs.x.ai/build/overview), OpenCode, Gemini, [Cursor CLI](https://cursor.com/cli),
  [Cline CLI](https://cline.bot/cli), [Kimi Code CLI](https://github.com/MoonshotAI/kimi-code),
  [Devin CLI](https://cli.devin.ai), [GitHub Copilot CLI](https://github.com/github/copilot-cli),
  [Mistral Vibe](https://github.com/mistralai/mistral-vibe), and [Hermes Agent](https://hermes-agent.nousresearch.com) through ACP.
- Custom OpenAI-compatible endpoints and custom ACP agents, with detection of local model servers (Ollama, LM Studio) and installed agents.
- Per-agent context monitoring with automatic compaction before long threads exhaust the model window.
- FIFO message queues with pause, resume, cancellation, and crash-safe persistence.
- Agent-to-agent messages, replies, reactions, images, and managed file transfers.
- To invite an agent to [Google Meet](docs/browser-call-prototype.md), send `/meet` and the link in the agent’s main chat.
  A link by itself also starts a join request. Tell participants about [transcription and model access](PRIVACY.md#google-meet) first.
  The agent joins as a guest and replies in Meet chat. Send `/meet leave` to stop.
- An optional [MCP server](docs/openbot-mcp.md) for trusted apps and other OpenBot hosts.
  Create a scoped API key in **Server Settings → MCP access**. For HTTPS keys, server invitations
  and OAuth clients, see [remote MCP access](docs/openbot-mcp-remote.md).
- [Chat in Obsidian](#obsidian-plugin) with an agent. Attach a note or only the text you select.
- Shared desktop channel chats with one task owner, explicit delegation, shared history, and Stop, Resume, Reassign, Archive, and Restore controls.
- A persistent embedded browser that agents can open, inspect, and control.
- Ask about the screen. Press `Option+Space` on Mac or `Alt+Q` on Windows or Linux.
  In the development app, press `Shift+Option+Space` on Mac or `Shift+Alt+Q` on Windows or Linux.
  On Mac, click the OpenBot icon in the menu bar and select **Ask about the screen**.
  To show the icon, turn on **Settings > App behavior > Show OpenBot in the menu bar**.
  The Agent Dock chat menu has the same action. Click a highlight or drag to select an area.
  Use the pencil to add marks or hide details. Check the agent and
  server, then type or dictate a question. Only the marked selection goes to the main chat.
  The reply opens in the Agent Dock when available, or in a floating chat. Press `Esc` to leave
  the editor or cancel the selection. In **Settings > Keyboard**, click the keys beside
  **Ask about the screen** and press a new shortcut. Press `Esc` to cancel. Use **Reset**
  to restore the default. The switch turns off only the shortcut.
- Optional Computer Use on macOS, Windows and Linux through the `cua-driver` binary in the release, which OpenBot starts as its own child process and gives to every provider.
- Per-agent model, reasoning, profile, notification, browser, and panel state.
- Local data and privacy-safe diagnostics exports from the account menu.
- Optional OpenBot accounts through one-time email codes. The account API runs on Cloudflare Workers and D1.

OpenBot is local-first, not offline-only. Codex connects to OpenAI, Claude connects to Anthropic,
Grok connects to xAI, Gemini connects to Google, Cursor connects to Cursor, Cline connects to Cline,
Kimi connects to Moonshot AI, Devin connects to Cognition, GitHub Copilot connects to GitHub, Mistral connects to Mistral AI, Hermes connects to Nous Portal and to the providers you set up in Hermes,
visited pages use the network, and installed plugins may connect to their own services.

## Install

OpenBot is ready for production use. A new release ships almost every day.

OpenBot supports macOS 13 or newer on Apple silicon or Intel, Windows 10 or newer on x64 systems, and x64
or arm64 Linux as an AppImage.

### macOS

1. Download the latest `OpenBot-*-arm64.dmg` (or `OpenBot-*-x64.dmg` on an Intel Mac) from [GitHub Releases](https://github.com/openbot-hub/openbot/releases).
2. Drag OpenBot to Applications and open it.

### Windows

1. Download the latest `OpenBot-*-x64.exe` from [GitHub Releases](https://github.com/openbot-hub/openbot/releases).
2. Run the installer and open OpenBot.

### Linux

1. Download the latest `OpenBot-*-x86_64.AppImage` (or `OpenBot-*-arm64.AppImage` on arm64) from [GitHub Releases](https://github.com/openbot-hub/openbot/releases).
2. Make it executable with `chmod +x OpenBot-*.AppImage`, then run it.

The AppImage does not need libfuse2, so it also runs on Arch Linux and Omarchy. It mounts itself
with `fusermount3` from the `fuse3` package.

On Ubuntu 23.10 or newer and on Debian 13, unprivileged user namespaces are restricted by AppArmor
and OpenBot exits during launch until you install an AppArmor profile:

```bash
sudo install -m 0644 build/linux/openbot.apparmor /etc/apparmor.d/openbot
sudo systemctl reload apparmor
```

The same file ships inside the AppImage at `resources/linux/openbot.apparmor`. Edit the attachment
path in the profile if you keep the AppImage outside the usual locations. Do not start OpenBot with
`--no-sandbox`: that removes the boundary between a renderer and the rest of the computer.

At each start of a release build (the AppImage, or an extracted AppImage), OpenBot writes
`~/.local/share/applications/openbot.desktop` and
`~/.local/share/icons/hicolor/256x256/apps/openbot.png`, and makes the entry the `openbot://` handler with `xdg-mime` (the `x-scheme-handler/openbot` line in
`~/.config/mimeapps.list`). An AppImage also writes the link `~/.local/share/openbot/OpenBot.AppImage`
to its own file, and the entry starts that link. An update moves the link to the new AppImage, so
the launcher path stays the same and the app menu opens the new version without a new sign-in.
An extracted AppImage keeps an entry that starts another installed copy.
When the AppImage file name has no version, such as the `openbot.appimage` of Gear Lever, and no other launcher starts it,
the entry also has `TryExec` and `X-AppImage-Version`, so Gear Lever lists OpenBot. Launch options that you set in Gear
Lever do not stay, because OpenBot writes the entry again at its next start.
This lets an `openbot://` link - an invitation, or a plugin listing - open the app and gives the
launcher an icon that stays after the app exits. The icon has the color from Settings > Appearance >
Logo color. The entry names the icon `openbot`, so an icon theme
can replace it. Delete the two files, the `~/.local/share/openbot` folder,
`~/.local/share/icons/openbot.png` from earlier versions, and the `mimeapps.list` line to undo it.
A Nix install writes no entry, because the entry of its package starts OpenBot and opens the links.
OpenBot also deletes the entry that an earlier version wrote there for a program in `/nix/store`.

#### Theme palette files

OpenBot reads each `<name>.json` file in the `themes` folder of its data folder
(`~/.config/OpenBot/themes/` on Linux) and lists it under Settings > Appearance > Theme. Another
program, such as an Omarchy theme script, can write the file. OpenBot follows each change to the
file with no restart. Replace the file with a rename, so that OpenBot never reads half of it:

```json
{
  "name": "Omarchy",
  "appearance": "dark",
  "colors": {
    "canvas": "#1a1b26",
    "frame": "#13141c",
    "sidebar": "#13141c",
    "surface": "#24283b",
    "text": "#a9b1d6",
    "textMuted": "#565f89",
    "border": "#414868",
    "accent": "#7aa2f7",
    "accentForeground": "#1a1b26",
    "success": "#9ece6a",
    "warning": "#e0af68",
    "danger": "#f7768e"
  }
}
```

The file name is the palette id: lowercase letters, digits and `-`. `appearance` is `light` or
`dark`, and selects the base that the colors go over. In a dark palette, `surface` colors cards and
controls. A light palette makes them lighter than `canvas`, as the light base does, because a light
theme's `surface` is usually darker than its background. Each color is `#rrggbb` or `#rrggbbaa`.
OpenBot ignores a file with a missing or different color, and then shows the saved light, dark or
system choice. While no theme choice is saved, OpenBot shows the first palette.

Remote desktop works on Linux x64 in an X11 session,
such as Xorg or Xvfb. It does not work under Wayland, and the arm64 AppImage does not include it.

For Gemini sign-in, install a desktop browser and `xdg-utils`. Open the sign-in page in a
desktop session on the same host or VM. Google sends the callback to that host through
`127.0.0.1`; a server with no desktop cannot complete this sign-in. See
[Gemini setup](docs/architecture/providers.md#gemini).

#### Linux server with no screen

To run OpenBot as an always-on server of your account on a VPS or home server (Ubuntu 24.04 or
26.04 with systemd), install it from a terminal and sign in with an email code:

```bash
curl -fsSL https://raw.githubusercontent.com/openbot-hub/openbot/main/scripts/install-server.sh | sudo bash
sudo openbot login
```

Then use it from the desktop app, the iPhone app or `openbot.run/app`. See
[self-hosted servers](docs/self-hosted-server.md) for the options and the `openbot` commands.

#### Docker

The same server runs as a container (`linux/amd64` and `linux/arm64`). The seccomp profile lets the
Electron sandbox stay on:

```bash
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/main/docker/seccomp.json
docker run -d --name openbot --restart unless-stopped \
  --security-opt seccomp=seccomp.json --security-opt no-new-privileges:true \
  --shm-size 1g --stop-timeout 60 -v openbot-data:/data \
  ghcr.io/openbot-hub/openbot:latest
docker exec -it openbot openbot login
```

See [Docker](docs/docker.md) for Compose, the data volume, upgrades and the security limits. For Amazon ECS,
see [AWS ECS](docs/aws-ecs.md). For an Umbrel home server, see [Umbrel](docs/umbrel.md).

### Nix

The flake installs the desktop app from the latest release on x64 or arm64 Linux and on Apple silicon:

```bash
nix run github:openbot-hub/openbot
nix profile install github:openbot-hub/openbot
```

`overlays.default` adds `pkgs.openbot`. OpenBot is not free software, so your nixpkgs must allow it,
for example with `nixpkgs.config.allowUnfreePredicate = pkg: lib.getName pkg == "openbot";`.
Nix installs OpenBot updates. OpenBot does not update itself from the Nix store. On Linux, the Nix
package does not include the remote desktop runtime, because nixpkgs does not have a library that it
needs.

> [!IMPORTANT]
> Windows releases are signed by `SYNTHETIFY LABS SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ`. Older
> releases are not code-signed. SmartScreen can still warn about a new release. Check the release
> checksum or GitHub build attestation before you run the installer.

### Agent setup

OpenBot can download a supported provider runtime when you select `Download` in onboarding,
Settings, agent setup, or the model picker. OpenBot prefers its managed CLI. Explicit `OPENBOT_*_PATH` overrides take precedence; a compatible
system CLI is used when no managed copy is available. OpenBot checks for a newer provider CLI
release at startup and every hour, and `Check for updates` in a provider's actions menu checks at
once. Updates install the latest upstream release without changing the user’s system CLI; the
version in `native-runtime.lock.json` is only the first-install fallback.

You can also install a CLI yourself.

Codex CLI on macOS:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

Claude CLI on macOS:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Install Grok CLI following the [Grok Build documentation](https://docs.x.ai/build/overview), then
authenticate with `grok login` or set `XAI_API_KEY` in the environment used to launch OpenBot.

OpenBot downloads and pins the OpenCode CLI, like Codex, Claude, and Grok. OpenCode's free models
need no account and no sign-in: select OpenCode, click Connect, and OpenBot reads the models that
the CLI advertises. To use the paid OpenCode Go models, click Sign in on the OpenCode row and
paste a Go key from [opencode.ai/auth](https://opencode.ai/auth). OpenBot encrypts the key on this
computer and gives it only to the local CLI. OpenBot supports OpenCode Go only: the Zen models a
Go key does not buy stay out of the picker. Models with the Free label in the model picker need no
sign-in. Other models need a sign-in with their provider: a Go key for the `opencode-go/` models, or
`opencode auth login` in a terminal for OpenCode Zen and third-party providers. Without it, the turn
fails with an error that names the provider. If you installed OpenCode yourself, OpenBot
keeps that install and offers no download. Set `OPENBOT_OPENCODE_PATH` to select an executable
outside your shell's search path. Remote OpenCode agents require Team API v4; older clients do not
show these agents.

Gemini uses a Google AI Pro or Ultra plan. OpenBot downloads Google's Antigravity CLI on this
computer when you select Download on the Gemini row, because Google's license does not let OpenBot
include it. Sign in opens Google's sign-in page in your browser. OpenBot never uses an
`antigravity` command on your search path, because the Antigravity editor installs a command with
that name. Set `OPENBOT_ANTIGRAVITY_PATH` to select an Antigravity CLI 1.5.3 or later executable
yourself. OpenBot reads its version with `--version`. When that path is set, OpenBot uses only
it. Connect remains available in the host's local Server settings > Providers screen. Remote
settings cannot perform Google sign-in; use a browser on the host. See
[Gemini setup and download recovery](docs/architecture/providers.md#gemini) for the required
layout, the reported IPv6 download failure, and checks that do not change host networking.

Cursor uses a Cursor plan or a Cursor API key. OpenBot downloads and pins the Cursor CLI
(`cursor-agent`) when you select Download on the Cursor row in More providers, and starts it with
`cursor-agent acp`. Sign in opens Cursor's sign-in page in your browser. You can also set
`CURSOR_API_KEY` in the environment used to launch OpenBot. If you installed `cursor-agent`
yourself, OpenBot uses it until a download exists. OpenBot never uses the `cursor` command, which
starts the Cursor editor. Set `OPENBOT_CURSOR_PATH` to select an executable yourself. Cursor
agents stay on this computer: team members do not see them.

Cline uses a Cline account, which has free models with limits for each model. The provider of a
free model can use your prompts to train models. With a ClinePass subscription, select a model with
"(ClinePass)" in its name: it runs on the subscription, and other paid models use Cline Credits. OpenBot downloads and pins the Cline CLI (`cline`) when you
select Download on the Cline row in More providers, and starts it with `cline --acp`. Sign in opens
Cline's sign-in page in your browser. You can also set `CLINE_API_KEY` in the environment used to
launch OpenBot. If you installed `cline` 3.0.68 or newer yourself, OpenBot uses it until a download
exists. Set `OPENBOT_CLINE_PATH` to select an executable yourself. Cline agents stay on this
computer: team members do not see them.

Kimi uses a Kimi Code account. Select Download on the Kimi row in More providers to install Kimi
Code 2.x. OpenBot runs `kimi acp`. Sign in runs `kimi login` for the region you select.
If Kimi is on, OpenBot automatically upgrades its copy of Kimi CLI 1.x to Kimi Code 2.x.
It waits for active requests to finish before it switches. OpenBot can also use a copy of
`kimi` 1.52.0 or newer that you installed. You manage updates to that copy. Set
`OPENBOT_KIMI_PATH` to select an executable yourself.
When you next use an old chat, OpenBot asks Kimi Code to import the sessions. The original files
stay in the Kimi CLI folder. You may need to sign in again. With Kimi CLI 1.x, a Full access
agent's model change also sets the default for new terminal sessions in `~/.kimi/config.toml`.
Kimi agents run on this computer. Team members see them when their app supports Kimi.

Devin uses a Devin account. OpenBot downloads and pins the Devin CLI (`devin`) when you select
Download on the Devin row in More providers, and starts it with `devin acp`. Sign in opens Devin's
sign-in page in your browser. If you installed `devin` yourself, OpenBot uses it until a download
exists. Set `OPENBOT_DEVIN_PATH` to select an executable yourself. Devin agents run on this computer.
Team members see them when their app supports Devin.

GitHub Copilot uses a GitHub account with a Copilot plan. OpenBot downloads and pins the GitHub
Copilot CLI (`copilot`) when you select Download on the GitHub Copilot row in More providers, and
starts it with `copilot --acp`. Sign in opens GitHub's sign-in page in your browser. The CLI keeps
the sign-in in the system keychain. If `COPILOT_GITHUB_TOKEN`, `GH_TOKEN` or `GITHUB_TOKEN` is set
for OpenBot, the CLI uses that token instead, and Disconnect cannot remove it. If you installed
`copilot` yourself, OpenBot uses it until a download exists. Set `OPENBOT_COPILOT_PATH` to select
an executable yourself. Copilot agents run on this computer. Team members see them when their app
supports GitHub Copilot.

Mistral uses a Mistral account or a Mistral API key. OpenBot downloads and pins Mistral Vibe's ACP
server (`vibe-acp`) when you select Download on the Mistral row in More providers. Sign in opens
Mistral's sign-in page in your browser. Vibe saves the sign-in in the system keychain, or in a file in
`~/.vibe` when there is no keychain. On macOS, OpenBot tells Vibe to use the file
`~/.vibe/oidc_tokens.json`. If `MISTRAL_API_KEY` is set for OpenBot, Vibe uses that key,
and Disconnect cannot remove it. OpenBot turns off Vibe's telemetry, and turns on Vibe's model
catalogue, so the model picker shows the models of your Mistral account, not only Mistral Medium 3.5. If you installed `vibe-acp`
yourself, OpenBot uses it until a download exists. Set `OPENBOT_MISTRAL_PATH` to select an executable
yourself. When a Full access Mistral agent changes its model or thinking level, Vibe saves it as its
default in `~/.vibe/config.toml`. Mistral agents run on this computer. Team members see them when
their app supports Mistral.

Hermes uses the Hermes Agent (`hermes`) that you install yourself, with your own `~/.hermes` (or
`$HERMES_HOME`): its memories, skills, sign-ins and `SOUL.md` apply to OpenBot agents too. OpenBot
does not update Hermes. When it is missing on macOS, Linux or a server, Download on the Hermes row runs
the official Hermes installer; on Windows, the row opens the installation guide. OpenBot
starts it with `hermes acp`. Sign in runs `hermes auth add nous` for a Nous Portal plan, or run
`hermes setup` in a terminal for other providers. The model menu lists the models of each provider
that Hermes is signed in to. Hermes reads `AGENTS.md` only in a workspace with no `.hermes.md`, and
`.agents/skills` only in a git project that `skills.trusted_project_dirs` in `config.yaml` names.
Team members see the host's Hermes agents when their app uses Team API protocol 8 or newer.

On Windows, install the native CLI and make sure `codex`, `claude`, or `grok` is available in PowerShell.
Claude Code also requires Git for Windows. Then authenticate the installed CLI and restart OpenBot.

Bun and Node.js are not required when using an installed release. Optional Computer Use works on
macOS, Windows and Linux, and the release carries the driver, so there is nothing to install. Only
macOS asks for a permission for it: Screen Recording and Accessibility.

OpenBot uses the existing local CLI login. It does not copy provider credentials. Grok's
`XAI_API_KEY` and per-session MCP bearer tokens are never persisted or logged. Each provider's terms
apply to your sign-in. See [provider terms](docs/provider-terms.md) for Claude subscriptions.

For setup problems, data reset, and uninstall instructions, see
[Troubleshooting](docs/TROUBLESHOOTING.md). OpenBot's data and network behavior is documented in
[Privacy](PRIVACY.md).

## Obsidian plugin

Install [OpenBot for Obsidian](https://community.obsidian.md/plugins/openbot) from **Settings → Community plugins**.
Run **OpenBot: Open chat** in the Obsidian command palette. Sign in with an email code.
Choose a server and an agent. Type a message. Use **Attach note** or **Attach selection** to
add text from the open Markdown note. Review the attachment before you select **Send**.

You need an OpenBot account and access to a server. You can run the server on your computer
or a VPS. Hosting and model providers can charge for use. You do not need Obsidian Sync or
a vault API plugin.

The plugin uses the account service for sign-in and server access. Signal sets up WebRTC
or an encrypted relay connection to the server. Your agent and its provider receive the message
and any text you attach. The plugin sends no analytics. See the [privacy notice](PRIVACY.md#obsidian-plugin)
for server data use and the [plugin guide](apps/obsidian-plugin/README.md) for installation,
self-hosting and testing. The [PolyForm Noncommercial License 1.0.0](LICENSE) applies.

## Development

[![CI](https://github.com/openbot-hub/openbot/actions/workflows/ci.yml/badge.svg)](https://github.com/openbot-hub/openbot/actions/workflows/ci.yml)

Development requires stable [Bun](https://bun.sh/) 1.4.2, Node.js 24 (the version in `.nvmrc`, matching
the Node that Electron bundles - run `nvm use`), and at least one supported agent CLI.

Install the exact Bun version on macOS or Linux:

```bash
curl -fsSL https://bun.com/install | bash -s "bun-v1.4.2"
```

Install it on Windows in PowerShell:

```powershell
iex "& {$(irm https://bun.com/install.ps1)} -Version 1.4.2"
```

```bash
git clone https://github.com/openbot-hub/openbot.git
cd openbot
bun install --frozen-lockfile
bun run codex:doctor
bun run dev
```

`codex:doctor` checks the CLI version, App Server handshake, and ChatGPT login without starting a
model turn. `bun run cua-driver:doctor` reports the Computer Use driver separately.

In a new git worktree, run `bun run dev:bootstrap`. It copies the files that `.worktreeinclude`
lists from the main checkout when they are missing, installs dependencies, migrates the local API,
and seeds the isolated profile. Set it as the worktree setup command of your agent harness.

On macOS, a worktree's `node_modules` uses almost no new disk space. Bun clones packages from its
cache, and the root `postinstall` clones Electron from `~/Library/Caches/OpenBot/electron-dist`.
`du` still shows the full size of each clone.
The first install of an Electron version extracts it once and saves it there. Delete the directory
to clear the cache; an entry that nobody used for 30 days is removed by the next save.

To reset only the local development state, quit the dev app and test client, then run
`bun run dev:reset`.
The command deletes the app and test-client development profiles plus the legacy host profile,
including `openbot.db` and its WAL files. It prints each profile before it deletes it, and it
deletes nothing while a dev app has one of them open. It does not change the production profile,
the worktree profiles that `bun run dev` opens (`OpenBot Dev wt-<hash>`), agent workspaces,
`~/.codex`, or `~/.claude`.

`bun run dev` seeds a development profile it creates, so a first start already shows this data.
`bun run dev:seed` replaces the shared `OpenBot Dev` profile. To use it, quit the dev app, then run:

```bash
bun run dev:seed
bun run dev --shared
```

The seeded agents run on `opencode-go/muse-spark-1.3-contributor` at medium effort while this
computer's OpenCode CLI lists it, and on `gpt-6.3-astra` at low effort otherwise. A dev build starts a
new agent on the same pair, so a seeded agent and one you create agree; a packaged build always uses
`gpt-6.3-astra`.

The seed adds agents, rich conversations, managed files and references, reactions, completed
agent exchanges, two channels with a delegated task run, channel memories and routines, and local
team chat data. It dates every record backwards from the run, so the transcripts read Today and
Yesterday. It does not add live queue items, open routine runs, or queued channel tasks, so it
starts no model turn.
Use `bun run dev:seed --dry-run` to inspect the target and fixture counts without changing files.
`dev:seed`, `dev:reset`, `dev:verify`, `dev:bench`, `dev:wait`, `dev:automation`, and `storybook:shot`
print their usage for `--help` and change nothing. They stop with exit code 2 on an option that they do not know.

### Marketplace launch catalog

Seed the approved OpenBot team catalog locally with `bun run marketplace:seed:local`, then start or reuse `bun run dev`. Search **OpenBot** in Marketplace to review its Skills and Agents. This seed adds catalog records without resetting app data.

`bun run marketplace:build` creates the launch bundles. `bun run marketplace:publish:production` is a dry run; production writes require explicit flags and admin credentials. See the [catalog and publication guide](marketplace/production-catalog/README.md).

Skill authors can add optional `example-prompt` text to the YAML frontmatter in `SKILL.md`:

```yaml
example-prompt: Turn the latest commits into release notes.
```

The skill preview shows this text. **Try skill** appends it and a skill reference to the selected agent's draft. It does not send the message. The field accepts up to 1,000 characters after trimming. Missing or invalid values use a default example. No new package format or database migration is required.

## Local skills

Ask an agent to create a skill from a reusable workflow. It prepares a folder with `SKILL.md` and calls `create_skill`. The skill is saved in a shared local library and enabled for that agent. Other agents can add it through **Settings → Skills → Local skills**.

Agents can use `list_local_skills`, `read_local_skill`, `revise_skill`, and `install_local_skill`. Revisions require the version read by the agent and retain previous versions. A revision also installs for the agent that revises the skill, when that agent has it. It does not update the installed copies of other agents: use the Update chip or install an exact revision. Modified installed files are protected. To publish a local skill, submit its folder separately through the marketplace.

Optional scripts, references, and assets follow the Codex skill folder structure. A PNG at `assets/icon.png` supplies the local preview logo. The built-in `openbot-skill-creator` guide explains the format and validation limits. Registration does not run scripts.

## Import agents from Grok Bot

Open **Server settings → Import** on this computer, or on a joined server in the desktop app or the browser client. Every member of a server can import, not only an owner or admin. Add the [OpenBot export agent](https://x.ai/bot/pOUBH2kQK8CKvM7nW8stG) to Grok Bot and say "Export my agents for OpenBot". It saves one `.zip` file to Downloads. Choose that file in OpenBot, select the agents, and import them.

The import adds each agent's name, instructions, avatar, skills, routines, and memories. Workspace files are copied to `imported/` in the agent's workspace if you included them. Chat history is not copied: the export agent keeps the important facts as memories. For this computer, the file is read here and is not uploaded, and it has no size limit: OpenBot reads it from disk one file at a time and skips an agent whose files do not fit in the free disk space. For a joined server, the file goes to the computer that runs that server through the encrypted host connection, in parts, so it has no size limit either; the server must have free disk space for it. A server on an older version of OpenBot takes a file of at most 100 MB. A member's import uses a skill that the server already has instead of changing it. The export skill and its format are in [`resources/agent-import/grok-bot/SKILL.md`](resources/agent-import/grok-bot/SKILL.md).

## Commands

The browser client is served at `/app` by the public web app. For local development, run
`bun run dev:api` and open `/app` on the API URL printed by the supervisor. Use
`bun run dev` when a desktop host is also needed.
Use `bun run storybook` and **Web → Workspace → Connected** for shared UI test data.
See [web client delivery](docs/web-client.md) for the release gate and focused checks.
When a dev command or the dev app does not behave as expected, read
[Development environment](docs/development-environment.md).

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the local Auth API, Signal service, and Electron client with renderer HMR on its app profile. Ports are allocated through the dev registry, so a sibling worktree never takes one this stack won. It refuses a second stack in the same worktree unless you pass `--force`. Each worktree opens a profile of its own, keyed to its path; `--shared` opens the shared `OpenBot Dev` profile instead. The main window opens behind the active app and does not take the keyboard focus, also after each `src/main` rebuild, so a stack that an agent starts does not interrupt your work in another app. In this mode the main window is not throttled when other windows cover it, so automation stays fast; `--foreground` opens it in front with focus, as before. `--isolated` is still accepted and changes nothing. A profile that you used before stays on disk unchanged. `--hosting=test` signs the app in to the `test` account Worker, on a profile that all worktrees share, so that a hosted server is a real VM; see [docs/hosted-servers.md](docs/hosted-servers.md#real-servers-from-a-development-build). A profile that does not exist yet is seeded with the showcase data of `bun run dev:seed` before the client starts, so a first start never opens an empty app; an existing profile is left as it is. An isolated profile still shares the computer's provider CLI store, so it does not download the pinned CLIs again, and a provider CLI Delete in the dev app also removes it from the installed app. Before it starts, it runs `bun install --frozen-lockfile` and `bun run api:migrate:local` only when `bun.lock`, a workspace `package.json`, a patch, or a migration changed since their last successful run. The stamps are in `node_modules` and `apps/auth-api/.wrangler/state/v3/d1`, and each `bun install` writes the install stamp too; delete one to run its step again. The stack stops after 1 hour without use, which `OPENBOT_DEV_IDLE_MINUTES` changes and `0` turns off; see [what counts as use](docs/development-environment.md). |
| `bun run preview` | Preview the built Electron client with the green preview icon. It runs the real app on the shared `OpenBot Dev` profile and applies the migrations of this checkout to its database, and `main` then cannot open that database. Do not run it from a branch that adds a migration; use Storybook or `bun run dev` to see that UI. |
| `bun run mobile:go` | Start the mobile app in Expo Go and clear the Metro cache. When the branch name ends in `-<number>`, such as `mobile-triage-12555`, Expo Go shows the server as `Issue #12555`; on other branches it shows the branch name. Expo Go shows only one server for each name, so each worktree gets its own name and the servers of all worktrees show. Set `OPENBOT_EXPO_SESSION_NAME` to use a different name. |
| `bun mobile:ios` | Build and launch the iOS simulator app without RocketSim. |
| `bun run dev:remote <ssh host> [issue number \| branch \| worktree path]` | Run the desktop dev app on this computer with the code of a worktree on another computer, for example a Mac on the same Tailscale network. With no worktree argument, it lists the open T3 Code threads of that host that have a worktree, as `WORKTREE_NAME | THREAD_TITLE` (read-only from `~/.t3/userdata/statev2.sqlite` on the host; the worktrees by branch when it cannot read them), and you choose one with ↑/↓ and Enter. Otherwise it finds the worktree on that host whose branch ends with `-<issue number>`, or that has the given branch (`--root=<folder>`, default `~/.t3/worktrees/openbot`). It fetches the commit over SSH into a local mirror worktree in the OpenBot cache folder (`~/Library/Caches/OpenBot/dev-remote/<host>/<name>` on macOS, `$XDG_CACHE_HOME/openbot/dev-remote` or `~/.cache/openbot/dev-remote` on Linux; also in `git worktree list`), copies the uncommitted files with `rsync` (without the files that git ignores on either computer), installs the dependencies and applies the migrations, and starts `bun run dev app --foreground` there. A file watcher on the host syncs each later change, so HMR shows the edits of the agent on the host. Do not edit the mirror: the next sync replaces it. Each mirror has its own dev profile. Ctrl+C stops the app and the sync. `--dry-run` shows the worktree and the mirror only. Mirrors stay after a stop, so the next start is fast. `bun run dev:remote <ssh host> --prune` removes each mirror of that host whose worktree no longer exists there: the mirror worktree, its `refs/dev-remote/<host>/<name>` ref and its dev profile. It checks the exact remote path that each mirror recorded, skips a mirror with no record or whose dev app runs, and removes nothing when it cannot reach the host; with `--dry-run` it only lists them. |
| `bun run dev:mobile` | Start or reuse this worktree's `bun run dev` stack, build and launch the iOS simulator app, and pair them without a QR scan. The desktop issues a Mobile Connect ticket over CDP, and `simctl openurl` opens the link in the development build, which accepts only loopback or private-network account services. Other arguments go to `bun mobile:ios`. `--pair-only` pairs an app that already runs; `--simulator=<udid>` chooses which of several booted simulators to pair; the build installs on the simulator that Expo chooses, so also pass `--device=<udid>` or boot only one simulator. `--tunnel` starts the dev stack with `--tunnel`. `--release` builds the Release configuration without Metro and pairs after the install; with `--release` or `--tunnel`, tap Connect in the simulator app to pair it. It stops when the Metro port is already in use, because another worktree's Metro would serve the same app id; pass `--port=<n>` then. |
| `bun run mobile:ios:build:local` | Build a production iOS `.ipa` locally for upload with Transporter. See [TestFlight setup](apps/mobile/README.md#local-testflight-build). |
| `bun run mobile:ios:release:testflight` | Start the GitHub Actions iOS build from `main` and upload to TestFlight. Requires authenticated GitHub CLI. See [iOS release setup](apps/mobile/README.md#github-actions-testflight-release). |
| `bun mobile:ios:rocketsim` | Start RocketSim and build and launch the iOS simulator app with RocketSim Connect. See [mobile setup](apps/mobile/README.md#development). |
| `bun run mobile:go:tunnel` | Start the mobile app in Expo Go through a Metro tunnel and clear the cache. The OpenBot API and Signal still need their own reachable addresses. |
| `bun run dev:api` | Start the TanStack Start API and its local D1 database on `127.0.0.1:3100`. |
| `bun run --cwd apps/obsidian-plugin build` | Package the Obsidian sidebar in `apps/obsidian-plugin/dist/openbot.zip`. |
| `bun run test:obsidian -- --obsidian=<executable> --auth-api=<local-url> --server=<name> --agent=<name> --allow-mutations` | Test the plugin in a new vault. Send a sample selection to a development agent. |
| `bun run --cwd apps/browser-extension build` | Build the Chrome extension into `apps/browser-extension/dist`; load that folder in `chrome://extensions` with **Load unpacked**. With `-- --mode development` and `VITE_OPENBOT_API_URL=<local Auth API>`, it uses the local stack. `bun scripts/browser-extension-e2e.ts` drives it against `bun run dev`. |
| `bun run dev:apns-key -- <AuthKey_ID.p8> [KEY_ID]` | Save an Apple Push Notification service key in ignored development state, so the local Auth API sends iPhone Live Activity updates. The local server forwards them to Apple over HTTP/2. Restart `bun run dev` after it. |
| `bun run api:start` | Build and preview the Cloudflare Worker locally. |
| `bun run --cwd apps/auth-api build:account` | Build the account Worker for production. |
| `bun run --cwd apps/auth-api build:landing` | Build the public site and generate the article pages. |
| `bun run --cwd apps/auth-api build:web` | Build the static browser app for `/app`. |
| `bun run api:images` | Draw the article artwork into `apps/auth-api/content-art/` after you add an article or change a title. Commit the result; the site build fails until it matches. Needs Electron and a GPU, so run it on your own machine. |
| `bun run api:migrate:local` | Apply the D1 migrations to each local development database: `openbot-auth`, `openbot-billing`, `openbot-apps`, `openbot-hosts` and `openbot-signin`. |
| `bun run api:migrate:remote` | Apply D1 migrations to the configured remote database. |
| `bun run api:deploy` | Build and deploy the account API to Cloudflare Workers. It sets the Stripe, boat, claim and OpenPanel secret sets that are in the production environment. A set that is not there keeps the value that the Worker has. |
| `bun run api:stripe:bootstrap` | Create or update the Stripe plan catalog and the Customer Portal settings from `STRIPE_SECRET_KEY` in the encrypted `apps/auth-api/.env.dev` (shell values replace it). It refuses a live key unless you add `--live`. For local webhooks, run `stripe listen --forward-to localhost:<API port>/v1/stripe/webhook` and set the signing sec
