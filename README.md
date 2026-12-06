<div align="center">

# DEW MD X

**The new generation of the DEW MD WhatsApp bot — faster, smarter and easier to deploy.**

<p>
  <a href="https://github.com/dewcoders/DEW-MD-XPRO/stargazers"><img src="https://img.shields.io/github/stars/dewcoders/DEW-MD-XPRO?style=for-the-badge&logo=github&color=B700FB&label=Stars" alt="Stars"></a>
  <a href="https://github.com/dewcoders/DEW-MD-XPRO/network/members"><img src="https://img.shields.io/github/forks/dewcoders/DEW-MD-XPRO?style=for-the-badge&logo=github&color=25D366&label=Forks" alt="Forks"></a>
  <a href="https://github.com/dewcoders/DEW-MD-XPRO/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0-blue?style=for-the-badge" alt="License"></a>
  <img src="https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/WhatsApp-Baileys-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp">
</p>

<p>
  <a href="https://dewcoders.pages.dev/"><img src="https://img.shields.io/badge/%F0%9F%94%A7%20Pair%20Now-dewcoders.pages.dev-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Pair Now"></a>
  <a href="https://whatsapp.com/channel/0029Vb10Jv560eBfnX6Jaa3Y"><img src="https://img.shields.io/badge/Join-WhatsApp%20Channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp Channel"></a>
  <a href="https://github.com/dewcoders/DEW-MD-XPRO/fork"><img src="https://img.shields.io/badge/Fork-DEW%20MD%20X-181717?style=for-the-badge&logo=github" alt="Fork"></a>
</p>

<sub>Built with ❤️ by <b>Hansa Dewmina</b> · Powered by <a href="https://github.com/WhiskeySockets/Baileys">Baileys</a></sub>

</div>

---

## 📖 Table of Contents

- [🆕 What's New in DEW MD X](#-whats-new-in-dew-md-x)
- [✨ Features](#-features)
- [📦 Requirements](#-requirements)
- [🚀 Quick Start](#-quick-start)
- [🧭 Step-by-Step Setup](#-step-by-step-setup)
- [⚙️ Configuration](#-configuration)
- [🔑 Session ID & MongoDB](#-session-id--mongodb)
- [☁️ Deployment](#-deployment)
- [📜 Commands Overview](#-commands-overview)
- [🧰 Troubleshooting](#-troubleshooting)
- [⚠️ Disclaimer](#-disclaimer)
- [🙌 Credits](#-credits)

---

## 🆕 What's New in DEW MD X

DEW MD **V1** has evolved into **DEW MD X** — a complete refresh of the bot with a cleaner codebase, smarter session handling and new automation tools. If you are upgrading from V1, your existing `SESSION_ID`, auth files and settings carry over.

| Highlight | Description |
|---|---|
| ⚡ **Rebranded as DEW MD X** | New identity, new banner and a fresh, modern experience. |
| 🗃️ **MongoDB session storage** | Sessions are saved to MongoDB and restored automatically on restart. |
| 🔐 **Auto session backup** | Auth files are backed up on shutdown and every change, so you never lose your login. |
| 🧠 **Smarter connection** | Improved reconnect logic, session health checks and corrupt-session recovery. |
| 🛡️ **Stronger protection** | Anti-delete, anti-view-once, anti-call, anti-link, anti-bad-word and anti-bot systems. |
| 📥 **More downloads** | YouTube, Facebook, Instagram, TikTok, Twitter/X, APK, MediaFire, Google Drive and more. |
| 📰 **Sri Lankan news** | Hiru, Sirasa, ITN, Derana, Lankadeepa, Siyatha, LNW and more. |
| 🎛️ **Live settings** | Change bot settings from the database without restarting. |
| 🔄 **One-command update** | Run `.update` inside WhatsApp to check for and apply the latest version. |

> 💡 **Upgrading from V1?** Keep your same `SESSION_ID`, update your files, then run `npm install` and restart. Your chats, auth files and settings are preserved.

---

## ✨ Features

DEW MD X ships with **110+ commands** organised into clean categories.

- 🤖 **AI Chat** — AI image generation and smart conversations.
- 📥 **Downloaders** — YouTube (`song`, `video`), Facebook, Instagram, TikTok, Twitter/X, APK, MediaFire, Google Drive, image/video tools.
- 🔍 **Search** — Google, YouTube search, IP lookup, GitHub repository search.
- 👥 **Group Management** — add, kick, promote, demote, mute, lock, tag-all, hidden tag, polls, welcome/goodbye, group info and more.
- 🛠️ **Tools** — QR codes, screenshot, text-to-speech, translate, image-to-PDF, URL upload and pairing.
- 🎨 **Converters** — fancy fonts, logos, image conversion and URL tools.
- 📰 **News** — live Sri Lankan and international news channels.
- 🎬 **Movies** — movie and film lookups.
- 😄 **Fun** — jokes, facts, truth/dare, ships, poems and more.
- ⚙️ **Owner Tools** — broadcast, block/unblock, set bio, set profile picture, restart, shutdown and view-once.
- 📚 **Education** — past papers and study resources.
- 🧩 **Other Utilities** — diary, weather, password generator, GitHub stalk and definitions.

---

## 📦 Requirements

Before you begin, make sure you have:

| Requirement | Details |
|---|---|
| **Node.js** | `20.x` or newer (Docker image uses Node 22) |
| **npm** | Comes with Node.js |
| **FFmpeg** | Required for stickers, audio and video processing |
| **WhatsApp** | An active WhatsApp account for the bot |
| **MongoDB** | *Recommended* — free MongoDB Atlas cluster works great |
| **Git** | To clone and update the repository |

> 🐳 **Using Docker?** FFmpeg and ImageMagick are already installed in the image — you can skip the manual setup below.

---

## 🚀 Quick Start

Get DEW MD X online in four steps:

```bash
# 1. Clone the repository
git clone https://github.com/dewcoders/DEW-MD-XPRO.git
cd DEW-MD-X

# 2. Install dependencies
npm install

# 3. Create your config file and add your SESSION_ID (see Step 3 below)
touch config.env        # Windows PowerShell: New-Item config.env

# 4. Start the bot
npm start
```

> Don't have a `SESSION_ID` yet? Get one in seconds at **https://dewcoders.pages.dev/** — see [Step-by-Step Setup](#-step-by-step-setup) below.

---

## 🧭 Step-by-Step Setup

### Step 1 — Fork or Download the Bot

- **Fork** the repository to your own GitHub account:
  <br>
  <a href="https://github.com/dewcoders/DEW-MD-XPRO/fork"><img src="https://img.shields.io/badge/FORK%20DEW%20MD%20X-Click%20Here-181717?style=for-the-badge&logo=github" alt="Fork DEW MD X"></a>
- **Or** download the ZIP and extract it.

### Step 2 — Pair Your WhatsApp Number

You need a **Session ID** to connect your WhatsApp account.

1. Open the pairing site: **https://dewcoders.pages.dev/**
2. Choose **Pair Code** (or **QR Code**) and enter your WhatsApp number in international format, without `+` or spaces (e.g. `94XXXXXXXXX`).
3. Enter the **8-digit pairing code** in WhatsApp → **Linked Devices → Link a Device**.
4. Copy the session ID you receive. It looks like this:

   ```text
   DEW-MD~f94ce38c2ebeab9db396cbe5aa83aaea
   ```

> 📱 **Already running the bot?** You can also pair from WhatsApp with `.pair 94XXXXXXXXX`.

### Step 3 — Create `config.env`

Create a file named `config.env` in the `DEW-MD-X` folder:

```env
# ── Required ─────────────────────────────────────────────
SESSION_ID=DEW-MD~your-session-id-here

# ── Bot identity ─────────────────────────────────────────
BOT_NAME=DEW MD X
OWNER_NAME=Your Name
OWNER_NUMBER=94XXXXXXXXX
PREFIX=.

# ── Mode ─────────────────────────────────────────────────
MODE=public

# ── API (optional) ───────────────────────────────────────
API_BASE=https://api.srihub.store
API_KEY=your-api-key-here

# ── MongoDB session storage (recommended) ────────────────
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/DEW_MD
MONGODB_DB=DEW_MD
SESSION_COLLECTION=sessions

# ── Server ───────────────────────────────────────────────
PORT=5000
```

> ⚠️ **Never commit `config.env`** — it is already excluded by `.gitignore`. Keep your session ID private.

### Step 4 — Install and Start

```bash
npm install
npm start
```

When the bot connects, you'll see:

```text
Server listening on port http://localhost:5000
DEW MD X connected ✅
```

Open WhatsApp, send `.menu` to your bot, and you're live. 🎉

---

## ⚙️ Configuration

All settings are optional — the defaults work out of the box. Override them in `config.env` or directly in `setting.js`.

### Core

| Variable | Default | Description |
|---|---|---|
| `SESSION_ID` | — | WhatsApp session ID (use the `DEW-MD~…` format). |
| `PREFIX` | `.` | Command prefix, e.g. `.menu`. |
| `BOT_NAME` | `DEW MD X` | Bot name shown in menus and messages. |
| `OWNER_NAME` | `Hansa Dewmina` | Owner name shown in the bot. |
| `OWNER_NUMBER` | — | Owner WhatsApp number (international format). |
| `DEV` | — | Developer number for support. |
| `MODE` | `public` | `public`, `private`, `inbox` or `group`. |
| `PUBLIC_MODE` | `true` | Set `false` to restrict the bot to the owner. |
| `ALWAYS_ONLINE` | `true` | Keep the account online 24/7. |
| `READ_MESSAGE` | `true` | Automatically mark incoming messages as read. |
| `READ_CMD_ONLY` | `true` | Only mark commands as read. |

### Automation

| Variable | Default | Description |
|---|---|---|
| `AUTO_STATUS_SEEN` | `true` | Automatically view contacts' status updates. |
| `AUTO_STATUS_REPLY` | `false` | Reply to status updates. |
| `AUTO_STATUS_REACT` | `false` | React to status updates. |
| `AUTO_STATUS_MSG` | `*SEEN YOUR STATUS 🤍*` | Message sent when auto-replying to a status. |
| `AUTO_REPLY` | `true` | Automatic text replies. |
| `AUTO_REACT` | `false` | React to every message. |
| `CUSTOM_REACT` | `false` | Use custom emojis for reactions. |
| `CUSTOM_REACT_EMOJIS` | `💝,💖,💗…` | Emoji list for custom reactions. |
| `AUTO_VOICE` | `true` | Send automatic voice notes. |
| `AUTO_STICKER` | `false` | Automatically convert images to stickers. |
| `AUTO_BIO` | `true` | Automatically set the account bio. |
| `SEND_WELCOME` | `false` | Send a welcome message to new groups. |

### Group Management

| Variable | Default | Description |
|---|---|---|
| `GOODBYE` | `false` | Send a goodbye message when members leave. |
| `ADMIN_EVENTS` | `false` | Announce promotions and demotions. |
| `ANTI_LINK` | `true` | Delete links posted in groups. |
| `DELETE_LINKS` | `false` | Delete links without removing the sender. |

### Protection & Security

| Variable | Default | Description |
|---|---|---|
| `ANTI_BAD` | `true` | Block bad words. |
| `ANTI_CALL` | `true` | Reject incoming calls. |
| `ANTI_VV` | `true` | Protect view-once messages. |
| `ANTI_BOT` | `true` | Detect and block other bots. |
| `ANTI_DELETE` | `true` | Restore deleted messages. |
| `ANTI_DELETE_TYPE` | `same` | `same` resends in the same chat; `other` sends to the owner. |
| `AUTO_BLOCK` | `false` | Automatically block offenders. |

### Advanced

| Variable | Default | Description |
|---|---|---|
| `API_BASE` | `https://api.srihub.store` | API server used by commands. |
| `API_KEY` | — | Your personal API key. |
| `PAIR_SITE` | `https://dewcoders.pages.dev/` | Pairing site used by the `.pair` command. |
| `PORT` | `9090` | Web server port (Docker maps `5000` by default). |
| `NO_HTTP` | `false` | Set `true` to disable the built-in web server. |
| `AUTH_DIR` | `auth_info_baileys` | Custom auth folder (useful with persistent volumes). |

---

## 🔑 Session ID & MongoDB

DEW MD X uses **MongoDB** to persist your WhatsApp session. One bot deployment = one WhatsApp account.

### Session formats

```env
SESSION_ID=DEW-MD~f94ce38c2ebeab9db396cbe5aa83aaea
```

Two formats are supported:

| Format | Description |
|---|---|
| `DEW-MD~<session id>` | Loads the full auth folder from MongoDB **(recommended)**. |
| `DEW-MD~<base64 creds>` | Legacy inline session (still supported). |

### No session yet? Auto-generate one

If `SESSION_ID` is empty but an `auth_info_baileys/` folder exists, the bot uploads it to MongoDB on startup and prints your new ID:

```text
============================================================
🔑 THIS IS YOUR SESSION ID
DEW-MD~9db070301244e6911e745eb1d67bdf54
Add it to config.env as SESSION_ID to reuse it on another server.
============================================================
```

The ID is also saved to `auth_info_baileys/.session-id`, so restarts reuse it automatically.

### How sessions stay in sync

- `creds.update` triggers a debounced save.
- A periodic snapshot captures key and Signal session changes.
- A final save runs on `SIGINT` / `SIGTERM` (normal host restarts).
- On startup, auth files are restored from MongoDB before connecting.

### Environment variables

```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/DEW_MD
MONGODB_DB=DEW_MD
SESSION_COLLECTION=sessions
SESSION_CACHE_DIR=data/sessions
```

> `SESSION_COLLECTION` must match the pair server. A local cache is written to `data/sessions/` so a short database outage does not lose your session.

### Useful extras

| Variable | Description |
|---|---|
| `SESSION_FORCE_RESTORE=true` | Re-download the session from MongoDB even if a local auth folder exists. |
| `AUTH_DIR=/path/to/auth` | Override the auth folder location (useful on hosts with a persistent volume). |
| `MONGODB_URI=off` | Skip MongoDB and use the local JSON fallback store. |

---

## ☁️ Deployment

DEW MD X runs anywhere Node.js runs. Pick your favourite platform:

### Heroku

[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://dashboard.heroku.com/new?template=https%3A%2F%2Fgithub.com%2Fhansadj%2FDEW-MD-X)

Add `SESSION_ID` (and optionally `API_KEY`) in **Settings → Config Vars**.

### Koyeb / Railway / Render

1. Create a new **Web Service** from your forked GitHub repo.
2. Set the **root directory** to `DEW-MD-X`.
3. **Build command:** `npm install`
4. **Run command:** `npm start`
5. Add your environment variables (`SESSION_ID`, `MONGODB_URI`, etc.).

> 💡 Use `NO_HTTP=false` and set `PORT` to the port your platform provides. Many free hosts inject `PORT` automatically.

### Docker

```bash
# Build the image
docker build -t dew-md-x .

# Run with your config file
docker run -d \
  --name dew-md-x \
  -p 5000:5000 \
  --env-file config.env \
  --restart unless-stopped \
  dew-md-x
```

The image includes Node 22, FFmpeg, ImageMagick and WebP support — nothing else to install.

### VPS (Ubuntu) with PM2

```bash
sudo apt update
sudo apt install -y git ffmpeg imagemagick webp nodejs npm

git clone https://github.com/dewcoders/DEW-MD-XPRO.git
cd DEW-MD-X
npm install
npm install -g pm2

# Add your config.env, then:
pm2 start index.js --name "dew-md-x"
pm2 save
pm2 startup
```

Useful PM2 commands:

```bash
pm2 logs dew-md-x      # view logs
pm2 restart dew-md-x   # restart
pm2 stop dew-md-x      # stop
```

### Replit

[<img src="https://img.shields.io/badge/Deploy%20to-Replit-F26207?style=for-the-badge&logo=replit&logoColor=white" width="180" />](https://replit.com/github/dewcoders/DEW-MD-XPRO)

### Glitch

[<img src="https://img.shields.io/badge/Deploy%20to-Glitch-3333FF?style=for-the-badge&logo=glitch&logoColor=white" width="180" />](https://glitch.com/edit/#!/import/github/dewcoders/DEW-MD-XPRO)

### GitHub Actions (Optional CI)

Create `.github/workflows/nodejs.yml`:

```yaml
name: Node.js CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [20.x]

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
      - run: npm install
      - run: npm start
```

---

## 📜 Commands Overview

Send `.menu` in WhatsApp to see the full list with descriptions.

| Category | Commands | Examples |
|---|---|---|
| **Main** | 11 | `menu`, `alive`, `ping`, `owner`, `about`, `settings`, `system`, `speed` |
| **Owner** | 14 | `broadcast`, `block`, `unblock`, `setbio`, `setpp`, `restart`, `shutdown` |
| **Group** | 31 | `kick`, `add`, `promote`, `demote`, `mute`, `tagall`, `hidetag`, `poll`, `grouplink` |
| **Download** | 11 | `song`, `video`, `fb`, `ig`, `tt`, `twitter`, `apk`, `gdrive`, `mediafire` |
| **Search** | 4 | `google`, `ytsearch`, `ip`, `srepo` |
| **AI** | 1 | `fluxai` |
| **Tools** | 6 | `pair`, `qrcode`, `ss`, `topdf`, `tts`, `trt` |
| **Convert** | 4 | `fancy`, `logo2`, `logo3`, `tourl` |
| **News** | 12 | `news`, `hirucheck`, `sirasa`, `itn`, `derana`, `lankadeepa`, `technews` |
| **Fun** | 10 | `joke`, `fact`, `truth`, `dare`, `ship`, `dog`, `animegirl` |
| **Movies** | 4 | `movie`, `film`, `dinka`, `pupilvideo` |
| **Education** | 1 | `pp` |
| **Other** | 8 | `diary`, `weather`, `gpass`, `githubstalk`, `define` |

> Commands marked owner-only require the sender to be the bot owner.

---

## 🧰 Troubleshooting

| Problem | Solution |
|---|---|
| **Bot not connecting** | Check that `SESSION_ID` is correct and that your MongoDB IP allow-list includes your server. |
| **Session logged out** | Re-pair using the pair site and update `SESSION_ID`. |
| **`ffmpeg not found`** | Install FFmpeg (`sudo apt install ffmpeg`) or use the Docker image. |
| **Commands not responding** | Confirm `MODE=public`, the correct `PREFIX`, and that you send commands in the right chat. |
| **Sticker/audio errors** | Ensure FFmpeg and ImageMagick are installed and on your `PATH`. |
| **MongoDB connection timeout** | Whitelist your host IP, verify the connection string and set `DB_CONNECT_TIMEOUT_MS=8000`. |
| **Port already in use** | Change `PORT` in `config.env` or set `NO_HTTP=true` to disable the web server. |
| **Bot goes offline randomly** | Keep `ALWAYS_ONLINE=true` and use a host with stable uptime (VPS or PM2). |

### Useful commands

```bash
npm start                          # start with PM2
npm run dev                        # start with nodemon (development)
pm2 logs DEW-MD                    # view live logs
pm2 restart DEW-MD                 # restart the bot
```

---

## ⚠️ Disclaimer

> DEW MD X is an independent project built on top of the unofficial **Baileys** WhatsApp Web API.
>
> - It is **not affiliated with, endorsed by, or sponsored by WhatsApp or Meta**.
> - Use it responsibly and in line with WhatsApp's Terms of Service.
> - Do **not** use this bot to spam, harass, or cause harm to others.
> - The developer is **not responsible** for any account bans or issues caused by misuse.
> - Running automation on a personal number carries risk — use a dedicated number where possible.

**By using DEW MD X, you accept full responsibility for how you use it.**

---

## 🙌 Credits

- **Developer:** Hansa Dewmina ([@KING-HANSA](https://github.com/KING-HANSA))
- **Library:** [@whiskeysockets/baileys](https://github.com/WhiskeySockets/Baileys)
- **Community:** Everyone who tested, reported bugs and contributed ideas ❤️

<div align="center">

### ⭐ If DEW MD X helped you, please give the repo a star!

<a href="https://github.com/dewcoders/DEW-MD-XPRO/stargazers">
  <img src="https://img.shields.io/github/stars/dewcoders/DEW-MD-XPRO?style=for-the-badge&logo=github&color=B700FB&label=Star%20DEW%20MD%20X" alt="Star DEW MD X">
</a>

<sub>© 2026 DEW MD X · Licensed under the Apache License 2.0</sub>

</div>
