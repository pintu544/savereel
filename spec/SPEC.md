# SaveReel — Spec-lite
Mindcase Break the Feed ($5k, ends 17 Jan 2027, traffic from X). Winners: single-purpose savers, literal name, shareable output.
## Legal boundary
Paste public X/Instagram/Threads link → preview via oEmbed/public metadata only, save link locally, share card (X intent). NO scraping bypass, NO media download circumvention, NO private content. Link-out to original.
## Features
- URL parse/validate (x.com, twitter.com, instagram.com, threads.net/com)
- Server oEmbed: X publish.twitter.com/oembed; IG/Threads graph oEmbed needs token → graceful fallback card from URL parts (author/handle, type, id) labelled honestly
- Save collection localStorage, search, delete, export JSON
- Share card: copy text, X post intent, download card PNG via canvas
- Recent examples, how-it-works, legal note
## Stack Next.js app router JS, no DB, tests node:test
