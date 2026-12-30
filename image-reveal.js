// One shared left-to-right, feathered reveal for page, panel and project images.
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const supported='IntersectionObserver' in window&&(CSS.supports('mask-image','linear-gradient(90deg,#000,transparent)')||CSS.supports('-webkit-mask-image','linear-gradient(90deg,#000,transparent)'));
const states=new WeakMap(),tracked=new Set(),pending=new Set();
const source=img=>(img.getAttribute('src')||'')+'|'+(img.getAttribute('srcset')||'');
function finish(img){
  const state=states.get(img);if(!state)return;state.done=true;pending.delete(img);observer?.unobserve(img);
  img.classList.remove('image-wipe','is-revealing');img.dataset.imageReveal='complete';
}
function surfaceVisible(img){
  if(img.closest('[inert]'))return false;
  const dialog=img.closest('dialog');if(dialog&&!dialog.open)return false;
  const sheet=img.closest('#navigationPanel');if(sheet&&!sheet.classList.contains('is-open'))return false;
  return getComputedStyle(img).visibility!=='hidden';
}
function start(img){
  const state=states.get(img);if(!state||state.done||!img.isConnected)return;
  if(reduced.matches||!supported){finish(img);return;}
  if(!state.entered||!img.complete||!img.naturalWidth||!surfaceVisible(img))return;
  if(img.classList.contains('is-revealing'))return;
  img.classList.add('is-revealing');img.dataset.imageReveal='revealing';
}
const observer=supported?new IntersectionObserver(entries=>{
  for(const entry of entries){const state=states.get(entry.target);if(!state)continue;state.entered=entry.isIntersecting;if(entry.isIntersecting)start(entry.target);}
},{threshold:0,rootMargin:'0px 0px -24px 0px'}):null;
function register(img){
  // The attribute observer also sees source changes on video and script elements.
  if(!(img instanceof HTMLImageElement))return;
  const key=source(img);if(!key.replace('|',''))return;
  let state=states.get(img);if(state?.source===key)return;
  if(!state){
    state={source:key,entered:false,done:false};states.set(img,state);tracked.add(img);
    img.addEventListener('load',()=>start(img));
    img.addEventListener('error',()=>finish(img));
    img.addEventListener('animationend',event=>{if(event.animationName==='horizontal-image-wipe')finish(img);});
  }else{state.source=key;state.entered=false;state.done=false;}
  observer?.unobserve(img);img.classList.remove('is-revealing');
  if(reduced.matches||!supported){finish(img);return;}
  img.classList.add('image-wipe');img.dataset.imageReveal='pending';pending.add(img);observer.observe(img);
}
function scan(root){if(root instanceof HTMLImageElement)register(root);else root.querySelectorAll?.('img').forEach(register);}
function remove(root){
  const images=root instanceof HTMLImageElement?[root]:root.querySelectorAll?.('img')||[];
  for(const img of images){observer?.unobserve(img);tracked.delete(img);pending.delete(img);states.delete(img);}
}
scan(document);
new MutationObserver(records=>{
  for(const record of records){
    if(record.type==='attributes')register(record.target);
    else{record.removedNodes.forEach(remove);record.addedNodes.forEach(scan);}
  }
}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src','srcset']});
document.addEventListener('portfolio:surface-change',()=>requestAnimationFrame(()=>pending.forEach(start)));
reduced.addEventListener('change',()=>{if(reduced.matches)tracked.forEach(finish);});
