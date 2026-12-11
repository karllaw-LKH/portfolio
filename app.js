import {messages,localize} from './i18n.js?v=20261211-panels';
import {escapeHTML as e,safeURL,validateContent,workCategories,pageImages} from './shared.js?v=20261119-banners';
const $=s=>document.querySelector(s);
let previews={};
function imageSource(img,path,responsive=false,hero=false){
  const sources=responsive&&previews[path];
  if(sources){img.src=sources.at(-1).src;img.srcset=sources.map(s=>s.src+' '+s.width+'w').join(',');img.sizes=hero?'100vw':'(max-width:767px) calc(100vw - 48px), (max-width:1100px) calc(50vw - 64px), 50vw';}
  else{img.src=path;img.removeAttribute('srcset');img.removeAttribute('sizes');}
}
function art(value,alt,cls='',responsive=false){
  const el=document.createElement('div');el.className='art m-zoom '+cls;
  const url=safeURL(value);
  if(url){const img=document.createElement('img');imageSource(img,url,responsive);img.alt=alt;img.loading='lazy';img.decoding='async';if(responsive)img.fetchPriority='low';img.width=2000;img.height=1500;img.dataset.source='Artist portfolio';img.dataset.subject=alt;el.append(img);}
  else if(/^atlas:[0-3]$/.test(value)){el.style.backgroundImage="url('assets/studies.png')";el.style.backgroundSize='200% 200%';el.style.backgroundPosition=['0 0','100% 0','0 100%','100% 100%'][+value.at(-1)];el.role='img';el.setAttribute('aria-label',alt);}
  return el;
}
let data,original,active='All';
let lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('portfolio-language')||'zh';
if(!['zh','en'].includes(lang))lang='zh';
const t=k=>messages[lang][k];
const dialog=$('#project');let opener;
function showProject(w){
  opener=document.activeElement;
  const body=$('#projectBody');body.innerHTML=`<h2 id="projectTitle">${e(w.title)}</h2><p class="project-meta">${[w.year,w.medium].filter(Boolean).map(e).join(' · ')}</p>${w.demo?`<p class="demo-label">${e(t('demo'))}</p>`:''}<p class="credits">${e(w.credits||'')}</p><div id="detailCover"></div><p class="project-description">${e(w.description)}</p>`;
  body.querySelector('#detailCover').replaceWith(art(w.image,w.title));
  for(const image of w.gallery||[]){const url=safeURL(image);if(url){const img=document.createElement('img');img.src=url;img.alt=w.title+' · '+t('detail');img.className='detail-image';img.loading='lazy';img.decoding='async';body.append(img);}}
  if(safeURL(w.video)){const video=document.createElement('video');video.controls=true;video.preload='metadata';video.src=safeURL(w.video);body.append(video);}
  if(safeURL(w.attachment)){const a=document.createElement('a');a.href=safeURL(w.attachment);a.textContent=t('document');a.className='link';a.target='_blank';a.rel='noopener';body.append(a);}
  dialog.showModal();dialog.scrollTop=0;document.body.classList.add('project-open');
}
$('#closeProject').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{document.body.classList.remove('project-open');opener?.focus();});
dialog.onclick=event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}};
function contentCategories(){return data.categories||[...new Map(data.works.flatMap(w=>workCategories(w)).map(c=>[c.id,c])).values()];}
function renderWorks(){
  const categories=contentCategories();
  $('#filters').replaceChildren();
  for(const category of [{id:'All',label:t('all')},...categories]){const b=document.createElement('button');const count=category.id==='All'?data.works.length:data.works.filter(w=>workCategories(w,categories).some(c=>c.id===category.id)).length;b.innerHTML=`<span>${e(category.label)}</span><span class="filter-count" aria-hidden="true">${String(count).padStart(2,'0')}</span>`;b.type='button';b.setAttribute('aria-label',category.label);b.setAttribute('aria-pressed',category.id===active);b.onclick=()=>{active=category.id;renderWorks();};$('#filters').append(b);}
  $('#workGrid').replaceChildren();const selected=data.works.filter(w=>active==='All'||workCategories(w,categories).some(c=>c.id===active));$('#empty').hidden=selected.length>0;
  for(const w of selected)$('#workGrid').append(createWorkCard(w));
}
function createWorkCard(w){
    const categories=contentCategories();
    const b=document.createElement('article');b.className='card work-card span-6';
    const open=document.createElement('button');open.type='button';open.className='work-open';open.setAttribute('aria-label',t('view')+' '+w.title);open.setAttribute('aria-haspopup','dialog');open.setAttribute('aria-controls','project');open.onclick=()=>showProject(w);
    const number=String(original.works.findIndex(x=>x.id===w.id)+1).padStart(2,'0');
    const meta=document.createElement('div');meta.className='work-info';meta.innerHTML=`<div class="work-copy"><div class="work-head"><span class="work-index" aria-hidden="true">${number}</span><h3>${e(w.title)}</h3></div><p class="work-medium">${workCategories(w,categories).map(c=>e(c.label)).join(' · ')}</p>${w.demo?`<p class="demo-label">${e(t('demo'))}</p>`:''}</div><span class="work-year">${e(w.year)}</span>`;
    const arrow=document.createElement('span');arrow.className='work-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';
    b.append(art(w.image,w.title,'',true),meta,arrow,open);return b;
}
let panelCategory='All';
function panelPicture(path,alt){const f=document.createElement('figure');f.className='panel-picture';const url=safeURL(path);if(!url){f.hidden=true;return f;}const im=document.createElement('img');imageSource(im,url,true,true);im.alt=alt;im.loading='eager';f.append(im);return f;}
function archiveMarkup(groups){return groups.map(g=>`<details class="archive-group"${g.id==='education'?' open':''}><summary>${e(g.title)}</summary><div class="archive-items">${g.items.map(x=>`<div class="archive-item"><span class="year">${e(x.year)}</span><p>${safeURL(x.url)?`<a href="${e(safeURL(x.url))}" target="_blank" rel="noopener">${e(x.title)}</a>`:e(x.title)}<small>${e(x.detail)}</small></p></div>`).join('')}</div></details>`).join('');}
export function renderNavigationPanel(kind,reset=false){
  if(!data)return;
  if(reset)panelCategory='All';
  const p=data.profile,images=pageImages(data),root=$('#navigationContent'),view=document.createElement('div');view.className='panel-view panel-'+kind;root.replaceChildren(view);
  $('#navigationTitle').textContent=p.name+' / '+t(kind==='archive'?'archive':kind);$('#closeNavigation').setAttribute('aria-label',t('closePanel'));
  if(kind==='works'){
    const cats=contentCategories();if(panelCategory!=='All'&&!cats.some(c=>c.id===panelCategory))panelCategory='All';
    const tabs=document.createElement('div');tabs.className='panel-categories';tabs.setAttribute('role','group');tabs.setAttribute('aria-label',t('filter'));
    for(const c of [{id:'All',label:t('all')},...cats]){const btn=document.createElement('button');btn.type='button';btn.textContent=c.label;btn.setAttribute('aria-pressed',String(c.id===panelCategory));btn.onclick=()=>{panelCategory=c.id;renderNavigationPanel('works');$('#navigationPanel').scrollTop=0;[...$('#navigationContent').querySelectorAll('.panel-categories button')][c.id==='All'?0:cats.findIndex(x=>x.id===c.id)+1]?.focus({preventScroll:true});};tabs.append(btn);}
    const grid=document.createElement('div');grid.className='work-grid panel-work-grid';const selected=data.works.filter(w=>panelCategory==='All'||workCategories(w,cats).some(c=>c.id===panelCategory));for(const w of selected)grid.append(createWorkCard(w));view.append(tabs,grid);
    if(!selected.length){const empty=document.createElement('p');empty.className='panel-empty';empty.textContent=t('empty');view.append(empty);}
  }else if(kind==='practice'){
    const work=data.works.find(w=>w.id==='vanishing-route')||data.works[0];const copy=document.createElement('div');copy.className='panel-copy';copy.innerHTML=`<p class="section-index">${e(t('practice'))}</p><h2>${e(p.statement)}</h2><p>${e(p.research)}</p>`;view.append(panelPicture(work?.gallery?.[0]||work?.image,work?.title||p.name),copy);
  }else if(kind==='archive'){
    const copy=document.createElement('div');copy.className='panel-archive-list';copy.innerHTML=`<h2>${e(t('record'))}</h2>${archiveMarkup(data.archive)}`;view.append(panelPicture(images.portrait,images.portraitCaption),copy);
    if(safeURL(p.cv)){const download=document.createElement('a');download.href=safeURL(p.cv);download.target='_blank';download.rel='noopener';download.className='text-link';download.textContent=t('cv');copy.prepend(download);}
  }else if(kind==='contact'){
    const copy=document.createElement('div');copy.className='panel-copy';copy.innerHTML=`<p class="section-index">${e(t('contact'))}</p><h2>${e(t('touch'))}</h2><p>${e(p.contactNote||'')}</p>`;
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email||'')){const link=document.createElement('a');link.className='text-link';link.href='mailto:'+p.email;link.textContent=p.email;copy.append(link);}
    for(const s of p.socials||[]){if(safeURL(s.url)){const a=document.createElement('a');a.className='text-link';a.href=safeURL(s.url);a.textContent=s.label;a.target='_blank';a.rel='noopener';copy.append(a);}}
    view.append(copy,panelPicture(images.footer,images.footerAlt));
  }
  const full=document.createElement('a');full.className='panel-section-link text-link';full.href='#'+(kind==='archive'?'archive':kind);full.innerHTML=`<span>${e(t('sectionLink'))}</span><span aria-hidden="true">↗</span>`;view.append(full);
}
function setImage(id,path,alt){const img=$(id);const url=safeURL(path);img.hidden=!url;if(url){imageSource(img,url,true,['#heroBanner','#portrait','#closingPhoto','#practicePhoto'].includes(id));if(id==='#heroBanner')img.sizes='(max-width:767px) 150vh, 100vw';img.alt=alt;}}
function render(){
  const openGroups=new Set([...document.querySelectorAll('.archive-group[open]')].map(g=>g.dataset.group));
  data=localize(original,lang);document.documentElement.lang=lang==='zh'?'zh-Hant':'en';
  document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
  $('#languageToggle').textContent=lang==='zh'?'English':'中文';$('#languageToggle').setAttribute('aria-label',lang==='zh'?'English':'繁體中文');$('#languageToggle').lang=lang==='zh'?'en':'zh-Hant';const destination=new URL(location.href);destination.searchParams.set('lang',lang==='zh'?'en':'zh');$('#languageToggle').href=destination.href;
  $('.nav__toggle').setAttribute('aria-label',t('menu'));$('.nav__links').setAttribute('aria-label',t('navigation'));$('#filters').setAttribute('aria-label',t('filter'));
  const p=data.profile;document.title=p.name+' | '+p.role;$('#brand').textContent=p.name;$('#name').textContent=p.name;$('#role').textContent=p.role;$('#footerName').textContent=p.name;
  $('#nameLatin').textContent=lang==='zh'?original.profile.name:(original.profile.name_zh||original.profile.name);$('#nameLatin').lang=lang==='zh'?'en':'zh-Hant';
  for(const key of ['intro','location','statement','research','contactNote'])$('#'+key).textContent=p[key]||'';
  const images=pageImages(data);
  setImage('#heroBanner',images.hero,images.heroAlt);
  setImage('#portrait',images.portrait,images.portraitCaption);
  $('#portraitCaption').textContent=images.portraitCaption;
  $('.cv-portrait').hidden=!safeURL(images.portrait);
  $('#cv').hidden=!safeURL(p.cv);if(safeURL(p.cv)){$('#cv').href=safeURL(p.cv);$('#cv').target='_blank';$('#cv').rel='noopener';}
  const email=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email||'')?p.email:'';$('#email').hidden=!email;$('#email').textContent=email;if(email)$('#email').href='mailto:'+email;else $('#email').removeAttribute('href');
  $('#workCount').textContent=String(data.works.length).padStart(2,'0');renderWorks();
  $('#archiveRows').innerHTML=data.archive.map(g=>`<details class="archive-group" data-group="${e(g.id)}"${openGroups.has(g.id)||(!openGroups.size&&g.id==='education')?' open':''}><summary>${e(g.title)}</summary><div class="archive-items">${g.items.map(x=>`<div class="archive-item"><span class="year">${e(x.year)}</span><p>${safeURL(x.url)?`<a href="${e(safeURL(x.url))}" target="_blank" rel="noopener">${e(x.title)}</a>`:e(x.title)}<small>${e(x.detail)}</small></p></div>`).join('')}</div></details>`).join('');
  const researchWork=data.works.find(w=>w.id==='vanishing-route')||data.works[0];
  if(researchWork)setImage('#practicePhoto',researchWork.gallery?.[0]||researchWork.image,researchWork.title);
  for(const [id,workId,index] of [['#mosaicPhotoB','floating-fish',2],['#mosaicPhotoC','bamboo-echo-chamber',2],['#mosaicPhotoD','folds-of-time',1]]){const w=data.works.find(x=>x.id===workId)||data.works[0];setImage(id,w?.gallery?.[index]||w?.image||'',w?.title||p.name);}
  setImage('#closingPhoto',images.footer,images.footerAlt);
  $('.closing-photo').hidden=!safeURL(images.footer);
  $('#socials').innerHTML=(p.socials||[]).filter(x=>safeURL(x.url)).map(x=>`<a class="link" href="${e(safeURL(x.url))}" target="_blank" rel="noopener">${e(x.label)}</a>`).join('');$('#copyright').textContent='© '+new Date().getFullYear()+' '+p.name;
  document.documentElement.dataset.contentReady='true';
  document.dispatchEvent(new CustomEvent('portfolio:render'));
}
$('#languageToggle').onclick=event=>{event.preventDefault();lang=lang==='zh'?'en':'zh';const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);localStorage.setItem('portfolio-language',lang);render();};
try{
  try{const response=await fetch('assets/previews/manifest.json');if(response.ok)previews=await response.json();}catch{}
  if(new URLSearchParams(location.search).has('preview')){data=JSON.parse(localStorage.getItem('studio-preview'));document.body.classList.add('preview');}
  if(!data){const response=await fetch('data/content.json',{cache:'no-cache'});if(!response.ok)throw Error('Load failed');data=await response.json();}
  validateContent(data);original=data;render();
}catch(error){$('#loadError').hidden=false;console.error(error);}
