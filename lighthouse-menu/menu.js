const cups=[
 {id:'matcha',name:'A Quiet Mind',drink:'Matcha, softly',hint:'For the questions that can wait.',note:'not everything needs an answer today.',day:2,photo:'../assets/ui-v3-1130/lighthouse-day-2-1201.webp',url:'https://substack.com/@lynnfromkitasora/note/c-400941897?utm_source=website&utm_medium=menu&utm_campaign=lighthouse',label:'HOUSE FAVOURITE'},
 {id:'tea',name:'A Small Beginning',drink:'Amber tea',hint:'A little room to slow down.',note:'you do not have to rush.',photo:'linked-tea.webp',url:'https://www.pinterest.com/pin/944841196847578941/',platform:'Pinterest'},
 {id:'coffee',name:'My Own Pace',drink:'Coffee & a little light',hint:'A moment to come back to yourself.',note:'Exploring outward while settling inward.',photo:'linked-coffee.webp',url:'https://www.pinterest.com/pin/944841196847526323/',platform:'Pinterest'},
 {id:'latte',name:'The Golden Pause',drink:'A soft little coffee',hint:'A little courage to begin.',note:'you can begin with what you have.',day:1,photo:'../assets/ui-v3-1130/lighthouse-day-1-1201.webp',url:'https://substack.com/@lynnfromkitasora/note/c-399327763?utm_source=website&utm_medium=menu&utm_campaign=lighthouse'},
 {id:'herbal',name:'A Little Harbour',drink:'Matcha & quiet',hint:'Room for the unfinished pages.',note:'I want to record the unfinished parts, too.',photo:'linked-matcha.webp',url:'https://www.pinterest.com/pin/944841196847546949/',platform:'Pinterest'},
 {id:'cocoa',name:'One More Small Joy',drink:'Tea & a softer answer',hint:'Not every answer has to arrive today.',note:'I no longer felt the need to know every answer in advance.',photo:'linked-amber.webp',url:'https://www.pinterest.com/pin/944841196847542818/',platform:'Pinterest'}
];
const menu=document.querySelector('#menu'),dialog=document.querySelector('dialog');
for(const [i,c]of cups.entries()){
 const button=document.createElement('button');button.className='menu-item';button.dataset.cup=c.id;button.setAttribute('aria-label',`Choose ${c.name}`);
 const number=document.createElement('span');number.className='number';number.textContent=String(i+1).padStart(2,'0');
 const art=document.createElement('img');art.src=`${c.id}.webp`;art.alt='';art.width=320;art.height=270;art.loading=i<3?'eager':'lazy';
 const name=document.createElement('h2');name.textContent=c.name;const drink=document.createElement('p');drink.className='drink';drink.textContent=c.drink;
 const hint=document.createElement('p');hint.className='hint';hint.textContent=c.hint;const action=document.createElement('span');action.className='action';action.textContent='open this little note ↗';
 button.append(number,art,name,drink,hint,action);
 if(c.label){const label=document.createElement('span');label.className='item-label';label.textContent=c.label;button.append(label)}
 menu.append(button);
}
let returnFocus;
document.addEventListener('click',e=>{const button=e.target.closest('[data-cup]');if(!button)return;const c=cups.find(x=>x.id===button.dataset.cup);if(!c)return;returnFocus=button;
 document.querySelector('#dialog-cup-art').src=`${c.id}.webp`;
 document.querySelector('#dialog-image').src=c.photo;document.querySelector('#dialog-image').alt=`Lighthouse Notes: ${c.note}`;
 document.querySelector('#dialog-kind').textContent=c.drink;document.querySelector('#dialog-title').textContent=c.name;document.querySelector('#dialog-reminder').textContent=c.note||c.hint;
 const link=document.querySelector('#dialog-link');link.hidden=false;link.href=c.url;link.textContent=`${c.platform==='Pinterest'?'see this cup on Pinterest':'read the note on Substack'} ↗`;
 document.querySelector('#dialog-status').textContent=c.day?`Lighthouse Notes · Day ${c.day}`:'Lighthouse Notes · from the Pinterest collection';dialog.showModal();});
document.querySelector('.close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>returnFocus?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
