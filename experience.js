import {renderNavigationPanel} from './app.js?v=20261211-panels';
const header=document.querySelector('#siteHeader'),toggle=header.querySelector('.nav__toggle'),menu=header.querySelector('.nav__links');
const panel=document.querySelector('#navigationPanel'),close=document.querySelector('#closeNavigation');
const mobile=matchMedia('(max-width:1100px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
const main=document.querySelector('main'),footer=document.querySelector('footer'),hero=document.querySelector('.hero'),photos=[...document.querySelectorAll('.mosaic-photo')];
let menuOpened=false,activePanel='',opener=null,queued=false;
function sync(){
  header.classList.toggle('is-open',menuOpened||!!activePanel);header.classList.toggle('panel-active',!!activePanel);header.classList.toggle('menu-expanded',menuOpened);
  document.body.classList.toggle('menu-open',menuOpened);document.body.classList.toggle('panel-open',!!activePanel);
  toggle.setAttribute('aria-expanded',String(menuOpened||!!activePanel));menu.inert=mobile.matches&&!menuOpened;
  main.inert=menuOpened||!!activePanel;footer.inert=menuOpened||!!activePanel;
  panel.classList.toggle('is-open',!!activePanel);panel.inert=!activePanel;panel.setAttribute('aria-hidden',String(!activePanel));
  header.querySelectorAll('[data-panel]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.panel===activePanel)));
}
function setMenu(open,restore=false){menuOpened=open&&mobile.matches;if(menuOpened)activePanel='';sync();if(restore)toggle.focus();}
function closePanel(restore=false){activePanel='';sync();if(restore)(!mobile.matches&&opener?.isConnected?opener:toggle).focus();}
function openPanel(kind,button){
  if(activePanel===kind){closePanel(true);return;}
  opener=button;menuOpened=false;activePanel=kind;renderNavigationPanel(kind,true);panel.scrollTop=0;sync();close.focus({preventScroll:true});
}
header.querySelectorAll('[data-panel]').forEach(button=>button.addEventListener('click',()=>openPanel(button.dataset.panel,button)));
toggle.addEventListener('click',()=>{if(activePanel)closePanel(true);else setMenu(!menuOpened);});
close.addEventListener('click',()=>closePanel(true));
document.addEventListener('keydown',event=>{
  if(document.querySelector('#project').open||(!menuOpened&&!activePanel))return;
  if(event.key==='Escape'){event.preventDefault();if(activePanel)closePanel(true);else setMenu(false,true);return;}
  if(event.key==='Tab'){
    const regions=activePanel?[header,panel]:[header],targets=regions.flatMap(root=>[...root.querySelectorAll('a:not(.skip-link),button,summary')]).filter(el=>!el.closest('[inert]')&&getComputedStyle(el).visibility==='visible'&&el.getBoundingClientRect().width>0);
    const first=targets[0],last=targets.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
});
mobile.addEventListener('change',()=>{menuOpened=false;sync();});
document.addEventListener('portfolio:render',()=>{if(activePanel)renderNavigationPanel(activePanel);sync();});
window.addEventListener('hashchange',()=>{menuOpened=false;activePanel='';sync();});
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]');if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  const target=document.getElementById(link.getAttribute('href').slice(1));if(!target)return;
  menuOpened=false;activePanel='';sync();
  if(event.detail===0||reduced.matches||link.classList.contains('skip-link'))return;
  event.preventDefault();history.pushState(null,'',link.getAttribute('href'));target.scrollIntoView({behavior:'smooth',block:'start'});
});
let observer;
function observePhotos(){
  observer?.disconnect();
  if(reduced.matches){photos.forEach(p=>p.classList.add('is-inview'));return;}
  observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-inview');observer.unobserve(entry.target);}}),{threshold:.12});
  photos.forEach(p=>observer.observe(p));document.documentElement.classList.add('mosaic-motion');
}
function paint(){
  queued=false;const y=scrollY,total=document.documentElement.scrollHeight-innerHeight;
  header.classList.toggle('is-scrolled',y>48);document.documentElement.style.setProperty('--reading',String(total>0?Math.min(1,y/total):0));
  if(!reduced.matches){
    if(y<hero.offsetHeight)hero.style.setProperty('--hero-shift',Math.min(55,y*.065)+'px');
    for(const [i,p] of photos.entries()){const r=p.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)p.style.setProperty('--mosaic-shift',Math.max(-20,Math.min(20,(innerHeight*.5-r.top-r.height*.5)*(.04+(i%2)*.015)))+'px');}
  }else{hero.style.removeProperty('--hero-shift');photos.forEach(p=>p.style.removeProperty('--mosaic-shift'));}
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(paint);}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});reduced.addEventListener('change',()=>{observePhotos();schedule();});document.addEventListener('portfolio:render',schedule);sync();observePhotos();paint();
