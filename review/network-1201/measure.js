// Instrumented review copy only: no collection endpoint or personal data.
(() => {
 let lastLcp=null;
 try{new PerformanceObserver(list=>{for(const e of list.getEntries())lastLcp={ms:e.startTime,element:e.element?.tagName,url:e.url||null,size:e.size};}).observe({type:'largest-contentful-paint',buffered:true});}catch{}
 const report=()=>{
  const n=performance.getEntriesByType('navigation')[0];
  const paints=performance.getEntriesByType('paint').map(p=>({name:p.name,ms:Math.round(p.startTime)}));
  const visible=[...document.images].filter(i=>{const r=i.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0&&r.width>0}).map(i=>({src:i.currentSrc,loaded:i.complete&&i.naturalWidth>0}));
  const data={testedAt:new Date().toISOString(),variant:location.pathname,viewport:{width:innerWidth,height:innerHeight},navigation:{ttfb:Math.round(n.responseStart),dom:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd)},paints,lcp:lastLcp,visibleImages:visible,fonts:document.fonts.status,resources:performance.getEntriesByType('resource').map(r=>({name:r.name,ms:Math.round(r.duration),bytes:r.transferSize,end:Math.round(r.responseEnd)}))};
  let p=document.getElementById('network-report');if(!p){p=document.createElement('pre');p.id='network-report';p.style='position:relative;z-index:1000;padding:24px;white-space:pre-wrap;background:#fff;color:#153448;font:14px monospace';document.body.append(p);}p.textContent=JSON.stringify(data,null,2);
 };
 addEventListener('load',()=>setTimeout(report,5000),{once:true});
})();
