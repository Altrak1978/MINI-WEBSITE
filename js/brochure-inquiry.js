(() => {
"use strict";
const endpoint="https://script.google.com/macros/s/AKfycbwP9G_XheEyOBQIkFMmXVJZOXQ3dd1MwRn1CbUUPir4fEmgSiE85_fm_filGkwTD5unyA/exec";
const siteKey="6LcqQ0IuAAAAAAFeYegfuht9-VosF2D4X8Qtfjcn";
const brochures={"cummins":"Cummins — Generator Sets Product Range","holset":"Holset — Turbocharger Brochure","galaxy":"Galaxy — Galaxy Primex Catalog","sangdo":"Sangdo — Hydraulic Breaker Brochure","woosung":"Woosung — Product Catalogue","ciptatech":"Ciptatech — Company Brochure","power-rent-300":"Altrak Power Rent — 300 kVA Brochure","power-rent-500":"Altrak Power Rent — 500 kVA Brochure","power-rent-1250":"Altrak Power Rent — 1250 kVA Brochure"};
let dialog,form,captcha,error,submit,widget,loading,previous;
function init(){
 if(dialog)return;
 dialog=document.createElement("dialog");dialog.className="bi-dialog";dialog.id="brochure-inquiry";dialog.setAttribute("aria-labelledby","bi-title");
 dialog.innerHTML=`<div class="bi-inner"><div class="bi-heading"><div><h2 id="bi-title">Personal Information</h2><p>Please complete your information to download the product brochure.</p></div><button class="bi-close" type="button" aria-label="Close inquiry form">×</button></div><div class="bi-product" id="bi-product"></div><form method="post" accept-charset="UTF-8"><input type="hidden" name="brochureId"><input type="hidden" name="sourcePage"><div class="bi-hp" aria-hidden="true"><label>Leave blank<input name="website" tabindex="-1" autocomplete="off"></label></div><div class="bi-grid"><label>First Name *<input name="firstName" autocomplete="given-name" required maxlength="100" placeholder="First Name"></label><label>Last Name *<input name="lastName" autocomplete="family-name" required maxlength="100" placeholder="Last Name"></label><label>Email *<input name="email" type="email" autocomplete="email" required maxlength="254" placeholder="Email"></label><label>Business Phone *<input name="businessPhone" type="tel" autocomplete="tel" required minlength="7" maxlength="40" placeholder="Business Phone"></label><label>Company *<input name="company" autocomplete="organization" required maxlength="200" placeholder="Company"></label><label>Company Address *<input name="companyAddress" autocomplete="street-address" required maxlength="500" placeholder="Company Address"></label></div><p class="bi-note">Your information will be used by PT Altrak 1978 to process this brochure request and follow up on your product inquiry. reCAPTCHA is subject to Google's <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener">Terms of Service</a>.</p><div class="bi-captcha"></div><p class="bi-error" role="alert" hidden></p><button class="bi-submit" type="submit" disabled>Submit &amp; Download Brochure</button></form></div>`;
 document.body.append(dialog);form=dialog.querySelector("form");form.action=endpoint;captcha=dialog.querySelector(".bi-captcha");error=dialog.querySelector(".bi-error");submit=dialog.querySelector(".bi-submit");
 dialog.querySelector(".bi-close").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("close",()=>{resetCaptcha();previous?.focus()});
 form.addEventListener("submit",event=>{const token=widget!==undefined&&window.grecaptcha?.getResponse(widget);if(!token){event.preventDefault();showError("Please complete the CAPTCHA verification.");return}if(!/^[0-9+().\\s-]{7,40}$/.test(form.elements.businessPhone.value.trim())){event.preventDefault();showError("Please enter a valid business phone number.");return}submit.disabled=true;submit.textContent="Submitting…"});
}
function showError(message){error.textContent=message;error.hidden=!message}
function resetCaptcha(){if(widget!==undefined&&window.grecaptcha?.reset){try{window.grecaptcha.reset(widget)}catch{}}if(submit){submit.disabled=true;submit.textContent="Submit & Download Brochure"}}
function loadCaptcha(){
 if(window.grecaptcha?.render)return Promise.resolve();
 if(loading)return loading;
 loading=new Promise((resolve,reject)=>{window.altrakBrochureCaptchaReady=resolve;const script=document.createElement("script");script.src="https://www.google.com/recaptcha/api.js?onload=altrakBrochureCaptchaReady&render=explicit";script.async=true;script.defer=true;script.onerror=()=>{script.remove();loading=undefined;reject(new Error("CAPTCHA unavailable"))};document.head.append(script)});return loading;
}
async function open(id,trigger){
 init();previous=trigger;form.reset();form.elements.brochureId.value=id;form.elements.sourcePage.value=location.pathname.split("/").pop()||"index.html";dialog.querySelector("#bi-product").textContent=brochures[id];showError("");resetCaptcha();if(!dialog.open)dialog.showModal();
 try{await loadCaptcha();if(widget===undefined){widget=window.grecaptcha.render(captcha,{sitekey:siteKey,size:"compact",callback:()=>{submit.disabled=false;showError("")},"expired-callback":()=>{submit.disabled=true;showError("Verification expired. Please verify again.")},"error-callback":()=>{submit.disabled=true;showError("CAPTCHA could not load. Please check your connection and reopen this form.")}})}}catch{showError("CAPTCHA could not load. Please close this form and try again.")}
}
document.addEventListener("click",event=>{const link=event.target.closest?.("a[data-inquiry-brochure]");if(!link)return;const id=link.dataset.inquiryBrochure;if(!Object.prototype.hasOwnProperty.call(brochures,id))return;event.preventDefault();open(id,link)},true);
window.addEventListener("pageshow",()=>{if(dialog?.open)resetCaptcha()});
})();