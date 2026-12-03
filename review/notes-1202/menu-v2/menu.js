const cups=[
 {id:'matcha',name:'A Quiet Mind',drink:'Matcha, softly',hint:'For the questions that can wait.',note:'not everything needs an answer today.',day:2,photo:'../../../assets/ui-v3-1130/lighthouse-day-2-1201.webp',url:'https://substack.com/@lynnfromkitasora/note/c-400941897?utm_source=website&utm_medium=menu&utm_campaign=lighthouse',label:'HOUSE FAVOURITE'},
 {id:'tea',name:'A Small Beginning',drink:'Amber tea',hint:'A little courage to begin.',note:'you can begin with what you have.',day:1,photo:'../../../assets/ui-v3-1130/lighthouse-day-1-1201.webp',url:'https://substack.com/@lynnfromkitasora/note/c-399327763?utm_source=website&utm_medium=menu&utm_campaign=lighthouse'},
 {id:'coffee',name:'My Own Pace',drink:'Slow black coffee',hint:'Nothing to rush through.',label:'BREWING SOON'},
 {id:'latte',name:'The Golden Pause',drink:'A soft little latte',hint:'A warm corner of the afternoon.'},
 {id:'herbal',name:'A Little Harbour',drink:'Chamomile & quiet',hint:'Somewhere to come back to.'},
 {id:'cocoa',name:'One More Small Joy',drink:'Cocoa & a biscuit',hint:'A little sweetness for the day.'}
];
const menu=document.querySelector('#menu'),dialog=document.querySelector('dialog');
for(const [i,c]of cups.entries()){
 const button=document.createElement('button');button.className='menu-item';button.dataset.cup=c.id;button.setAttribute('aria-label',`Choose ${c.name}${c.url?'':', brewing soon'}`);
 const number=document.createElement('span');number.className='number';number.textContent=String(i+1).padStart(2,'0');
 const art=document.createElement('img');art.src=`${c.id}.webp`;art.alt='';art.width=320;art.height=270;art.loading=i<3?'eager':'lazy';
 const name=document.createElement('h2');name.textContent=c.name;const drink=document.createElement('p');drink.className='drink';drink.textContent=c.drink;
 const hint=document.createElement('p');hint.className='hint';hint.textContent=c.hint;const action=document.createElement('span');action.className='action';action.textContent=c.url?'open this little note ↗':'a new blend is brewing';
 button.append(number,art,name,drink,hint,action);
 if(c.label){const label=document.createElement('span');label.className='item-label';label.textContent=c.label;button.append(label)}
 menu.append(button);
}
let returnFocus;
document.addEventListener('click',e=>{const button=e.target.closest('[data-cup]');if(!button)return;const c=cups.find(x=>x.id===button.dataset.cup);if(!c)return;returnFocus=button;
 document.querySelector('#dialog-image').src=c.photo||`${c.id}.webp`;document.querySelector('#dialog-image').alt=c.photo?`Lighthouse Notes Day ${c.day}: ${c.note}`:`Watercolor ${c.drink}`;
 document.querySelector('#dialog-kind').textContent=c.drink;document.querySelector('#dialog-title').textContent=c.name;document.querySelector('#dialog-reminder').textContent=c.note||c.hint;
 const link=document.querySelector('#dialog-link');link.hidden=!c.url;if(c.url)link.href=c.url;else link.removeAttribute('href');
 document.querySelector('#dialog-status').textContent=c.url?`Lighthouse Notes · Day ${c.day}`:'This blend is still brewing. Come back for its little note.';dialog.showModal();});
document.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>returnFocus?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
