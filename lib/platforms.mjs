// Sample links: the maker's own public posts/profiles — safe to preview.
export const SAMPLES=[
 {label:'My X post',platform:'X',url:'https://x.com/AnuragKuma47439/status/2138190396576477557'},
 {label:'My Instagram',platform:'Instagram',url:'https://www.instagram.com/i_am_pintusharma/'},
 {label:'My Threads',platform:'Threads',url:'https://www.threads.net/@i_am_pintusharma'},
];
export const PLATFORMS={
 instagram:{slug:'instagram',name:'Instagram',title:'Save Instagram Reels & Posts — SaveReel',
  description:'Paste a public Instagram reel or post link, preview it legally, save it to collections with tags and share a clean card. No account, no media download.',
  h1:'Save Instagram reels. Share the card.',
  intro:'Found a reel you want to keep? Paste its public link into SaveReel. You get a legal preview, a searchable collection with tags, and a clean share card — without downloading anyone\u2019s media.',
  kinds:['Reels (instagram.com/reel/…)','Posts (instagram.com/p/…)','Videos (instagram.com/tv/…)','Public profiles'],
  sample:SAMPLES[1]},
 x:{slug:'x',name:'X',title:'Save X Posts — SaveReel',
  description:'Paste a public X (Twitter) post link, preview it, save it to collections with tags and share a clean card back to the feed. No account needed.',
  h1:'Save X posts. Share the card.',
  intro:'Bookmarks get buried. Paste a public X post link into SaveReel to preview it, file it in a collection with tags, and share a clean card back to the feed.',
  kinds:['Posts (x.com/user/status/…)','Public profiles (x.com/user)'],
  sample:SAMPLES[0]},
 threads:{slug:'threads',name:'Threads',title:'Save Threads Posts — SaveReel',
  description:'Paste a public Threads post link, preview it, save it to collections with tags and share a clean card. No account, no media download.',
  h1:'Save Threads posts. Share the card.',
  intro:'Threads has no real bookmark folders. Paste a public Threads post link into SaveReel to preview it and keep it in a searchable collection with tags.',
  kinds:['Posts (threads.net/@user/post/…)','Public profiles (threads.net/@user)'],
  sample:SAMPLES[2]},
};
export const FAQ=[
 {q:'Does SaveReel download videos or photos?',a:'No. SaveReel only previews public links using oEmbed/public metadata and links back to the original post. It never downloads, copies or re-hosts anyone\u2019s media.'},
 {q:'Which links work?',a:'Public X posts and profiles, Instagram reels, posts, videos and profiles, and Threads posts and profiles. Private or login-walled content cannot be previewed.'},
 {q:'Do I need an account?',a:'No. Your collection is stored in your own browser (localStorage). Use Export/Import to move it between devices.'},
 {q:'Is it free?',a:'Yes. SaveReel is free to use, with no account and no ads.'},
 {q:'Can I save other people\u2019s posts?',a:'You can save links to public posts for your own reference, like a bookmark. The content stays on the original platform and belongs to its creator — always credit and link back when you share.'},
];
export const RIGHTS='Rights notice: SaveReel is a bookmarking and preview tool. It does not download, copy, store or redistribute media. All posts remain the property of their creators and platforms; previews use public oEmbed/metadata and every saved item links back to the original. Only save and share content you have the right to reference, and respect each platform\u2019s terms. If you are a rights holder with a concern, contact the maker via the original post\u2019s platform profile.';
