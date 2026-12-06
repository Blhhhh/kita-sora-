/* Published-only Fragments projection. This manifest also supplies Pinterest artwork and captions. */
(() => {
 const source=new URL('fragments.json',document.currentScript.src), root=new URL('../../',source);
 const local=p=>new URL(p,root).href;
 fetch(local('assets/ui-v3-1130/latest-notes.json')).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
  const note=data.items?.find(p=>p.series==='Fragments'&&p.url?.startsWith('https://substack.com/'));
  if(!note)return;
  for(const article of document.querySelectorAll('[data-note-series="Fragments"]')){
   const row=document.createElement('p'),link=document.createElement('a');row.className='latest-fragment-note';link.className='v3-link';link.href=note.url;
   link.textContent='Latest note · Page '+String(note.number).padStart(2,'0')+' →';row.append(link);article.append(row);
  }
 }).catch(()=>{});
 fetch(source).then(r=>{if(!r.ok)throw Error('Fragments unavailable');return r.json()}).then(data=>{
  const published=data.pages.filter(p=>p.url), latest=published.filter(p=>p.number>0).at(-1),issue=data.issues.at(-1);
  if(!latest||!issue)return;
  document.querySelectorAll('[data-note-series="Fragments"]').forEach(article=>{
   const fig=article.querySelector('figure'),img=fig.querySelector('img');fig.className='fragment-book';
   img.src=local(issue.cover);img.alt=issue.title+' · Fragments magazine cover';img.loading='lazy';
   const a=document.createElement('a');a.href=local(issue.reader || 'fragments.html?issue='+encodeURIComponent(issue.id));a.setAttribute('aria-label','Open '+issue.title);fig.replaceChildren(a);a.append(img);
   article.querySelector('[data-note-number]').textContent=issue.title;
   article.querySelector('.v3-excerpt').textContent=latest.excerpt;
   const link=article.querySelector(':scope > a');link.href=a.href;link.removeAttribute('target');link.textContent='flip through →';
  });
  document.querySelectorAll('[data-fragments-shelf]').forEach(shelf=>{
   shelf.replaceChildren();for(const issue of data.issues){if(!published.some(p=>p.issue===issue.id))continue;
    const book=document.createElement('article'),a=document.createElement('a'),img=document.createElement('img'),h=document.createElement('h2');
    a.className='fragment-book';a.href=local(issue.reader || 'fragments.html?issue='+encodeURIComponent(issue.id));img.src=local(issue.cover);img.alt=issue.title;img.loading='lazy';a.append(img);h.textContent=issue.title;book.append(a,h);shelf.append(book);
   }
  });
  for(const stop of ['china','hokkaido','korea','europe','japan']){
   const station=document.getElementById(stop);if(!station)continue;
   const items=published.filter(p=>p.number>0&&p.stop===stop);if(!items.length)continue;
   const list=document.createElement('div');list.className='station-fragments';
   for(const p of items){const a=document.createElement('a');a.href=local('fragments.html?issue='+p.issue);a.textContent='Fragments · Page '+String(p.number).padStart(2,'0')+' · '+p.title+' →';list.append(a)}station.querySelector('article').append(list);
  }
 }).catch(()=>{});
})();
