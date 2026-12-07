"use strict";
(() => {
const config={"power-generation":{"title":"Power Generation","desc":"Reliable power generation, rental power and electrical support for your operations.","hero":"Power Generation.png","sources":[["cummins","Cummins","Generator Sets"],["altrak-power-rent","AL Power Rent","Rental Generators"],["altrak-power-lighting","AL Power Lighting","Lighting Towers"],["ciptatech","Ciptatech","Electrical Solutions",["Electrical Switchboard","Load Bank"]],["kubota","Kubota","Generator Engines",null,"generator"]],"support":["fleetguard","sure-filter","valvoline","holset"]},"construction":{"title":"Construction Equipment","desc":"Earthmoving, lifting, compaction and attachment solutions for construction projects.","hero":"Construction.png","sources":[["case","CASE",null],["yanmar","Yanmar","Excavators"],["merlo","Merlo","Telehandlers"],["sinoboom","Sinoboom","Telehandlers"],["alteq78","ALTEQ78","Equipment"],["sangdo","Sangdo","Hydraulic Breakers"],["sps","SPS","Hydraulic Breakers"],["woosung","Woosung","Vegetation Attachments"],["ciptatech","Ciptatech","Attachments",["Excavator Bucket","Fork","Grabber"]],["altrak-power-lighting","AL Power Lighting","Lighting Towers"],["altrak-power-rent","AL Power Rent","Rental Generators"]],"support":["galaxy","fleetguard","sure-filter","valvoline","holset"]},"mining":{"title":"Mining Equipment","desc":"Heavy equipment, hydraulic attachments and site support for demanding mining operations.","hero":"Mining.png","sources":[["case","CASE",null,["CX380C","CX490","821F","1021F","1121F","1650L","2050M","845 B VHP","865 B VHP","885 B VHP"]],["merlo","Merlo","Material Handling",["P120.10EE"]],["sangdo","Sangdo","Hydraulic Breakers",["SD330","SD440","SD500","SD800","SD330S","SD440S","SD500S","SD800S"]],["sps","SPS","Hydraulic Breakers",["SP140T","SP155T","SP165T"]],["ciptatech","Ciptatech","Attachments",["Excavator Bucket"]],["altrak-power-lighting","AL Power Lighting","Lighting Towers"],["altrak-power-rent","AL Power Rent","Rental Generators"]],"support":["galaxy","fleetguard","sure-filter","valvoline","holset"],"note":"Cummins mining engine range: model-specific mining configurations are not yet listed in the current catalog. Mining engine model details will be added after verification."},"agriculture":{"title":"Agriculture & Plantation","desc":"Tractors, harvesters, forestry and plantation equipment for productive agricultural operations.","hero":"Agriculture.png","sources":[["newholland","New Holland","Tractors"],["caseih","CASE IH","Sugarcane Harvesters"],["mizou","Mizou","Plantation Equipment"],["ashna","ASHNA","Harvesters"],["merlo","Merlo","Telehandlers"],["case","CASE","Forestry Excavators",["CX130C / Forestry","CX210C / Forestry"]],["ciptatech","Ciptatech","Agricultural Attachments",["Disc Plough","Grabber","Fork","Tipping Trailer","Canopy Frame"]],["woosung","Woosung","Vegetation Attachments"],["kubota","Kubota","Diesel Engines (application dependent)",null,"industrial"]],"support":["galaxy","fleetguard","sure-filter","valvoline","holset"]},"marine":{"title":"Marine","desc":"Cummins propulsion and auxiliary engines for marine applications.","hero":"Marine Engine.png","sources":[["cummins-engine","Cummins","Marine Engines",null,"marine"]],"support":["fleetguard","sure-filter","valvoline","holset"]},"industrial":{"title":"Industrial","desc":"Industrial engines, powerpacks, fire pump engines, electrical panels and material handling solutions.","hero":"Industrial.png","sources":[["cummins-engine","Cummins","Industrial Engines",null,"industrial"],["kubota","Kubota","Vertical Diesel Engines",null,"industrial"],["merlo","Merlo","Telehandlers"],["sinoboom","Sinoboom","Telehandlers"],["ciptatech","Ciptatech","Electrical & Fabrication",["Electrical Switchboard","Load Bank","Trailer Bonnet / Chassis","Fork","Grabber","Canopy Frame"]],["altrak-power-rent","AL Power Rent","Rental Generators"]],"support":["galaxy","fleetguard","sure-filter","valvoline","holset"]}};
const segment=config[document.body.dataset.segment];
if(!segment)return;
const grid=document.getElementById("segmentGrid"),status=document.getElementById("segmentStatus"),search=document.getElementById("segmentSearch"),brandFilter=document.getElementById("segmentBrand"),categoryFilter=document.getElementById("segmentCategory"),pagesEl=document.getElementById("segmentPages"),errorsEl=document.getElementById("segmentErrors");
const clean=x=>(x||"").replace(/\s+/g," ").trim();
const txt=(e,sel)=>clean(e.querySelector(sel)?.textContent);
const titleCase=s=>s.replace(/-/g," ").replace(/\b\w/g,m=>m.toUpperCase());
const element=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const allowed=(arr,name)=>!arr||arr.includes(name);
const cache=new Map();
function source(file){if(!cache.has(file))cache.set(file,fetch(file+".html").then(r=>{if(!r.ok)throw Error(r.status);return r.text()}));return cache.get(file)}
function localAsset(path){if(!path)return "";try{const u=new URL(path,location.href);const root=new URL("assets/",location.href);return u.origin===root.origin&&u.pathname.startsWith(root.pathname)?u.href:""}catch{return ""}}
function categoryFor(file,cat,label,group,name){
 if(file==="case")return label||titleCase(cat);
 if(file==="woosung")return titleCase(cat);
 if(file==="mizou")return titleCase(cat);
 if(file==="alteq78")return name.includes("BL95")?"Backhoe Loader":name.includes("EX20")?"Excavator":group||"Equipment";
 return group||label||titleCase(cat)||"Equipment";
}
function parseEngine(raw,brand,mode){
 const models=[];const re=/\{\s*model:\s*"([^"]+)"\s*,\s*category:\s*"([^"]+)"\s*,\s*categoryName:\s*"([^"]+)"\s*,\s*power:\s*"([^"]+)"\s*\}/g;let m;
 while((m=re.exec(raw))){const [_,name,cat,label,power]=m;const marine=cat.startsWith("marine-");if((mode==="marine")!==marine)continue;models.push({name,brand,category:label,specs:[["Output Power",power]],file:"cummins-engine",image:"",desc:"",key:name+"|"+cat+"|"+power})}
 if(!models.length)throw Error("Engine data not found");
 return models;
}
async function loadSource(entry){
 const [file,brand,group,only,mode]=entry,raw=await source(file);
 if(file==="cummins-engine")return parseEngine(raw,brand,mode);
 const d=new DOMParser().parseFromString(raw,"text/html"),items=[];
 for(const card of d.querySelectorAll("article.product-card,article.card")){
  const name=txt(card,".product-name,h2,h3");if(!name||/^product name$/i.test(name)||!allowed(only,name))continue;
  const cat=card.dataset.category||"";if(mode&&cat!==mode)continue;
  const label=txt(card,".product-category"),category=categoryFor(file,cat,label,group,name);
  const img=card.querySelector(".product-image img,.photo img"),svg=card.querySelector(".product-image svg");
  const sourceImage=img?.dataset.originalSrc||img?.getAttribute("src")||"";
  const officialCumminsImages=new Set(["https://www.cummins.com/sites/default/files/styles/product_display/public/2022-10/x25-generator-product-enclosed.jpg?itok=gFrX7ln7","https://www.cummins.com/sites/default/files/styles/product_display/public/2022-10/x33-generator-product-enclosed.jpg?itok=DRFNl7BS","https://www.cummins.com/sites/default/files/styles/product_display/public/2023-01/generator-qsb7-product.jpg?itok=5RxIfM6O","https://www.cummins.com/sites/default/files/styles/product_display/public/2023-01/generator-qsl9-product.jpg?itok=JkQCYFwm","https://www.cummins.com/sites/default/files/styles/product_display/public/2018-09/QSK23-lg.jpg?itok=3-dQSyox","https://www.cummins.com/sites/default/files/styles/product_display/public/2021-03/C2750D5B%20%282%29.jpg?itok=DlxaRLBE","https://www.cummins.com/sites/default/files/styles/product_display/public/2018-09/qsk78.jpg?itok=lEotO0si","https://www.cummins.com/sites/default/files/styles/product_display/public/2021-11/qsk95_700x700.jpg?itok=AUoSkcZS"]);
  const image=file==="cummins"&&officialCumminsImages.has(sourceImage)?sourceImage:localAsset(sourceImage);
  const fallbackImage=file==="cummins"?localAsset(img?.dataset.fallbackSrc):"";
  const specs=[];
  for(const el of card.querySelectorAll(".spec-item,.spec-row,.altrak-specs > div,.spec > div")){
   const k=txt(el,".spec-label,dt,span"),v=txt(el,".spec-value,dd,b,strong");if(k&&v)specs.push([k,v]);
  }
  const cap=txt(card,".product-capacity");if(cap)specs.unshift(["Capacity",cap]);
  const note=txt(card,".altrak-small,.g-small");
  const svgImage=svg?.querySelector("image");const vector=svgImage?{url:localAsset(svgImage.getAttribute("href")||svgImage.getAttribute("xlink:href")),viewBox:svg.getAttribute("viewBox"),width:svgImage.getAttribute("width"),height:svgImage.getAttribute("height"),capacity:txt(card,".sangdo-capacity")}:null;
  items.push({name,brand,category,specs,file,image,fallbackImage,vector,desc:note,key:name+"|"+cat+"|"+(card.dataset.series||"")+"|"+(card.dataset.id||"")});
 }
 if(file==="ciptatech"&&allowed(only,"Electrical Switchboard")){const el=d.querySelector("#electrical");if(el)items.push({name:"Electrical Switchboard",brand,category:"Electrical Switchboards",specs:[],file,image:localAsset(el.querySelector("img")?.getAttribute("src")),desc:txt(el,".altrak-showcase p"),anchor:"#electrical",key:"Electrical Switchboard"});}
 if(!items.length)throw Error("No matching models found");
 return items;
}
function makeCard(p){
 const card=element("article","product-card"),visual=element("div","product-image");
 if(p.vector?.url){const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),im=document.createElementNS(ns,"image");svg.setAttribute("viewBox",p.vector.viewBox||"0 0 100 100");svg.setAttribute("role","img");svg.setAttribute("aria-label",p.name+" representative type image");im.setAttribute("href",p.vector.url);im.setAttribute("width",p.vector.width||"100");im.setAttribute("height",p.vector.height||"100");svg.append(im);visual.append(svg);if(p.vector.capacity)visual.append(element("span","capacity",p.vector.capacity))}
 else if(p.image&&!p.image.endsWith("/image-unavailable.svg")){const img=element("img");img.src=p.image;img.alt=p.brand+" "+p.name;img.loading="lazy";img.decoding="async";if(p.fallbackImage){img.dataset.fallbackSrc=p.fallbackImage;img.referrerPolicy="no-referrer";img.alt="Representative Cummins generator set";}else{img.addEventListener("error",()=>visual.replaceChildren(element("span","segment-unavailable","Product image not yet available")),{once:true});}visual.append(img)}
 else visual.append(element("span","segment-unavailable","Product image not yet available"));
 const body=element("div","product-content");body.append(element("div","segment-brand",p.brand),element("div","segment-type",p.category),element("h2","product-name",p.name));
 if(p.specs.length){const dl=element("dl","altrak-specs");function row(k,v){const div=element("div");div.append(element("dt","",k),element("dd","",v));return div}p.specs.slice(0,3).forEach(([k,v])=>dl.append(row(k,v)));body.append(dl);if(p.specs.length>3){const details=element("details"),rest=element("dl","altrak-specs");details.append(element("summary","","More specifications"));p.specs.slice(3).forEach(([k,v])=>rest.append(row(k,v)));details.append(rest);body.append(details)}}
 if(p.desc)body.append(element("p","altrak-small",p.desc));
 const link=element("a","product-link","View brand catalog →");link.href=p.file+".html"+(p.anchor||"");body.append(link);card.append(visual,body);return card;
}
let products=[],page=1;const size=12;
function render(){const q=search.value.trim().toLowerCase(),b=brandFilter.value,c=categoryFilter.value;const all=products.filter(p=>(!b||p.brand===b)&&(!c||p.category===c)&&[p.brand,p.category,p.name,...p.specs.flat()].join(" ").toLowerCase().includes(q));const pages=Math.max(1,Math.ceil(all.length/size));page=Math.min(page,pages);status.textContent=all.length+" "+(all.length===1?"product":"products");grid.replaceChildren(...all.slice((page-1)*size,page*size).map(makeCard));if(!all.length)grid.append(element("p","segment-note","No matching products. Try a different filter."));pagesEl.replaceChildren();pagesEl.hidden=pages<=1;
 const add=(label,target,disabled,current)=>{const btn=element("button","page-btn",label);btn.type="button";btn.disabled=disabled;if(current)btn.setAttribute("aria-current","page");btn.addEventListener("click",()=>{page=target;render();status.scrollIntoView({block:"start"});});pagesEl.append(btn)};
 if(pages>1){add("Previous",page-1,page===1,false);for(let i=1;i<=pages;i++)add(String(i),i,false,page===i);add("Next",page+1,page===pages,false)}
}
function options(select,values){for(const v of [...new Set(values)].sort()){const op=element("option","",v);op.value=v;select.append(op)}}
Promise.allSettled(segment.sources.map(loadSource)).then(results=>{
 const seen=new Set(),failed=[];results.forEach((result,i)=>{if(result.status==="fulfilled"){for(const p of result.value){const k=p.brand+"|"+p.key;if(!seen.has(k)){seen.add(k);products.push(p)}}}else failed.push(segment.sources[i][1])});
 if(failed.length){errorsEl.hidden=false;errorsEl.textContent="Some product sources could not be loaded: "+[...new Set(failed)].join(", ")+". Use the brand catalog links below to browse those products."}
 options(brandFilter,products.map(p=>p.brand));options(categoryFilter,products.map(p=>p.category));[search,brandFilter,categoryFilter].forEach(e=>e.disabled=false);render();
});
search.addEventListener("input",()=>{page=1;render()});for(const e of [brandFilter,categoryFilter])e.addEventListener("change",()=>{page=1;render()});
})();