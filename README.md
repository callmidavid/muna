# Muna

A multi-device WhatsApp bot built on [Baileys](https://github.com/WhiskeySockets/Baileys).
The original `core/` bundle was obfuscated; it has been deobfuscated so the
startup, session, database, handler, and helper code can be read and modified.

Set `SESSION_ID` to the ID from the pairing page and `KORD_DASH_URL` to
`https://muna-pair.onrender.com` when deploying the bot.
Set `BOT_NAME=Muna` in the Render environment; existing environment variables
override the defaults in `config.js`.
Set `GITHUB_TOKEN` if you use the self-updater, and `PGSGROVE_API_KEY` if you
use the PGSGrove AI provider.

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
<<<<<<< HEAD

## What is in this repository

```text
index.js          process entry point (health server + socket bootstrap)
config.js         environment configuration
cmds/             command modules (plaintext)
core/             deobfuscated runtime: socket, message handling, db, tools
core/compat.js    small helpers expected by the command modules
```

The pairing website lives in a sibling project, `../muna-pairing` (created next
to this folder). The commands are loaded from `cmds/`; the runtime in `core/`
exposes them through `require("./core")`.

## 1. Pair a WhatsApp number

You can use the bundled pairing site, which runs locally and produces the exact
session format this bot expects.

```bash
cd ../muna-pairing
npm install
npm start
```

Open <http://localhost:3000>, enter the phone number with country code, and
approve the pairing code in WhatsApp under **Linked devices → Link a device →
Link with phone number**.

When the device is linked, the site shows a session ID such as:

```text
kord_ai-0123456789abcdef01234567
```

See `../muna-pairing/README.md` for configuration, deployment, and the API the bot
calls.

## 2. Configure the bot

```bash
cp config.env.example config.env
```

Set at least:

```env
SESSION_ID=kord_ai-<id-from-the-pairing-site>
OWNER_NUMBER=234XXXXXXXXXX
BOT_NAME=Muna
TIMEZONE=Africa/Lagos
KORD_DASH_URL=http://localhost:3000
```

`KORD_DASH_URL` tells the bot where to download the session files. It defaults
to `https://kordai.tech` when unset. The pairing site must be reachable from the
bot; use a public HTTPS URL when they run on different machines.

## 3. Run the bot

```bash
npm install
STARTED_BY_NPM=true node index.js
```

The bot starts a health server on `PORT` (default `5000`) unless it detects
Pterodactyl, then connects to WhatsApp using the session.

To run it under PM2:

```bash
npx pm2 start index.js --name muna
```

Run the bot in exactly one place per session. Two copies sharing one
`SESSION_ID`, such as a local PM2 process and a Render deployment, connect as the
same device: WhatsApp closes one with `Stream Errored (conflict)` (status 440)
and messages then fail to decrypt with `Bad MAC`. Stop the extra copy before
starting another.

## How the session flow works

1. The bot reads `SESSION_ID` and looks for `core/session/creds.json`.
2. If the credentials are missing (or the ID changed), it requests
   `GET {KORD_DASH_URL}/api/files/fetchv2/<id>?apikey=kordAi.key`.
3. The pairing service returns
   `{ "status": "success", "data": { "files": { ... } } }`.
4. The bot writes each file into `core/session` and connects with Baileys.

The default API key is `kordAi.key`. If you change it in the pairing service,
update the value used in `core/sock.js`.

## Anti-features / notes

- `core/session/` holds live WhatsApp credentials. Treat it as a secret and do
  not commit it.
- The pairing service stores saved sessions under `muna-pairing/data/sessions/`;
  treat that directory as secrets too.
- Economy commands need `MONGODB_URI`. Without it those commands are disabled,
  but the bot still starts.

## Links

- Upstream project: <https://github.com/M3264/Kord-Ai>
- Original star/fork links: <https://github.com/callmidavid/muna>
=======
>>>>>>> 21aa6870193db135961f3e244b7c4fb5f9564394
