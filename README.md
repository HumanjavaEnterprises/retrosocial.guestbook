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
  tag: 'nostr-guestbook-demo',  // CHANGE THIS to something unique for your site
  relays: ['wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.primal.net'],
  owner: ''                     // optional: your pubkey (hex) to pin + badge your own entries
};
```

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
