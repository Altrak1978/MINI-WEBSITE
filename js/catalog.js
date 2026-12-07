/* Shared static product search, filter and pagination. Dynamic engine catalog keeps its own renderer. */
(() => {
  const placeholder = 'assets/image-unavailable.svg';
  function fallback(img) {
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
    const cols=footer.querySelector('.altrak-footer-grid');const last=cols?.lastElementChild?.querySelector('ul');
    if(last){const items=[['Branch Directory','branches.html'],['(021) 7361978','tel:+62217361978'],['WhatsApp','https://wa.me/message/543J77HPBZC6M1']];for(const [name,href] of items){const li=document.createElement('li'),a=document.createElement('a');a.href=href;a.textContent=name;if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}li.append(a);last.append(li)}}
    const socials=[['Instagram','https://www.instagram.com/altrak1978'],['LinkedIn','https://www.linkedin.com/company/altrak1978'],['Facebook','https://www.facebook.com/ptaltrak1978'],['YouTube','https://www.youtube.com/channel/UCm5XqhMqd4wJzTuLvHyOKXw'],['TikTok','https://www.tiktok.com/@altrak1978.official']];const row=document.createElement('div');row.className='altrak-social';for(const [name,href] of socials){const a=document.createElement('a');a.href=href;a.textContent=name;a.target='_blank';a.rel='noopener noreferrer';row.append(a)}cols?.firstElementChild?.append(row);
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
  pagination.setAttribute('role','group');pagination.setAttribute('aria-label','Product pages');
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
      const b=document.createElement('button');b.type='button';b.className='page-btn'+(current?' active':'');b.textContent=label;b.disabled=disabled;
      if(current)b.setAttribute('aria-current','page');if(label==='‹')b.setAttribute('aria-label','Previous page');if(label==='›')b.setAttribute('aria-label','Next page');
      b.addEventListener('click',()=>{page=target;render();grid.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});pagination.querySelector('[aria-current="page"]')?.focus({preventScroll:true});});pagination.append(b);
    }
    if(pages>1){add('‹',page-1,page===1);for(let i=1;i<=pages;i++)add(String(i),i,false,i===page);add('›',page+1,page===pages);const info=document.createElement('span');info.className='page-info';info.textContent='Page '+page+' of '+pages;pagination.append(info);}
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));
  }
  search?.addEventListener('input',()=>{page=1;render();});
  filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.classList.toggle('active',x===b));active=b.dataset.filter;page=1;render();}));
  render();
})();
