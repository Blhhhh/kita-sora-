(() => {
 const source=new URL('lighthouse.json',document.currentScript.src),root=new URL('../../',source);
 fetch(source).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
  const cups=data.cups.filter(c=>c.url).sort((a,b)=>a.date.localeCompare(b.date)||a.number-b.number),today=cups.at(-1);if(!today)return;
  for(const article of document.querySelectorAll('[data-note-series="Lighthouse Notes"]')){
   article.querySelector('img').src=new URL(today.image,root);const menuURL=new URL('lighthouse-menu/',root);const link=article.querySelector(':scope > a.v3-link');link.href=menuURL;link.removeAttribute('target');link.removeAttribute('rel');link.textContent='choose a cup from the menu →';const figure=article.querySelector('figure');if(figure&&!figure.closest('a')){const entry=document.createElement('a');entry.href=menuURL;entry.setAttribute('aria-label','Open the Lighthouse Notes menu');figure.before(entry);entry.append(figure);}
   article.querySelector('[data-note-number]').textContent='DAY '+String(today.number).padStart(2,'0');article.querySelector('.v3-excerpt').textContent=today.reminder;
  }
  const board=document.querySelector('[data-cup-board]');if(!board)return;
  const month=today.date.slice(0,7),groups=Object.groupBy(cups,c=>c.date.slice(0,7));
  const makeCup=c=>{const a=document.createElement('a'),im=document.createElement('img'),cap=document.createElement('span');a.href=c.url;a.target='_blank';a.rel='noopener noreferrer';a.className='cup-note'+(c===today?' cup-today':'');im.src=new URL(c.image,root);im.alt=c.reminder;im.loading=c===today?'eager':'lazy';cap.textContent=(c===today?'today’s cup · ':'Day '+c.number+' · ')+c.reminder;a.append(im,cap);return a};
  for(const[key,items]of Object.entries(groups).sort((a,b)=>b[0].localeCompare(a[0]))){
   const current=key===month,group=document.createElement(current?'section':'details'),title=document.createElement(current?'h2':'summary'),grid=document.createElement('div');
   title.textContent=new Intl.DateTimeFormat('en',{month:'long',timeZone:'UTC'}).format(new Date(key+'-01T12:00:00Z'))+' · '+items.length+(items.length===1?' cup':' cups');grid.className='cup-month';items.slice().reverse().forEach(c=>grid.append(makeCup(c)));group.append(title,grid);board.append(group);
  }
 }).catch(()=>{});
})();
