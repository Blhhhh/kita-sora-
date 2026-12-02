/* Local-only design study. No write requests or publishing operations. */
(async()=>{
 const root=new URL('../../',document.currentScript.src.replace('study.js',''));
 const absolute=p=>new URL(p,root).href;
 const [fragments,lighthouse]=await Promise.all(['review/notes-1202/fragments.json','assets/lighthouse/lighthouse.json'].map(p=>fetch(absolute(p)).then(r=>{if(!r.ok)throw Error(p);return r.json()})));
 const published=fragments.pages.filter(p=>p.url&&p.number>0);
 const issues=fragments.issues.filter(issue=>issue.id==='01');
 let readerPage=0;const reader=document.querySelector('#reader');
 const drawReader=()=>{
  const two=matchMedia('(min-width:651px)').matches,holder=document.querySelector('#spreads');holder.replaceChildren();
  const count=two&&readerPage>0?Math.min(2,11-readerPage):1;
  for(let n=readerPage;n<readerPage+count;n++){const im=document.createElement('img');im.src=absolute(`review/notes-1202/seoul/p${String(n).padStart(2,'0')}.webp`);im.alt=`Seoul Korean edition, page ${n}`;holder.append(im)}
  document.querySelector('#page-count').textContent=(readerPage===0?'Cover':`Page ${String(readerPage).padStart(2,'0')}`)+(count===2?`–${String(readerPage+1).padStart(2,'0')}`:'')+' / 10';
  document.querySelector('#previous').disabled=readerPage===0;document.querySelector('#next').disabled=readerPage+count>=11;
  const note=published.find(p=>p.number===readerPage),link=document.querySelector('#story-link');link.hidden=!note;link.href=note?.url||'';
  document.querySelector('#reader-status').textContent=readerPage>1?'Design preview · Substack publication not yet verified':'';
 };
 const turn=dir=>{if(dir>0){if(readerPage===10)return;readerPage=Math.min(10,readerPage+(readerPage===0||!matchMedia('(min-width:651px)').matches?1:2))}else readerPage=Math.max(0,readerPage-(readerPage===1||!matchMedia('(min-width:651px)').matches?1:2));drawReader()};
 for(const [title,entries]of [['',issues]]){
  const row=document.createElement('section');row.className='shelf-row';const heading=document.createElement('h2');heading.textContent=title;const books=document.createElement('div');books.className='shelf-books';
  for(const issue of entries){const {place,when,status,color}=issue;const id=issue.id==='01';const entry=document.createElement('article');entry.className='book-entry';const object=document.createElement(id?'button':'div');if(id)object.type='button';const cover=document.createElement('span');cover.className='book-object'+(id?'':' placeholder');cover.style.background=color;
   if(id){const img=document.createElement('img');img.src=absolute('review/notes-1202/seoul/p00.webp');img.alt='Seoul · Korean edition cover';img.loading='lazy';cover.append(img);object.setAttribute('aria-label','Open Seoul Korean edition');object.onclick=()=>{location.href=absolute('review/notes-1202/reader.html')}}
   else{const name=document.createElement('strong');name.textContent=place;const date=document.createElement('small');date.textContent=when;cover.append(name,date)}
   object.append(cover);const cap=document.createElement('p');cap.className='book-caption';cap.textContent=place+' · '+when;const detail=document.createElement('p');detail.className='book-status';detail.textContent=status;entry.append(object);detail.textContent='open & flip through →';entry.append(detail);books.append(entry)
  }row.append(books);document.querySelector('#bookshelves').append(row)
 }
 document.querySelector('#previous').onclick=()=>turn(-1);document.querySelector('#next').onclick=()=>turn(1);
 reader.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}});
 let startX;document.querySelector('#spreads').addEventListener('touchstart',e=>{startX=e.touches[0].clientX},{passive:true});document.querySelector('#spreads').addEventListener('touchend',e=>{if(startX===undefined)return;const delta=e.changedTouches[0].clientX-startX;if(Math.abs(delta)>55)turn(delta<0?1:-1);startX=undefined},{passive:true});window.addEventListener('resize',()=>{if(reader.open)drawReader()});
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()),month=today.slice(0,7);
 const cups=lighthouse.cups.filter(c=>c.url&&c.date<=today).sort((a,b)=>b.date.localeCompare(a.date)||b.number-a.number),groups=new Map();for(const cup of cups){const key=cup.date.slice(0,7);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(cup)}
 const label=key=>new Intl.DateTimeFormat('en',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(key+'-01T12:00:00Z'));
 const makeBoard=(items,featured=false)=>{const board=document.createElement('div');board.className='cup-board';items.forEach((c,i)=>{const button=document.createElement('button');button.type='button';button.className='cup-card'+(featured&&i===0?' today':'');const im=document.createElement('img');im.src=absolute(c.image);im.alt=c.reminder;im.loading=featured&&i===0?'eager':'lazy';im.width=1000;im.height=1500;const meta=document.createElement('span');meta.className='cup-meta';meta.textContent=(c.date===today?'Today’s special':featured&&i===0?'House special':`Day ${c.number}`)+' · Day '+c.number;const quote=document.createElement('span');quote.className='cup-quote';quote.textContent=c.reminder;const choose=document.createElement('span');choose.className='choose-cup';choose.textContent='choose this cup →';button.append(im,meta,quote,choose);button.onclick=()=>{document.querySelector('#cup-image').src=absolute(c.image);document.querySelector('#cup-image').alt=c.reminder;document.querySelector('#cup-title').textContent=`Lighthouse Notes · Day ${c.number}`;document.querySelector('#cup-reminder').textContent=c.reminder;document.querySelector('#cup-link').href=c.url;document.querySelector('#cup-view').showModal()};board.append(button)});return board};
 const current=document.querySelector('#current-cups'),h=document.createElement('h3');h.className='month-heading';h.textContent=label(month);current.append(h);const currentItems=groups.get(month)||[];if(currentItems.length)current.append(makeBoard(currentItems,true));else{const p=document.createElement('p');p.className='empty-month';p.textContent='The next cup is on its way.';current.append(p)}
 for(const [key,items]of groups){if(key===month)continue;const details=document.createElement('details');details.className='cup-archive';const summary=document.createElement('summary');summary.textContent=label(key)+' · '+items.length+(items.length===1?' cup':' cups');details.append(summary);let loaded=false;details.addEventListener('toggle',()=>{if(details.open&&!loaded){details.append(makeBoard(items));loaded=true}});document.querySelector('#past-cups').append(details)}
 for(const button of document.querySelectorAll('[data-close]'))button.onclick=()=>document.getElementById(button.dataset.close).close();for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
})().catch(error=>{console.error(error);const p=document.createElement('p');p.textContent='The collection could not load. Please return to the map.';document.querySelector('main').append(p)});
