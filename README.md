# retrosocial.guestbook

**The old social web, reborn on Nostr.** A guestbook for your website in one HTML file. No backend,
no database, no sign-ups. Visitors sign with their own Nostr key; the wall reads from public relays.

Part of **Retrosocial**, a small collection bringing back the personal pieces of the early web
(guestbooks, walls, webrings, hit counters) as tiny, self-hosted, sovereign drop-ins.

**Live demo:** https://humanjavaenterprises.github.io/retrosocial.guestbook/

## Why it's worth doing
The social web used to be yours: a guestbook on your own page, hosted by you. Then it moved into
platforms you rent and can be evicted from. Nostr lets you bring those pieces back, but sovereign:
signed by your own key, stored on open relays, with no server to run and nobody to ask.

## Use it on your site
1. Copy **`guestbook.html`** onto your site (or lift its `<script>` and widget markup into a page you
   already have). For content filtering (recommended), also copy **`blocklist.js`** next to it; the
   guestbook includes it automatically and degrades gracefully if it is missing.
2. Open `guestbook.html` and set `tag` in the `CONFIG` block to something unique for your site, e.g.
   `yourdomain-guestbook`. That tag *is* your wall. (Empty tag = connects to nothing.)
3. Host it anywhere static (GitHub Pages, Netlify, your own box). No backend, no database.

> Before you ship, consider having an AI agent you trust read `guestbook.html` and `blocklist.js`
> and recommend the safest way to add them to your project. You host it; you decide what shows.

`docs/index.html` is a static landing/preview only. The real, running tool is `guestbook.html`.

```js
var CONFIG = {
  tag: '',                      // REQUIRED: set a tag unique to your site. Empty = connects to nothing.
  relays: ['wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.primal.net'],
  owner: ''                     // optional: your pubkey (hex) to pin + badge your own entries
};
```

## Security model
This is deliberately small and safe by design. Read it before you ship it.

- **No backend, nothing to hack.** It is a static, read-only file. There is no server, database, or
  secret involved, so there is nothing to breach on the host side.
- **Inert rendering is the one rule that matters.** Entries are written to the page with
  `textContent`, never `innerHTML`, so posted content cannot inject HTML or scripts. **Do not change
  this to `innerHTML`.** That single line is what keeps it safe.
- **Links are not clickable.** Because entries are plain text, a scam URL is just characters, not a
  trap.
- **The signer protects the signer.** A visitor signs with their own NIP-07 signer (e.g. NostrKey);
  their key never leaves their device and a clear-signing signer shows them exactly what they sign.
- **Safe default: no tag, no connection.** Out of the box `tag` is empty, so the file connects to
  nothing until you set a tag unique to your site. Pick a tag others are unlikely to guess.
- **You moderate the view, not the network.** You cannot delete from Nostr, but you control what your
  copy renders. The `owner` option pins and badges your own entries.
- **Optional content blocklist.** Include `blocklist.js` (seeded from the shared Lx7 safety list) and
  the guestbook hides entries matching hate/slur patterns, and by default any entry containing a URL
  (guestbook messages rarely need links; spam almost always carries one). It is a starting point:
  review and tune it. Removing the include disables it. The owner's own entries are never filtered.

What this does NOT do yet: it trusts the relay's copy of each event rather than verifying the
signature in the browser, so a displayed key is relay-asserted, not cryptographically re-checked.
For a guestbook that is usually fine; if you need verified attribution, verify the event signature
client-side before rendering.

## How it works
A guestbook entry is a public Nostr note (`kind 1`) carrying a hashtag-style `t` tag. To sign, a
visitor's key manager signs the note and the key never leaves their device. The page opens a plain
WebSocket to a few relays, asks for every note with your tag, and renders them as inert text (never
HTML). There is no backend: the "database" is the open Nostr network, and you moderate only what you
choose to display.

Signing works with any [NostrKey](https://nostrkey.com) or NIP-07 browser signer.

## Notes
- All visitor content is rendered inert (`textContent` only). Nothing posted is treated as an
  instruction. Treat entries as untrusted input.
- Everyone who leaves the default `tag` unchanged shares one global demo wall. Change it for a wall
  of your own.

## Moderation (optional, three tiers)
Stack as much as you need. Tier 1 works on its own. The owner's own entries (`CONFIG.owner`) are never
filtered by any tier. The wall shows the last 99 entries.

1. **Keyword + URL filter (`blocklist.js`).** Include it and entries matching hate/slur patterns, or
   containing a URL, are hidden. Seeded from the shared Lx7 safety list. On by default when included.
2. **Pubkey moderation + takedowns (`moderation.json`).** A plain JSON the page loads at runtime, so
   you moderate without touching code:
   - `allowPubkeys` — if non-empty, ONLY these keys (plus the owner) are shown (allowlist mode).
   - `blockPubkeys` — keys to hide.
   - `hideIds` — specific Nostr event ids to take down.
   Edit it and redeploy.
3. **Vetted static snapshot (`rebuild.js`, safest).** Run `node rebuild.js` (Node 22+). It pulls the
   last 99 posts, applies the keyword filter and `moderation.json`, and writes a frozen `wall.json`.
   Set `CONFIG.mode = 'snapshot'` in `guestbook.html` and the page renders that pre-vetted file and
   never touches the live feed. Re-run to refresh. Best for a public or brand page: nothing shows that
   you have not already vetted.

## Bugs, features, and security
- **Bug or idea?** Open a [GitHub issue](https://github.com/HumanjavaEnterprises/retrosocial.guestbook/issues/new/choose)
  (templates for bug reports and feature requests).
- **Security vulnerability?** Please report it **privately** via GitHub's private vulnerability
  reporting or email, not a public issue. See [SECURITY.md](SECURITY.md).

## License
MIT. Built by [Humanjava](https://humanjava.com).
