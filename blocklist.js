/* Retrosocial Guestbook — optional content blocklist.
 *
 * HOW TO USE: include this file BEFORE the guestbook's own script:
 *     <script src="blocklist.js"></script>
 *     <script> ...guestbook... </script>
 * If present, the guestbook hides any entry whose text matches a pattern below,
 * and (by default) any entry that contains a URL. The guestbook works fine
 * without this file; including it just turns on filtering. Remove the include to
 * disable it.
 *
 * THIS IS A STARTING POINT, NOT A FINISHED MODERATION POLICY. Review it and tune
 * it for your own site. A good step before you ship: have an AI agent you trust
 * read this file AND the guestbook, and recommend the safest way to wire them
 * into your project. You are the one who hosts it; you decide what shows.
 *
 * The content patterns are seeded from the shared Lx7 safety list
 * (https://data.lx7.ca). They contain slurs and hate terms ON PURPOSE: a filter
 * has to name what it filters. They are here to be blocked, not endorsed.
 */
window.RETROSOCIAL_BLOCKLIST = {

  // Entries whose text matches ANY of these (case-insensitive) are hidden.
  patterns: [
    /nigg(er|a)/i,
    /faggot/i,
    /\bfag\b/i,
    /\bkike\b/i,
    /\bchink\b/i,
    /\bspic\b/i,
    /wetback/i,
    /beaner/i,
    /\bgook\b/i,
    /\bcoon\b/i,
    /raghead/i,
    /towelhead/i,
    /\btranny\b/i,
    /shemale/i,
    /\bnazi\b/i,
    /white[\s_-]?power/i,
    /\bkkk\b/i,
    // evasion-resistant variants (leetspeak / spacing), carried over from Lx7:
    /n+[i1]+g+[e3]*r+/i,
    /f+[a@]+g+[o0]*t*/i,
    /k+[i1]+k+[e3]+/i,
    /ch[i1]nk/i,
    /wh[i1]te[-_ ]?power/i,
    /he[i1]l[-_ ]?h[i1]tler/i,
    /\b1488\b/,
    /\b88[-_ ]?hh\b/i
  ],

  // Guestbook messages rarely need links; spam almost always has one. Entries
  // containing a URL are hidden by default. (Links are never clickable anyway,
  // because entries render as plain text.) Set to false to allow links.
  blockUrls: true,

  // The URL detector used when blockUrls is true.
  urlPattern: /(https?:\/\/|www\.)\S+|[a-z0-9-]+\.(com|net|org|io|xyz|info|link|co|ru|cn|top|click|gift|app|dev|me|tk)\b/i
};
