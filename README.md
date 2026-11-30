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
1. Copy `docs/index.html` onto your site (or lift the `<script>` and the widget markup into a page
   you already have).
2. Open the script and change `tag` in the `CONFIG` block to something unique for your site, e.g.
   `yourdomain-guestbook`. That tag *is* your wall.
3. Host it anywhere static (GitHub Pages, Netlify, your own box). That is the whole setup.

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
  copy renders. The `owner` option pins and badges your own entries; a blocklist or allowlist is an
  easy addition if you want to curate or hide specific keys.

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

## License
MIT. Built by [Humanjava](https://humanjava.com).
