const header=document.querySelector('#siteHeader'),toggle=header.querySelector('.nav__toggle'),menu=header.querySelector('.nav__links');
const mobile=matchMedia('(max-width:767px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
const main=document.querySelector('main'),footer=document.querySelector('footer'),hero=document.querySelector('.hero'),practice=document.querySelector('.practice-picture');
let opened=false,queued=false;
function setMenu(open,restore=false){
  opened=open&&mobile.matches;header.classList.toggle('is-open',opened);document.body.classList.toggle('menu-open',opened);toggle.setAttribute('aria-expanded',String(opened));
  menu.inert=mobile.matches&&!opened;main.inert=opened;footer.inert=opened;
  if(restore)toggle.focus();
}
toggle.addEventListener('click',()=>setMenu(!opened));
menu.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false);});
document.addEventListener('keydown',event=>{
  if(!opened)return;
  if(event.key==='Escape'){event.preventDefault();setMenu(false,true);return;}
  if(event.key==='Tab'){
    const targets=[...header.querySelectorAll('a:not(.skip-link),button')].filter(el=>el.getBoundingClientRect().width>0),first=targets[0],last=targets.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
});
mobile.addEventListener('change',()=>setMenu(false));
document.addEventListener('portfolio:render',()=>setMenu(false));
window.addEventListener('hashchange',()=>setMenu(false));
setMenu(false);
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]');
  if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.detail===0||reduced.matches||link.classList.contains('skip-link'))return;
  const target=document.getElementById(link.getAttribute('href').slice(1));if(!target)return;
  event.preventDefault();setMenu(false);history.pushState(null,'',link.getAttribute('href'));target.scrollIntoView({behavior:'smooth',block:'start'});
});
function paint(){
  queued=false;const y=scrollY,total=document.documentElement.scrollHeight-innerHeight;
  header.classList.toggle('is-scrolled',y>48);document.documentElement.style.setProperty('--reading',String(total>0?Math.min(1,y/total):0));
  if(!reduced.matches){
    if(y<hero.offsetHeight)hero.style.setProperty('--hero-shift',Math.min(55,y*.065)+'px');
    if(practice){const r=practice.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)practice.style.setProperty('--practice-shift',Math.max(-22,Math.min(22,(innerHeight*.5-r.top-r.height*.5)*.045))+'px');}
  }else{hero.style.removeProperty('--hero-shift');practice?.style.removeProperty('--practice-shift');}
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(paint);}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});reduced.addEventListener('change',schedule);document.addEventListener('portfolio:render',schedule);paint();
