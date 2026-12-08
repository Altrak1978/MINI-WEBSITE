/* Shared return navigation for every catalog and directory page. */
(() => {
  const existing = document.querySelector('a.back-home,a.segment-back,a.g-back,a.back-link,a.back-btn,a.back');
  const file = location.pathname.split('/').pop();
  if (!existing || !file || file === 'index.html') return;
  const root = new URL('./', location.href);
  const home = new URL('index.html', root);
  const known = new Set(["Altrak-Hydraulic.html","agriculture.html","alteq78.html","altrak-power-lighting.html","altrak-power-rent.html","ashna.html","branches.html","case.html","caseih.html","ciptatech.html","construction.html","cummins-category.html","cummins-engine.html","cummins.html","fleetguard.html","galaxy.html","holset.html","index.html","industrial.html","kubota.html","marine.html","merlo.html","mining.html","mizou.html","newholland.html","power-generation.html","sangdo.html","sinoboom.html","sps.html","sure-filter.html","valvoline.html","woosung.html","yanmar.html"]);
  const sectionPages = new Set(['power-generation.html','construction.html','mining.html','agriculture.html','marine.html','industrial.html']);
  const parents = {
    'cummins.html':['cummins-category.html','Cummins Menu'],
    'cummins-engine.html':['cummins-category.html','Cummins Menu'],
    'sangdo.html':['Altrak-Hydraulic.html','Hydraulic Attachments'],
    'sps.html':['Altrak-Hydraulic.html','Hydraulic Attachments'],
    'woosung.html':['Altrak-Hydraulic.html','Hydraulic Attachments'],
    'branches.html':['index.html#network','Our Network']
  };
  const [parentPath,parentName] = parents[file] || (sectionPages.has(file) ? ['index.html#products','Our Products'] : ['index.html#brands','Our Brands']);
  const parent = new URL(parentPath, root);
  function safePrevious(raw) {
    if (!raw) return null;
    try {
      const url = new URL(raw);
      if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return null;
      const relative = url.pathname.slice(root.pathname.length);
      if (relative === '') { url.pathname = home.pathname; }
      else if (!known.has(relative)) return null;
      if (url.pathname === location.pathname) return null;
      return url;
    } catch { return null; }
  }
  const ref = safePrevious(document.referrer);
  const previous = ref || parent;
  const nav = document.createElement('div');
  nav.className = 'altrak-return-nav';
  nav.setAttribute('role','navigation');
  nav.setAttribute('aria-label','Return navigation');
  const makeLink = (label,url,style) => {
    const a = document.createElement('a');
    a.className = 'altrak-return-link '+style;
    a.href = url.href;
    a.textContent = label;
    nav.append(a);
    return a;
  };
  const back = makeLink(ref ? '← Back to Previous Page' : '← Back to '+parentName, previous, 'altrak-return-back');
  // Only use browser history for a known internal navigation in this tab.
  back.addEventListener('click', event => {
    if (!ref || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const navigation = performance.getEntriesByType('navigation')[0];
    if (navigation?.type === 'navigate' && history.length > 1) {
      event.preventDefault();
      history.back();
    }
  });
  // Keep an explicit parent link when the visitor came from another catalog or segment.
  // An index referrer may omit its fragment; the parent anchor still offers a direct section link.
  if (ref && ref.href !== parent.href) makeLink('↖ '+parentName, parent, 'altrak-return-parent');
  makeLink('⌂ Home', home, 'altrak-return-home');
  existing.replaceWith(nav);
})();

/* Shared static product search, filter and pagination. Dynamic engine catalog keeps its own renderer. */
(() => {
  const placeholder = 'assets/image-unavailable.svg';
  function fallback(img) {
    if (img.dataset.fallbackSrc && !img.dataset.familyFallbackApplied) {
      const candidate = new URL(img.dataset.fallbackSrc, location.href);
      if (candidate.origin === location.origin && candidate.pathname.startsWith(new URL("assets/", location.href).pathname) && candidate.href !== img.src) {
        img.dataset.familyFallbackApplied = "true";
        img.alt = "Representative Cummins brochure image; model-specific image unavailable";
        const caption = img.closest(".product-card")?.querySelector(".g-small,.altrak-small");
        if (caption) caption.textContent = "Representative Cummins brochure image; model-specific image not available.";
        img.src = candidate.href;
        return;
      }
    }
    if (img.dataset.fallbackApplied || img.getAttribute('src') === placeholder) return;
    img.dataset.fallbackApplied = 'true';
    img.removeAttribute('onerror');
    img.src = placeholder;
    img.classList.add('altrak-missing-image');
    img.alt = (img.alt || 'Product') + ' — image unavailable';
  }
  document.addEventListener('error', e => { if(e.target instanceof HTMLImageElement) fallback(e.target); }, true);
  document.querySelectorAll('img').forEach(img => {if(img.complete && !img.naturalWidth && img.getAttribute('src')) fallback(img);});
  // Restore original assets automatically when uploaded to their documented path.
  document.querySelectorAll('img[data-original-src]').forEach(img=>{ if(img.dataset.originalSrc){img.removeAttribute('onerror');img.addEventListener('error',()=>{if(img.getAttribute('src')!==placeholder){img.src=placeholder;}},{once:true});img.src=img.dataset.originalSrc;} });
  document.querySelectorAll('a[data-brochure]').forEach(async a=>{try{const response=await fetch(a.dataset.brochure,{method:'HEAD'});if(response.ok && /application\/pdf|octet-stream/i.test(response.headers.get('content-type')||'')){a.href=a.dataset.brochure;a.textContent=a.dataset.label||'Download Brochure ↓';a.setAttribute('download','');}}catch(e){}});
  const footer=document.querySelector('.altrak-footer');
  if(footer){
    const cols=footer.querySelector('.altrak-footer-grid');
    if(cols){
      const template=document.createElement('template');
      template.innerHTML="<div class=\"altrak-premium-main\"><div class=\"altrak-premium-top\"><a class=\"altrak-premium-brand\" href=\"index.html\" aria-label=\"Altrak 1978 home\"><img class=\"altrak-compact-logo\" src=\"assets/AL-78-Logo-terevisi.png.png\" alt=\"Altrak 1978\" width=\"158\" height=\"54\" loading=\"lazy\" decoding=\"async\"></a><div class=\"altrak-premium-tagline\"><img src=\"assets/your-total-partner.webp\" alt=\"Your Total Partner\" width=\"2048\" height=\"162\" loading=\"lazy\" decoding=\"async\"></div></div><div class=\"altrak-premium-details\"><address class=\"altrak-premium-office\"><strong>Head Office</strong><span>Jl. RC Veteran No. 4 Bintaro,<br>Jakarta Selatan 12330, Indonesia</span><a class=\"altrak-premium-directions\" href=\"https://www.google.com/maps/search/?api=1&amp;query=PT%20Altrak%201978%20Head%20Office%20Jakarta%2C%20Jl.%20RC%20Veteran%20No.%204%2C%20Bintaro%2C%20Jakarta%20Selatan%2C%20Indonesia\" target=\"_blank\" rel=\"noopener noreferrer\">Get Directions ↗</a></address><div class=\"altrak-premium-contact\"><strong>Contact</strong><span><a href=\"tel:+62217361978\">(021) 7361978</a></span><a class=\"altrak-premium-wa\" href=\"https://wa.me/message/543J77HPBZC6M1\" target=\"_blank\" rel=\"noopener noreferrer\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.8A8.5 8.5 0 1 1 20.5 11.8Z\"/><path d=\"M8.1 7.8c-.6.4-.8 1.4-.3 2.5 1.2 2.5 3.1 4.3 5.5 5.1 1 .3 2 .1 2.5-.7l.4-.8-2.6-1.4-.9 1c-1.5-.6-2.7-1.7-3.3-3.2l.8-.9-1.1-2.3Z\"/></svg> WhatsApp ↗</a></div><div class=\"altrak-premium-connect\"><strong>Connect With Us</strong><div class=\"altrak-compact-social-icons\" role=\"group\" aria-label=\"Altrak 1978 social media\"><a href=\"https://www.linkedin.com/company/altrak1978\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"LinkedIn\" title=\"LinkedIn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"currentColor\" d=\"M5 3.5h14a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Zm2 6v8h2.5v-8H7Zm1.25-3.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM11 9.5v8h2.5v-4.4c0-1.1.4-1.9 1.5-1.9s1.5.8 1.5 1.9v4.4H19v-4.9c0-2.1-1-3.3-2.8-3.3-1.2 0-2 .5-2.7 1.3V9.5H11Z\" fill-rule=\"evenodd\"/></svg></a><a href=\"https://www.instagram.com/altrak1978\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram\" title=\"Instagram\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"4.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"17.5\" cy=\"6.7\" r=\"1.25\" fill=\"currentColor\"/></svg></a><a href=\"https://www.youtube.com/channel/UCm5XqhMqd4wJzTuLvHyOKXw\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"YouTube\" title=\"YouTube\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M22 7.1a3 3 0 0 0-2.1-2.2C18 4.4 12 4.4 12 4.4s-6 0-7.9.5A3 3 0 0 0 2 7.1a31 31 0 0 0 0 9.8 3 3 0 0 0 2.1 2.2c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 0-9.8ZM10 8.4v7.2l6-3.6-6-3.6Z\"/></svg></a><a href=\"https://www.facebook.com/ptaltrak1978\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Facebook\" title=\"Facebook\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"currentColor\" d=\"M22 12a10 10 0 1 0-11.6 9.9v-7h-2.5V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z\"/></svg></a><a href=\"https://www.tiktok.com/@altrak1978.official\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"TikTok\" title=\"TikTok\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\"><path fill=\"currentColor\" d=\"M14.2 2h3.4c.2 2.2 1.5 4.1 4.4 4.5V10a8.3 8.3 0 0 1-4.4-1.4v7.1a6.3 6.3 0 1 1-6.3-6.3c.4 0 .8 0 1.1.1V13a3 3 0 1 0 1.8 2.7V2Z\"/></svg></a></div></div></div></div>";
      cols.replaceWith(template.content);
      footer.classList.add('altrak-compact-footer','altrak-premium-footer');
      const bottom=footer.querySelector('.altrak-footer-bottom,.altrak-footer-copy,.footer-bottom');
      if(bottom&&!bottom.querySelector('.altrak-premium-official')){
        const copyright=document.createElement('span');
        copyright.textContent=bottom.textContent.trim();
        const link=document.createElement('a');
        link.className='altrak-premium-official';
        link.href='https://www.altrak1978.co.id';
        link.target='_blank';
        link.rel='noopener noreferrer';
        link.textContent='Official Website ↗';
        bottom.replaceChildren(copyright,link);
      }
    }
    const wa=document.createElement('a');wa.className='altrak-floating-wa';wa.href='https://wa.me/message/543J77HPBZC6M1';wa.target='_blank';wa.rel='noopener noreferrer';wa.textContent='WhatsApp';wa.setAttribute('aria-label','Chat with Altrak 1978 on WhatsApp');document.body.append(wa);
  }
  if (document.body.dataset.catalog !== 'static') return;
  const grid = document.querySelector('.product-grid, .catalog .grid');
  if (!grid) return;
  const cards = Array.from(grid.children).filter(card => card.matches('.product-card,.card'));
  if (!cards.length) return;
  const search = document.querySelector('#productSearch,#search');
  const filters = [...document.querySelectorAll('[data-filter].filter-btn,[data-filter].filter')];
  const count = document.querySelector('#productCount,#count');
  const empty = document.querySelector('#noResults,#noResult,#empty');
  let pagination = document.querySelector('#pagination,.pagination');
  if (!pagination) {pagination=document.createElement('div');pagination.className='pagination';grid.after(pagination);}
  pagination.classList.add('altrak-page-nav');pagination.setAttribute('role','group');pagination.setAttribute('aria-label','Product pages');
  if (count) count.setAttribute('aria-live','polite');
  if (search && !search.getAttribute('aria-label')) search.setAttribute('aria-label','Search products');
  let page=1,active=filters.find(b=>b.classList.contains('active'))?.dataset.filter||'all';
  const size=6;
  function render(){
    const q=(search?.value||'').trim().toLowerCase();
    const filtered=cards.filter(c=>((c.dataset.name||'')+' '+c.textContent).toLowerCase().includes(q)&&(active==='all'||[c.dataset.category,c.dataset.series].includes(active)));
    const pages=Math.max(1,Math.ceil(filtered.length/size));page=Math.min(Math.max(1,page),pages);
    const visible=new Set(filtered.slice((page-1)*size,page*size));
    cards.forEach(c=>{c.hidden=!visible.has(c);c.style.removeProperty('display');});
    if(count) count.textContent=filtered.length+(filtered.length===1?' Product':' Products');
    if(empty){empty.hidden=filtered.length!==0;empty.style.display=filtered.length?'none':'block';}
    pagination.replaceChildren();pagination.hidden=pages<=1;
    function add(label,target,disabled=false,current=false){
      const b=document.createElement('button');b.type='button';b.className='page-btn'+(current?' active':'');b.textContent=label;b.disabled=disabled;if(/^\d+$/.test(String(label))){b.dataset.near=String(Number(label)>=Math.max(1,Math.min(page-1,pages-2))&&Number(label)<=Math.max(1,Math.min(page-1,pages-2))+2);b.setAttribute("aria-label","Page "+label)}else b.setAttribute("aria-label",label==="‹"?"Previous page":"Next page");
      if(current)b.setAttribute('aria-current','page');if(label==='‹')b.setAttribute('aria-label','Previous page');if(label==='›')b.setAttribute('aria-label','Next page');
      b.addEventListener('click',()=>{page=target;render();grid.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});pagination.querySelector('[aria-current="page"]')?.focus({preventScroll:true});});pagination.append(b);
    }
    if(pages>1){add('‹',page-1,page===1);for(let i=1;i<=pages;i++)add(String(i),i,false,i===page);add('›',page+1,page===pages);const info=document.createElement('span');info.className='page-info';info.setAttribute('aria-live','polite');info.textContent='Page '+page+' of '+pages;pagination.append(info);}
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));
  }
  search?.addEventListener('input',()=>{page=1;render();});
  filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.classList.toggle('active',x===b));active=b.dataset.filter;page=1;render();}));
  render();
})();


/* Shared model comparison for static and dynamically rendered catalogs. */
(() => {
  if (document.querySelector('#gCompare')) return; // Preserve the dedicated Cummins genset comparison.
  const file=location.pathname.split('/').pop();
  const dynamic=file==='cummins-engine.html'||Boolean(document.body.dataset.segment);
  const grid=document.querySelector('#segmentGrid,.product-grid,.catalog .grid');
  if(!grid) return;
  const cardSelector='article.product-card,article.card,.product-card';
  const initial=[...grid.children].filter(c=>c.matches(cardSelector));
  if(!dynamic&&initial.length<2) return;
  const selected=new Map(), records=new WeakMap(), controls=new WeakMap();
  const clean=s=>(s||'').replace(/\s+/g,' ').trim();
  const el=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n};
  const txt=(node,selector)=>clean(node.querySelector(selector)?.textContent);
  const toolbar=el('section','altrak-compare-toolbar');
  toolbar.setAttribute('aria-label','Product comparison');
  const intro=el('div','altrak-compare-intro');
  intro.append(el('strong','','Compare Products'),el('p','','Select up to 3 products to compare available specifications side by side.'));
  const counter=el('span','altrak-compare-count','0 of 3 selected');counter.setAttribute('role','status');
  const actions=el('div','altrak-compare-actions');
  function button(label,cls){const b=el('button',cls,label);b.type='button';return b}
  const compare=button('Compare (0/3)','altrak-compare-primary'),clear=button('Clear selection','altrak-compare-secondary');
  compare.disabled=true;clear.disabled=true;
  actions.append(counter,compare,clear);
  const picks=el('div','altrak-compare-picks');picks.hidden=true;
  toolbar.append(intro,actions,picks);
  const panel=el('section','altrak-compare-panel');panel.hidden=true;panel.setAttribute('aria-label','Selected product specifications');
  const heading=el('div','altrak-compare-panel-heading');
  const h=el('h2','','Product Comparison');h.tabIndex=-1;
  const close=button('Close comparison ×','altrak-compare-secondary');
  heading.append(h,close);
  const note=el('p','altrak-compare-note','Only specifications available in the existing catalog are shown. Not specified means the value is not listed. Ratings, units and test conditions may differ; confirm suitability before selection.');
  const tableWrap=el('div','altrak-compare-table');tableWrap.tabIndex=0;tableWrap.setAttribute('role','region');tableWrap.setAttribute('aria-label','Scrollable specification comparison table');
  panel.append(heading,note,tableWrap);grid.before(toolbar,panel);
  const brandNames={'newholland.html':'New Holland','case.html':'CASE','caseih.html':'CASE IH','yanmar.html':'Yanmar','merlo.html':'Merlo','alteq78.html':'ALTEQ78','mizou.html':'Mizou','ashna.html':'ASHNA','kubota.html':'Kubota','sinoboom.html':'Sinoboom','ciptatech.html':'Ciptatech','altrak-power-lighting.html':'AL Power Lighting','altrak-power-rent.html':'AL Power Rent','sangdo.html':'Sangdo','sps.html':'SPS','woosung.html':'Woosung','cummins-engine.html':'Cummins','fleetguard.html':'Fleetguard','valvoline.html':'Valvoline','sure-filter.html':'Sure Filter'};
  function read(card,index){
    const name=txt(card,'.product-name,h2,h3');if(!name||/^product name$/i.test(name))return null;
    const brand=txt(card,'.segment-brand,.product-brand,.g-brand')||brandNames[file]||'';
    const category=txt(card,'.segment-type,.product-category,.section-label,.g-range')||clean(card.dataset.category).replace(/-/g,' ');
    const series=clean(card.dataset.series);
    const specs=new Map();
    function add(label,value){
      label=clean(label).replace(/:$/,'');value=clean(value);if(!label||!value)return;
      const key=label.toLowerCase();
      if(specs.has(key)){const old=specs.get(key);if(old.value!==value&&!old.value.split(' / ').includes(value))old.value+=' / '+value}
      else specs.set(key,{label,value});
    }
    for(const row of card.querySelectorAll('.spec-row,.spec-item,.altrak-specs > div,.spec > div')){
      add(txt(row,'.spec-label,dt,span'),txt(row,'.spec-value,dd,b,strong'));
    }
    for(const dt of card.querySelectorAll('dt')){
      if(dt.nextElementSibling?.matches('dd'))add(dt.textContent,dt.nextElementSibling.textContent);
    }
    const output=card.querySelector('.product-spec strong');
    if(output){const p=output.closest('.product-spec');const prefix=clean(p.textContent.replace(output.textContent,''));add(prefix||'Output Power',output.textContent)}
    const capacity=txt(card,'.product-capacity');if(capacity)add('Capacity',capacity);
    const grade=txt(card,'.product-grade');if(grade)add('Grade',grade);
    const pack=card.querySelector('.pack-size');if(pack){const label=txt(pack,'strong');add(label||'Pack sizes',clean(pack.textContent.replace(label,'')))}
    const features=[...card.querySelectorAll('.feature-list li')].map(x=>clean(x.textContent)).filter(Boolean);if(features.length)add('Key Features',features.join(' • '));
    const description=txt(card,'.product-description')||(!specs.size?txt(card,'.product-content > p:not(.section-label):not(.altrak-small):not(.g-small),.info > p'):'');
    if(description)add('Description',description);
    const catalogNote=txt(card,'.altrak-small');if(catalogNote)add('Catalog note',catalogNote);
    const key=JSON.stringify([name,brand,category,series,card.dataset.id||'',card.dataset.name||'',Array.from(specs.entries()) , dynamic?'':index]);
    return {key,name,brand,category,series,specs};
  }
  function label(p){return [p.brand,p.name].filter(Boolean).join(' ')+(p.series?' · '+p.series:'')}
  function update(){
    compare.textContent='Compare ('+selected.size+'/3)';compare.disabled=selected.size<2;clear.disabled=!selected.size;
    counter.textContent=selected.size+' of 3 selected';
    picks.replaceChildren();picks.hidden=!selected.size;
    for(const p of selected.values()){
      const b=button(label(p)+' ×','altrak-compare-chip');
      b.setAttribute('aria-label','Remove '+label(p)+' from comparison');
      b.addEventListener('click',()=>{selected.delete(p.key);update()});picks.append(b);
    }
    for(const card of grid.children){
      const p=records.get(card),input=controls.get(card);if(!p||!input)continue;
      input.checked=selected.has(p.key);input.disabled=selected.size>=3&&!input.checked;
    }
    if(!panel.hidden){if(selected.size<2)panel.hidden=true;else draw()}
  }
  function draw(){
    const items=[...selected.values()];if(items.length<2)return;
    const t=el('table',''),thead=el('thead'),r=el('tr');
    function header(row,value,scope){const th=el('th','',value);th.scope=scope;row.append(th)}
    header(r,'Specification','col');items.forEach(p=>header(r,label(p),'col'));thead.append(r);t.append(thead);
    const body=el('tbody');
    function row(name,values){if(!values.some(Boolean))return;const tr=el('tr');header(tr,name,'row');values.forEach(v=>tr.append(el('td','',v||'Not specified')));body.append(tr)}
    row('Product type',items.map(p=>p.category));row('Series',items.map(p=>p.series));
    const union=new Map();for(const p of items)for(const [key,s] of p.specs)if(!union.has(key))union.set(key,s.label);
    for(const [key,name] of union)row(name,items.map(p=>p.specs.get(key)?.value));
    t.append(body);tableWrap.replaceChildren(t);
    note.textContent=union.size?'Only specifications available in the existing catalog are shown. Not specified means the value is not listed. Ratings, units and test conditions may differ; confirm suitability before selection.':'The catalog currently lists product names or types only. Model-specific technical specifications are not available for comparison.';
  }
  function scan(){
    let changed=false;
    [...grid.children].filter(c=>c.matches(cardSelector)).forEach((card,index)=>{
      if(records.has(card))return;
      const p=read(card,index);if(!p)return;
      records.set(card,p);
      const content=card.querySelector('.product-content,.info')||card;
      const l=el('label','altrak-compare-choice'),input=el('input');input.type='checkbox';input.setAttribute('aria-label','Add '+label(p)+' to comparison');
      l.append(input,el('span','','Add to compare'));content.append(l);controls.set(card,input);
      input.addEventListener('change',()=>{if(input.checked&&selected.size<3)selected.set(p.key,p);else if(!input.checked)selected.delete(p.key);update()});
      changed=true;
    });
    if(changed)update();
  }
  compare.addEventListener('click',()=>{if(selected.size<2)return;draw();panel.hidden=false;panel.scrollIntoView({block:'start',behavior:'auto'});h.focus({preventScroll:true})});
  close.addEventListener('click',()=>{panel.hidden=true;compare.focus()});
  clear.addEventListener('click',()=>{selected.clear();panel.hidden=true;update()});
  scan();
  if(dynamic)new MutationObserver(scan).observe(grid,{childList:true});
})();


/* Match homepage mobile controls without replacing the catalog's existing behavior. */
(() => {
  const menu = document.querySelector('.altrak-header .altrak-mobile');
  const summary = menu?.querySelector('summary');
  if (summary) {
    summary.setAttribute('aria-label','Open navigation');
    summary.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    menu.addEventListener('toggle',()=>summary.setAttribute('aria-label',menu.open?'Close navigation':'Open navigation'));
    menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.open=false}));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;summary.focus()}});
    document.addEventListener('pointerdown',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});
  }
  const wa = document.querySelector('.altrak-floating-wa');
  if (wa) {
    wa.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.8A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="M8.1 7.8c-.6.4-.8 1.4-.3 2.5 1.2 2.5 3.1 4.3 5.5 5.1 1 .3 2 .1 2.5-.7l.4-.8-2.6-1.4-.9 1c-1.5-.6-2.7-1.7-3.3-3.2l.8-.9-1.1-2.3Z"/></svg>';
  }
})();

/* Mobile pagination safety net, including nested and older catalog renderers. */
(() => {
  const mobile = window.matchMedia('(max-width: 700px)');
  const selector = '.altrak-page-nav, #pagination, #gPages, #segmentPages, .pagination';
  function sync(nav) {
    const numbers = [...nav.querySelectorAll('button.page-btn')].filter(b => /^\d+$/.test(b.textContent.trim()));
    if (!numbers.length) return;
    const active = numbers.find(b => b.getAttribute('aria-current') === 'page' || b.classList.contains('active'));
    const page = active ? Number(active.textContent.trim()) : 1;
    const total = Math.max(...numbers.map(b => Number(b.textContent.trim())));
    const start = Math.max(1, Math.min(page - 1, total - 2));
    nav.classList.add('altrak-page-nav');
    for (const button of numbers) {
      const n = Number(button.textContent.trim());
      const hide = mobile.matches && (n < start || n > start + 2);
      if (hide) { button.setAttribute('data-mobile-hidden','true'); button.hidden = true; }
      else if (button.hasAttribute('data-mobile-hidden')) { button.removeAttribute('data-mobile-hidden'); button.hidden = false; }
    }
  }
  const update = () => document.querySelectorAll(selector).forEach(sync);
  update();
  if (mobile.addEventListener) mobile.addEventListener('change', update); else if (mobile.addListener) mobile.addListener(update);
  new MutationObserver(records => {
    const affected = new Set();
    for (const record of records) {
      const parent = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      const nav = parent?.closest(selector);
      if (nav) affected.add(nav);
      for (const node of record.addedNodes) if (node.nodeType === 1) {
        if (node.matches(selector)) affected.add(node);
        node.querySelectorAll(selector).forEach(n => affected.add(n));
      }
    }
    affected.forEach(sync);
  }).observe(document.body, {childList:true,subtree:true});
})();
