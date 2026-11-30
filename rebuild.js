/* Retrosocial Guestbook — rebuild a vetted static snapshot (Tier 3). MIT.
 *
 * Pulls the last N guestbook posts from the relays, applies the keyword/URL blocklist
 * (blocklist.js) and moderation.json (allow/block pubkeys, take-down ids), and writes a
 * frozen `wall.json`. Set CONFIG.mode = 'snapshot' in guestbook.html and it renders that
 * file instead of reading the live feed. Re-run this to refresh the wall.
 *
 * Usage:   node rebuild.js       (needs Node 22+ for the built-in WebSocket)
 *
 * Nothing here reaches the network except read-only subscriptions to the public relays below.
 */
'use strict';
const fs = require('fs');
const path = require('path');

// Match these to guestbook.html.
const CONFIG = {
  tag: '',                                                   // REQUIRED: your site's tag
  relays: ['wss://relay.damus.io', 'wss://nos.lol', 'wss://relay.primal.net'],
  owner: '',                                                 // optional: your pubkey (hex), never filtered
  out: 'wall.json',
  max: 99,
  timeoutMs: 6000
};

if (typeof WebSocket === 'undefined') {
  console.error('This needs a built-in WebSocket (Node 22+). You are on ' + process.version + '.');
  process.exit(1);
}
if (!CONFIG.tag) {
  console.error('Set CONFIG.tag in rebuild.js to your site tag first.');
  process.exit(1);
}

// Reuse the keyword/URL patterns from blocklist.js (it assigns window.RETROSOCIAL_BLOCKLIST).
global.window = {};
try { require('./blocklist.js'); } catch (e) { /* no blocklist is fine */ }
const BL = global.window.RETROSOCIAL_BLOCKLIST || null;

// Reuse moderation.json.
let MOD = { allowPubkeys: [], blockPubkeys: [], hideIds: [] };
try {
  const m = JSON.parse(fs.readFileSync(path.join(__dirname, 'moderation.json'), 'utf8'));
  MOD.allowPubkeys = m.allowPubkeys || []; MOD.blockPubkeys = m.blockPubkeys || []; MOD.hideIds = m.hideIds || [];
} catch (e) { /* no moderation.json is fine */ }

function hidden(ev) {
  if (CONFIG.owner && ev.pubkey === CONFIG.owner) return false;
  if (MOD.allowPubkeys.length && MOD.allowPubkeys.indexOf(ev.pubkey) === -1) return true;
  if (MOD.blockPubkeys.indexOf(ev.pubkey) !== -1) return true;
  if (MOD.hideIds.indexOf(ev.id) !== -1) return true;
  if (BL) {
    const t = String(ev.content || '');
    if (BL.patterns) { for (const p of BL.patterns) { try { if (p.test(t)) return true; } catch (e) {} } }
    if (BL.blockUrls && BL.urlPattern) { try { if (BL.urlPattern.test(t)) return true; } catch (e) {} }
  }
  return false;
}

const events = new Map();
let open = CONFIG.relays.length;
let done = false;

function finish() {
  if (done) return; done = true;
  clearTimeout(timer);
  const vetted = [...events.values()]
    .filter(ev => ev && ev.kind === 1 && typeof ev.content === 'string' && ev.content.trim() && !hidden(ev))
    .sort((a, b) => (b.created_at || 0) - (a.created_at || 0))
    .slice(0, CONFIG.max)
    .map(ev => ({ id: ev.id, pubkey: ev.pubkey, content: String(ev.content).slice(0, 280), created_at: ev.created_at || 0 }));
  fs.writeFileSync(path.join(__dirname, CONFIG.out), JSON.stringify(vetted, null, 2) + '\n');
  console.log('Wrote ' + CONFIG.out + ' with ' + vetted.length + ' vetted entries (from ' + events.size + ' fetched).');
  process.exit(0);
}

const timer = setTimeout(finish, CONFIG.timeoutMs);

CONFIG.relays.forEach(function (url) {
  let ws;
  try { ws = new WebSocket(url); } catch (e) { if (--open <= 0) finish(); return; }
  const sub = 'rb-' + Math.random().toString(36).slice(2, 9);
  ws.onopen = function () { try { ws.send(JSON.stringify(['REQ', sub, { kinds: [1], '#t': [CONFIG.tag], limit: CONFIG.max }])); } catch (e) {} };
  ws.onmessage = function (m) {
    let d; try { d = JSON.parse(typeof m.data === 'string' ? m.data : m.data.toString()); } catch (e) { return; }
    if (!Array.isArray(d)) return;
    if (d[0] === 'EVENT' && d[1] === sub) { const ev = d[2]; if (ev && ev.id && !events.has(ev.id)) events.set(ev.id, ev); }
    else if (d[0] === 'EOSE' && d[1] === sub) { try { ws.close(); } catch (e) {} }
  };
  ws.onerror = function () { try { ws.close(); } catch (e) {} };
  ws.onclose = function () { if (--open <= 0) finish(); };
});
