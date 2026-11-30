# Security Policy

Retrosocial Guestbook is a static, no-backend tool: there is no server to breach, so the meaningful
risks live in the front-end code itself. Reports are welcome and appreciated.

## Reporting a vulnerability
Please report **privately**, not in a public issue:
- Preferred: GitHub's private vulnerability reporting on this repo (the **Security** tab, then
  "Report a vulnerability").
- Or email **vergel (at) humanjava.com** with "retrosocial security" in the subject.

Include what you found, how to reproduce it, and the impact. We aim to acknowledge within a few days.
This is a small open-source project maintained in spare time, so please set expectations accordingly.

## In scope
- Any way to break the inert-render guarantee (getting HTML or JS from an entry to execute).
- A bypass of the keyword/URL blocklist or the `moderation.json` allow / block / takedown rules.
- A regular-expression denial of service (ReDoS) in `blocklist.js` patterns.
- Anything in `rebuild.js` that could write unsafe or unintended content into `wall.json`.

## Not a vulnerability
- Offensive content showing on an **unmoderated** wall. That is a moderation choice: use
  `blocklist.js`, `moderation.json`, or snapshot mode (see the README). The default filter is a
  starting point, not a guarantee.
- A specific slur or scam that evades the pattern list. Tune your blocklist, and open a normal issue
  if you think the default should catch it.
- Attribution: a displayed key is relay-asserted, not re-verified in the browser (this is documented
  in the README).

## Supported
The current `main` branch. This is a single-file tool with no release branches.
