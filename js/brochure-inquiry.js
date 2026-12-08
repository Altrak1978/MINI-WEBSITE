(() => {
"use strict";
const endpoint="https://script.google.com/macros/s/AKfycbwP9G_XheEyOBQIkFMmXVJZOXQ3dd1MwRn1CbUUPir4fEmgSiE85_fm_filGkwTD5unyA/exec";
const siteKey="6LcqQ0IuAAAAAAFeYegfuht9-VosF2D4X8Qtfjcn";
const brands={"cummins.html":"Cummins","cummins-engine.html":"Cummins","cummins-category.html":"Cummins","newholland.html":"New Holland","caseih.html":"CASE IH","case.html":"CASE Construction","holset.html":"Holset","kubota.html":"Kubota","yanmar.html":"Yanmar","fleetguard.html":"Fleetguard","sure-filter.html":"Sure Filter","galaxy.html":"Galaxy","valvoline.html":"Valvoline","merlo.html":"Merlo","ashna.html":"Ashna","mizou.html":"Mizou","sangdo.html":"Sangdo","sps.html":"SPS","woosung.html":"Woosung","ciptatech.html":"Ciptatech","sinoboom.html":"Sinoboom","alteq78.html":"ALTEQ78","altrak-power-lighting.html":"Altrak Power Lighting","altrak-power-rent.html":"Altrak Power Rent"};
const brochures={"cummins":"Cummins — Generator Sets Product Range","holset":"Holset — Turbocharger Brochure","galaxy":"Galaxy — Galaxy Primex Catalog","sangdo":"Sangdo — Hydraulic Breaker Brochure","woosung":"Woosung — Product Catalogue","ciptatech":"Ciptatech — Company Brochure","power-rent-300":"Altrak Power Rent — 300 kVA Brochure","power-rent-500":"Altrak Power Rent — 500 kVA Brochure","power-rent-1250":"Altrak Power Rent — 1250 kVA Brochure"};
const page=location.pathname.split("/").pop(),brand=brands[page];
if(!brand||document.querySelector(".bi-section"))return;
const footer=document.querySelector("footer.altrak-footer")||document.querySelector("footer");
if(!footer)return;
const section=document.createElement("section");
section.className="bi-section";section.id="brochure-inquiry";section.setAttribute("aria-labelledby","bi-title");
section.innerHTML=`<div class="bi-shell"><div class="bi-intro"><span class="bi-kicker">CONNECT WITH US</span><h2 id="bi-title" tabindex="-1">Interested in Our Products?</h2><p>Get more information about our products and solutions. Our team is ready to assist you.</p><div class="bi-brand"><span>YOU ARE EXPLORING</span><strong></strong></div><p class="bi-intro-note">Complete the form and our team will follow up on your inquiry.</p></div><div class="bi-inner"><h3>Personal Information</h3><p class="bi-required">All fields marked with * are required.</p><div class="bi-selection" hidden><div><span>YOUR INQUIRY</span><strong class="bi-selection-text"></strong></div><button type="button" class="bi-clear">Clear selection</button></div><form method="post" accept-charset="UTF-8"><input type="hidden" name="brochureId"><input type="hidden" name="sourcePage"><input type="hidden" name="inquiryType"><input type="hidden" name="productModel"><div class="bi-hp" aria-hidden="true"><label>Leave blank<input name="website" tabindex="-1" autocomplete="off"></label></div><div class="bi-grid"><label>First Name *<input name="firstName" autocomplete="given-name" required maxlength="100" placeholder="First Name"></label><label>Last Name *<input name="lastName" autocomplete="family-name" required maxlength="100" placeholder="Last Name"></label><label>Email *<input name="email" type="email" autocomplete="email" required maxlength="254" placeholder="Email"></label><label>Business Phone *<input name="businessPhone" type="tel" autocomplete="tel" required minlength="7" maxlength="40" placeholder="Business Phone"></label><label>Company *<input name="company" autocomplete="organization" required maxlength="200" placeholder="Company"></label><label>Company Address *<input name="companyAddress" autocomplete="street-address" required maxlength="500" placeholder="Company Address"></label></div><div class="bi-captcha" aria-label="CAPTCHA verification"></div><button type="button" class="bi-retry" hidden>Retry verification</button><p class="bi-error" role="alert" hidden></p><p class="bi-note">Your information will be used by PT Altrak 1978 to respond to this request and follow up on your product inquiry. reCAPTCHA is subject to Google's <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener">Terms of Service</a>.</p><button class="bi-submit" type="submit" disabled>Submit Inquiry</button></form></div></div>`;
footer.before(section);
const form=section.querySelector("form"),captcha=section.querySelector(".bi-captcha"),error=section.querySelector(".bi-error"),submit=section.querySelector(".bi-submit"),retry=section.querySelector(".bi-retry"),selection=section.querySelector(".bi-selection");
section.querySelector(".bi-brand strong").textContent=brand;
form.action=endpoint;form.elements.sourcePage.value=page;
let widget,loading,busy=false,submitting=false;
function showError(message){error.textContent=message;error.hidden=!message}
function buttonLabel(){return form.elements.inquiryType.value==="Brochure Download"?"Submit & Download Brochure":"Submit Inquiry"}
function updateButton(){let token="";try{if(widget!==undefined)token=window.grecaptcha.getResponse(widget)}catch{}submit.disabled=submitting||!token;submit.textContent=submitting?"Submitting…":buttonLabel()}
function select(type,model="",id=""){
 form.elements.inquiryType.value=type;form.elements.productModel.value=model.slice(0,200);form.elements.brochureId.value=id;
 selection.hidden=type==="General Inquiry";section.querySelector(".bi-selection-text").textContent=id?brochures[id]:model;
 updateButton();
}
select("General Inquiry");
section.querySelector(".bi-clear").addEventListener("click",()=>select("General Inquiry"));
function loadCaptcha(){
 if(window.grecaptcha?.render)return Promise.resolve();
 if(loading)return loading;
 loading=new Promise((resolve,reject)=>{let timer;const script=document.createElement("script");window.altrakBrochureCaptchaReady=()=>{clearTimeout(timer);resolve()};script.src="https://www.google.com/recaptcha/api.js?onload=altrakBrochureCaptchaReady&render=explicit";script.async=true;script.defer=true;const fail=()=>{clearTimeout(timer);script.remove();loading=undefined;reject(new Error("CAPTCHA unavailable"))};script.onerror=fail;timer=setTimeout(fail,15000);document.head.append(script)});return loading;
}
async function ensureCaptcha(){
 if(widget!==undefined||busy)return;
 busy=true;retry.hidden=true;
 try{await loadCaptcha();widget=window.grecaptcha.render(captcha,{sitekey:siteKey,size:"compact",callback:()=>{showError("");updateButton()},"expired-callback":()=>{showError("Verification expired. Please verify again.");updateButton()},"error-callback":()=>{showError("CAPTCHA could not load. Please retry verification.");retry.hidden=false;updateButton()}});showError("")}
 catch{showError("CAPTCHA could not load. Please retry verification.");retry.hidden=false}
 finally{busy=false;updateButton()}
}
retry.addEventListener("click",()=>{if(widget!==undefined){try{window.grecaptcha.reset(widget);retry.hidden=true;showError("");updateButton()}catch{location.reload()}}else ensureCaptcha()});
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();ensureCaptcha()}},{rootMargin:"300px"});observer.observe(section)}else ensureCaptcha();
form.addEventListener("focusin",ensureCaptcha);
form.addEventListener("submit",event=>{
 if(submitting){event.preventDefault();return}
 let token="";try{if(widget!==undefined)token=window.grecaptcha.getResponse(widget)}catch{}
 if(!token){event.preventDefault();showError("Please complete the CAPTCHA verification.");ensureCaptcha();return}
 if(!/^[0-9+().\s-]{7,40}$/.test(form.elements.businessPhone.value.trim())){event.preventDefault();showError("Please enter a valid business phone number.");form.elements.businessPhone.focus();return}
 submitting=true;updateButton();
});
function jump(){section.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});section.querySelector("#bi-title").focus({preventScroll:true});ensureCaptcha()}
document.addEventListener("click",event=>{
 const link=event.target.closest?.("a");if(!link)return;
 const id=link.dataset.inquiryBrochure;
 if(id&&Object.prototype.hasOwnProperty.call(brochures,id)){event.preventDefault();select("Brochure Download","",id);jump();return}
 let url;try{url=new URL(link.getAttribute("href")||"",location.href)}catch{return}
 if(url.origin!==location.origin||url.pathname.split("/").pop()!=="index.html"||!url.searchParams.has("inquiry"))return;
 const model=(url.searchParams.get("inquiry")||"").trim();
 event.preventDefault();select(model?"Product Inquiry":"General Inquiry",model);jump();
},true);
window.addEventListener("pageshow",event=>{if(event.persisted){submitting=false;if(widget!==undefined){try{window.grecaptcha.reset(widget)}catch{}}updateButton()}});
})();