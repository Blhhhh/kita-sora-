/* A public projection of the latest published Notes, exported during publishing.
 * Notion credentials and unpublished copy never reach the browser. */
(() => {
 const src = new URL('latest-notes.json', document.currentScript.src);
 fetch(src).then(r => { if (!r.ok) throw new Error('Notes unavailable'); return r.json(); }).then(data => {
  for (const item of data.items || []) {
   if (item.series === "Fragments") continue;
   const article = [...document.querySelectorAll('[data-note-series]')].find(n => n.dataset.noteSeries === item.series);
   if (!article || !Number.isInteger(item.number) || !item.url?.startsWith('https://substack.com/')) continue;
   article.querySelector('[data-note-number]').textContent = `${item.series === 'Lighthouse Notes' ? 'DAY' : 'PAGE'} ${String(item.number).padStart(2, '0')}`;
   article.querySelector('.v3-excerpt').textContent = item.excerpt;
   article.querySelector('a').href = item.url;
   if (item.image) article.querySelector('img').src = new URL(item.image, new URL('../../', src)).href;
  }
 }).catch(() => { /* Static approved content remains usable offline. */ });
})();
