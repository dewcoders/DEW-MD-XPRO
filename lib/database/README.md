# DEW-MD Account Settings Database

Per-bot settings storage keyed by the connected WhatsApp account number. Each
account has its own isolated document, so changing one bot never affects
another.

## Setup

### 1. MongoDB

Use one of these:

- **MongoDB Atlas** (recommended for multiple bots): create a free cluster and
  copy the connection string.
- **Local MongoDB replica set** (required for change streams).
- **Local standalone MongoDB**: works, but realtime updates use polling instead
  of change streams.

All database options live in [`config.js`](./config.js). Edit it directly, or
override any value with `config.env` (create the file if needed):

```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/DEW_MD?retryWrites=true&w=majority
MONGODB_DB=DEW_MD
DB_COLLECTION=bot_settings
DB_POLL_MS=5000
DB_FALLBACK=true
DB_CONNECT_TIMEOUT_MS=5000
```

Environment values always take priority over `config.js`, so the same file can
be deployed to several environments.

If MongoDB is unreachable and `DB_FALLBACK=true`, the bot keeps running with a
local JSON store in `data/settings/`. Set `DB_FALLBACK=false` to fail fast.

Set `MONGODB_URI=off` to skip MongoDB entirely and always use the JSON store.

### 2. Start the bot

The database is initialised automatically from `index.js`. After the socket
connects, the bot loads settings for its own account number and watches them
for realtime changes.

## Data model

One document per bot account:

```json
{
  "account": "94701515609",
  "jid": "94701515609@s.whatsapp.net",
  "lid": "209753619869696",
  "name": "Hansa Dewmina",
  "settings": {
    "PRESENCE": "typing",
    "PREFIX": ".",
    "AUTO_REPLY": "true"
  },
  "version": 4,
  "createdAt": "2026-12-05T10:00:00.000Z",
  "updatedAt": "2026-12-05T10:05:00.000Z",
  "lastSeenAt": "2026-12-05T10:05:00.000Z"
}
```

- `account` is unique and indexed.
- `settings` stores **overrides only**. Missing keys come from `setting.js`, so
  new settings added later automatically get their default value.
- Secrets such as `SESSION_ID` and MongoDB connection options are never saved.
- Booleans are stored as `"true"` / `"false"` to match the existing bot code.

Indexes created automatically:

| Index | Purpose |
|---|---|
| `{ account: 1 }` unique | account lookup / isolation |
| `{ jid: 1 }` | lookup by JID |
| `{ lid: 1 }` | lookup by LID |
| `{ updatedAt: -1 }` | admin listing |

## API

```js
const database = require('./lib/database');

// Connect once (safe to call multiple times).
await database.init();

// Load one bot into a config object and start realtime updates.
await database.loadForAccount('94701515609', {
  config, // the object plugins read from
  meta: { jid: sock.user.id, lid: sock.user.lid, name: sock.user.name }
});

// Read without applying.
const result = await database.getAccountSettings('94701515609');
// result.settings -> defaults + database overrides
// result.overrides -> only the database values

// Save a partial update. Values are validated/normalized.
await database.saveAccountSettings('94701515609', {
  PRESENCE: 'recording',
  AUTO_REPLY: 'false'
});

// Update one key.
await database.updateAccountSetting('94701515609', 'PREFIX', '!');

// Realtime changes (same process and other processes via change stream).
const unsubscribe = await database.watchAccount('94701515609', (change) => {
  console.log(change.settings);
});

// Listen to every loaded account.
const stopAll = database.onAnyChange((change) => {
  console.log(change.account, change.settings);
});

// Admin listing, max 1000 per page.
const bots = await database.listAccounts({ limit: 1000, search: '947' });

// Reset an account back to setting.js defaults.
await database.resetAccountSettings('94701515609');

// Shutdown.
await database.close();
```

## Realtime behavior

1. `saveAccountSettings()` writes to MongoDB.
2. MongoDB sends a change stream event for that account.
3. The controller merges the stored overrides over `setting.js` defaults.
4. The live `config` object is updated in place.
5. Plugins read `config` at call time, so the next command uses new values.

Same-process writes are applied immediately without waiting for the stream.
Change streams require a replica set; otherwise the controller automatically
polls every `DB_POLL_MS` milliseconds. Each watcher filters on its own account,
so one busy bot cannot leak settings into another.

## Managing up to 1000 bots

Each bot process should call `loadForAccount()` with its own account number and
its own `config` object. For a single process that hosts many sockets, create a
separate config object per socket:

```js
const configs = new Map();

async function connectBot(account, sock) {
  const botConfig = { ...database.getDefaultSettings() };

  await database.loadForAccount(account, {
    config: botConfig,
    meta: { jid: sock.user.id, lid: sock.user.lid, name: sock.user.name }
  });

  configs.set(account, botConfig);
}
```

Settings are isolated by the unique `account` field, and watchers are scoped to
one account each. MongoDB's connection pool (default `maxPoolSize: 50`) is
shared, so many bots can use one process efficiently.

## Notes

- Do not store `SESSION_ID` in the database. It is excluded automatically.
- Use a distinct `MONGODB_DB` per environment (production / staging).
- For Atlas, whitelist the server IP and use a user limited to the bot database.
- `data/settings/` is only used by the fallback store.
