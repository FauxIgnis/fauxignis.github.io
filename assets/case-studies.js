import {craftStudies} from './case-craft.js';
import {caseDecisions} from './case-decisions.js';
import {renderProcess} from './process-gallery.js';
import {renderSaladStudio,bindSaladStudio} from './salad-study.js';
import {renderEditorialMotion} from './case-motion.js';
import {renderWiseMotion} from './wise-motion.js';
import {renderPackagingMotion} from './packaging-motion.js';
const motionControls=new WeakMap();
export function restoreStudyMotion(stage,paused){
 const control=motionControls.get(stage);
 if(typeof paused!=='boolean'||!control||control.button!==stage.querySelector('[data-motion-toggle]'))return false;
 if(!control.button.disabled)control.setPaused(paused);
 return true;
}
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const lines=value=>esc(value).replace(/\n/g,'<br>');
const labels={
 ru:{
  role:'Моя роль',scope:'Направление',place:'Формат работы',
  context:'Контекст и задача',system:'Визуальная система',applications:'Носители',outcome:'Результат разработки',
  audience:'Образ аудитории',palette:'Цветовая система',paletteNote:'Экранная палитра. Цвет для печати уточняется на пробах выбранного материала.',
  graphic:'Графика в деталях',graphicNote:'Векторные макеты позволяют рассмотреть сетку, типографику и информационную иерархию.',
  enlarge:'Рассмотреть',close:'Закрыть изображение',previous:'Предыдущее изображение',nextImage:'Следующее изображение',
  source:'Исходный бренд и материалы исследования',sourceNote:'Источники контекста и исходных фотографий. Авторы интерьеров и фотографы указаны в подписях и материалах источников.',
  credits:'Михаэль Зайдман · Арт-дирекшен и графический дизайн',
  delivery:'Система в работе',next:'Следующий проект',all:'Все проекты',motion:'Графика в движении',motionNote:'Короткий цикл переносит графический принцип в цифровую коммуникацию.',
  pause:'Остановить анимацию',play:'Включить анимацию',static:'Статичный режим',reduced:'Учтена настройка уменьшения движения на вашем устройстве',craft:'Применение и производство',
  scroll:'Рассмотреть проект',position:'Идея проекта'
 },
 en:{
  role:'My role',scope:'Discipline',place:'Engagement',
  context:'Context and brief',system:'Visual system',applications:'Applications',outcome:'Design outcome',
  audience:'Audience',palette:'Colour system',paletteNote:'Screen palette. Print colours require proofs on the chosen stock.',
  graphic:'A closer look at the graphics',graphicNote:'Vector layouts show the grid, typography and information hierarchy in detail.',
  enlarge:'View in detail',close:'Close image',previous:'Previous image',nextImage:'Next image',
  source:'The original brand and research sources',sourceNote:'Sources for context and original photographs. Interior designers and photographers are credited in captions and source materials.',
  credits:'Mikhael Zaidman · Art direction and graphic design',
  delivery:'The system in use',next:'Next project',all:'All projects',motion:'Graphics in motion',motionNote:'A short loop carries the graphic principle into digital communication.',
  pause:'Pause animation',play:'Play animation',static:'Still mode',reduced:'Your device’s reduced-motion preference is respected',craft:'Application and production',
  scroll:'Explore the project',position:'The central idea'
 }
};
export function figure(src,alt,caption,extra='',priority=false,size={width:1536,height:1024}){
 const tall=size.height>size.width;
 return '<figure class="study-figure '+extra+(tall?' study-portrait':'')+'"><button class="study-image-button" type="button" data-study-image data-caption="'+esc(caption)+'" aria-label="'+esc(alt)+'"><img src="'+esc(src)+'" alt="'+esc(alt)+'" '+(priority?'fetchpriority="high"':'loading="lazy"')+' decoding="async" width="'+size.width+'" height="'+size.height+'" style="--image-ratio:'+size.width+'/'+size.height+'"><span class="study-enlarge" aria-hidden="true"></span></button><figcaption>'+esc(caption)+'</figcaption></figure>';
}
export function studyDialog(lang){
 const t=labels[lang];
 return '<dialog class="study-dialog" aria-label="'+t.enlarge+'"><div class="study-dialog-bar"><span data-study-counter></span><button type="button" class="pill" data-study-close>'+t.close+'</button></div><div class="study-dialog-image"><img data-study-full alt=""></div><div class="study-dialog-foot"><p data-study-caption></p><div><button type="button" class="pill" data-study-prev>'+t.previous+'</button><button type="button" class="pill" data-study-next>'+t.nextImage+'</button></div></div></dialog>';
}
export function caseFocus(p,lang){
 const focus=p[lang].caseFocus;if(!focus)return '';
 const names=lang==='ru'?['Задача','Решение','Что смотреть']:['The challenge','The decision','What to look for'];
 return '<section class="study-focus" aria-label="'+(lang==='ru'?'Проект в трёх тезисах':'Project at a glance')+'"><dl>'+['challenge','decision','evidence'].map((key,i)=>'<div><dt>'+names[i]+'</dt><dd>'+esc(focus[key])+'</dd></div>').join('')+'</dl></section>';
}
export function artworkViewer(p,lang,layout,grid=false){
 const entry=caseDecisions[p.id];if(!entry)return figure(layout.src,layout.alt,layout.caption,layout.extra||'',false,layout);
 const q=entry[lang],base='/assets/cases/'+p.id+'/',id='craft-view-'+p.id;
 const views=[{mode:'logic',label:lang==='ru'?'Логика решения':'Design logic',src:base+'decision-'+lang+'.svg',alt:q.alt,caption:q.caption,width:entry.width,height:entry.height},{mode:'layout',label:q.layoutLabel||(lang==='ru'?'Макет':'Layout'),...layout}];
 if(grid)views.push({...layout,mode:'grid',label:lang==='ru'?'Сетка':'Grid',src:base+'craft-grid.svg',alt:lang==='ru'?'23 Dome: четыре колонки, базовые линии и выравнивание двуязычного меню.':'23 Dome: four columns, baselines and bilingual menu alignment.',caption:lang==='ru'?'Сетка меню: вертикальные оси связывают названия, перевод и номера. Базовые линии сохраняют ритм строк.':'The menu grid: vertical axes connect names, translations and references. Baselines maintain the rhythm of the text.'});
 const controls='<div class="study-craft-controls" role="group" aria-label="'+(lang==='ru'?'Рассмотреть устройство макета':'Explore the layout')+'">'+views.map((view,i)=>'<button type="button" class="'+(i?'':'is-active')+'" data-craft-mode="'+view.mode+'" data-craft-src="'+esc(view.src)+'" data-craft-alt="'+esc(view.alt)+'" data-craft-caption="'+esc(view.caption)+'" data-craft-width="'+view.width+'" data-craft-height="'+view.height+'" aria-pressed="'+(i===0)+'" aria-controls="'+id+'">'+view.label+'</button>').join('')+'</div>';
 const first=views[0];
 return '<div class="study-craft-primary" data-craft-base="'+base+'">'+controls+'<div id="'+id+'">'+figure(first.src,first.alt,first.caption,layout.extra||'study-artwork study-craft-figure',false,first)+'</div></div>';
}
function palette(p,lang,t){
 return '<div class="study-palette" aria-label="'+t.palette+'">'+p.theme.colors.map(color=>'<div class="study-colour"><div class="study-colour-chip" style="background:'+color.hex+'"></div><div><span>'+esc(color[lang])+'</span><span class="study-hex">'+color.hex+'</span></div></div>').join('')+'</div><p class="study-small">'+t.paletteNote+'</p>';
}
function motion(p,t,lang){
 if(p.id==='dome'||p.id==='hanci')return renderPackagingMotion(p.id,lang,t);
 if(p.id==='wise')return renderWiseMotion(lang,t,figure);
 if(p.id==='salad'||p.id==='folio'||p.id==='kapka')return renderEditorialMotion(p.id,lang,t);
 if(p.id!=='mavi'&&p.id!=='iyzico')return '';
 const mavi=p.id==='mavi';
 return '<section class="study-section study-motion-section"><div class="study-section-title"><h2>'+t.motion+'</h2><p>'+t.motionNote+'</p></div><div class="study-motion study-motion-'+p.id+'" data-motion><div class="motion-stage" aria-hidden="true">'+(mavi?'<div class="motion-seam"></div><span class="motion-brand">mavi</span><p class="motion-type">Şehirle<br>hareket et.</p><span class="motion-foot">MOVE WITH THE CITY</span>':'<span class="motion-brand">iyzico</span><p class="motion-type">İşine<br>odaklan.</p><div class="motion-modules"><span></span><span></span><span></span></div><span class="motion-foot">FOCUS ON YOUR BUSINESS</span>')+'</div><p class="sr-only">'+(mavi?'Mavi — Şehirle hareket et. Move with the city.':'iyzico — İşine odaklan. Focus on your business.')+'</p><button class="study-motion-toggle" type="button" data-motion-toggle data-pause="'+t.pause+'" data-play="'+t.play+'" aria-pressed="false">'+t.pause+'</button></div></section>';
}
function craft(p,lang){
 const data=craftStudies[p.id];if(!data)return '';
 const q=data[lang],base='/assets/cases/'+p.id+'/',file=lang==='en'&&p.assetSizes?.['craft.en.svg']?'craft.en.svg':'craft.svg',size=p.assetSizes?.[file]||{width:1600,height:1100};
 const label=lang==='ru'?'Графика крупным планом':'The graphics, up close';
 const viewer=artworkViewer(p,lang,{src:base+file,alt:q.caption,caption:q.caption,...size,extra:'study-artwork study-craft-figure'},data.grid);
 const downloads='<div class="study-file-links"><a href="'+base+'digital-square.svg" download>'+ (lang==='ru'?'Публикация 1080 × 1080 · SVG':'Square post 1080 × 1080 · SVG')+'</a><a href="'+base+'digital-story.svg" download>'+ (lang==='ru'?'Stories 1080 × 1920 · SVG':'Story 1080 × 1920 · SVG')+'</a></div>';
 const digital=data.digital?'<div class="study-digital-detail"><div class="study-digital-heading"><p class="eyebrow">Digital</p><h3>'+esc(q.digitalTitle)+'</h3></div>'+figure(base+'craft-digital.svg',q.digitalCaption,q.digitalCaption,'study-artwork study-craft-figure',false,size)+downloads+'</div>':'';
 return '<section class="study-section study-craft study-craft-'+data.layout+'" id="study-craft"><div class="study-section-title"><div><p class="eyebrow">'+label+'</p><h2>'+esc(q.title)+'</h2></div><p>'+esc(q.intro)+'</p></div>'+viewer+'<div class="study-craft-notes">'+q.points.map(x=>'<article><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></article>').join('')+'</div>'+digital+'</section>';
}
export function renderStudy(p,lang,helpers){
 const q=p[lang],t=labels[lang],next=helpers.next,base='/assets/cases/'+p.id+'/',art=p.art[lang];
 const vars='--study-ink:'+p.theme.ink+';--study-paper:'+p.theme.paper+';--study-accent:'+p.theme.accent+';--study-secondary:'+p.theme.secondary;
 const img=(name,alt,caption,cls='',priority=false)=>{const local=name.replace(/\.svg$/,'.en.svg'),file=lang==='en'&&p.assetSizes?.[local]?local:name;return figure(base+file,alt,caption,cls,priority,p.assetSizes?.[file]||{width:1536,height:1024});};
 const contribution=q.contribution?'<section class="study-contribution"><p class="eyebrow">'+(lang==='ru'?'Личный вклад':'My contribution')+'</p><div><h2>'+esc(q.contribution.title)+'</h2><p>'+esc(q.contribution.text)+'</p><div class="study-skills">'+q.capabilities.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div></div></section>':'';
 const deliverables=q.deliverables?'<div class="study-deliverables">'+q.deliverables.map(x=>'<article><p class="study-output-value">'+esc(x.value)+'</p><h3>'+esc(x.label)+'</h3><p>'+esc(x.detail)+'</p></article>').join('')+'</div>':'';
 const gallery=(q.gallery||[]).length?'<div class="study-extra-gallery">'+q.gallery.map(x=>img(x.src,x.alt,x.caption,'study-natural')).join('')+'</div>':'';
 return '<main id="main" class="study-page study-'+p.id+' layout-'+(craftStudies[p.id]?.layout||'standard')+'" style="'+vars+'"><div class="container"><div class="study-opening">'+
 '<section class="study-hero">'+helpers.breadcrumb(p.brand)+'<div class="study-kicker"><span>'+esc(p.brand)+' · '+esc(p.location)+'</span>'+(q.statusLabel?'<span>'+esc(q.statusLabel)+'</span>':'')+'</div><h1>'+lines(q.title)+'</h1><p class="study-subtitle">'+esc(q.subtitle)+'</p><dl class="study-meta"><div><dt>'+t.role+'</dt><dd>'+esc(q.role)+'</dd></div><div><dt>'+t.scope+'</dt><dd>'+esc(q.category)+'</dd></div><div><dt>'+t.place+'</dt><dd>'+esc(q.engagement)+'</dd></div></dl></section>'+
 img('hero.webp',q.heroAlt,q.heroCaption,'study-hero-figure',true)+'</div>'+
 '<nav class="study-jump-nav" aria-label="'+t.scroll+'"><a href="#study-context">'+t.context+'</a><a href="#study-system">'+t.system+'</a>'+(p.id==='salad'?'<a href="#ingredient-studio">'+(lang==='ru'?'Происхождение':'Ingredient origins')+'</a>':'')+'<a href="#study-craft">'+(lang==='ru'?'Графика в деталях':'Graphic details')+'</a><a href="#study-applications">'+t.applications+'</a>'+(p.id==='salad'||p.id==='folio'||p.id==='kapka'||p.id==='wise'||p.id==='dome'||p.id==='hanci'?'<a href="#study-motion">'+(lang==='ru'?'В движении':'In motion')+'</a>':'')+'<a href="#study-outcome">'+t.outcome+'</a></nav>'+caseFocus(p,lang)+
 '<section class="study-section study-context" id="study-context"><div class="study-context-intro"><p class="eyebrow">'+t.context+'</p><h2>'+esc(q.contextTitle)+'</h2><p>'+esc(q.context)+'</p><div class="study-context-sources">'+p.sources.map(source=>'<a href="'+esc(source.url)+'" target="_blank" rel="noopener noreferrer">'+esc(source.label)+'</a>').join('')+'</div></div><div class="study-brief"><h3>'+esc(q.briefTitle)+'</h3><p>'+esc(q.brief)+'</p><h3>'+t.audience+'</h3><p>'+esc(q.audience)+'</p></div></section>'+
 '<section class="study-idea"><p class="eyebrow">'+t.position+'</p><h2>'+lines(q.ideaTitle)+'</h2><p>'+esc(q.idea)+'</p></section>'+contribution+
 '<section class="study-section" id="study-system"><div class="study-system-intro"><div><p class="eyebrow">'+t.system+'</p><h2>'+esc(q.systemTitle)+'</h2></div><div><p>'+esc(q.system)+'</p>'+palette(p,lang,t)+'</div></div><div class="study-art-grid">'+img('system.svg',art.systemAlt,art.systemCaption,'study-artwork')+img('applications.svg',art.applicationAlt,art.applicationCaption,'study-artwork')+'</div><p class="study-small">'+t.graphicNote+'</p></section>'+
 (p.id==='salad'?renderSaladStudio(lang,figure):'')+craft(p,lang)+'<section class="study-section study-applications" id="study-applications"><div class="study-section-title"><h2>'+t.delivery+'</h2><p>'+esc(q.summary)+'</p></div><div class="study-application-stage">'+img('detail.webp',q.detailAlt,q.detailCaption,'study-detail-figure study-natural')+'<div class="study-application-copy">'+q.applications.map(x=>'<article><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></article>').join('')+'</div></div>'+gallery+'</section>'+motion(p,t,lang)+
 renderProcess(p,lang,figure)+'<section class="study-section study-outcome" id="study-outcome"><div class="study-section-title"><h2>'+esc(q.resultTitle)+'</h2><p>'+esc(q.result)+'</p></div>'+deliverables+'</section>'+
 '<section class="study-section study-production"><div><p class="eyebrow">'+t.craft+'</p><h2>'+esc(q.productionTitle)+'</h2></div><div><p>'+esc(q.production)+'</p><div class="study-skills">'+q.skills.map(s=>'<span>'+esc(s)+'</span>').join('')+'</div></div></section>'+
 (p.sources.length?'<details class="study-sources"><summary>'+esc(q.sourceTitle||t.source)+'</summary><div class="study-source-body">'+p.sources.map(s=>'<article><a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.label)+'</a><p>'+esc(s[lang])+'</p></article>').join('')+'<p>'+esc(q.sourceNote||t.sourceNote)+'</p></div></details>':'')+'<div class="study-credit"><p>'+t.credits+'</p></div>'+
 '<section class="study-next"><div><p class="eyebrow">'+t.next+'</p><a class="study-next-title" href="'+helpers.url('/projects/'+next.slug+'/')+'">'+esc(next.brand)+'</a><p>'+esc(next[lang].category)+'</p></div><a class="study-next-image" href="'+helpers.url('/projects/'+next.slug+'/')+'"><img src="/assets/cases/'+next.id+'/hero.webp" alt="'+esc(next[lang].heroAlt)+'" loading="lazy" width="'+(next.assetSizes?.['hero.webp']?.width||1536)+'" height="'+(next.assetSizes?.['hero.webp']?.height||1024)+'"></a></section><div class="study-back"><a class="pill" href="'+helpers.url('/#projects')+'">'+t.all+'</a></div></div>'+studyDialog(lang)+'</main>'+helpers.footer();
}
export function bindStudy(lang){
 bindSaladStudio();
 const t=labels[lang],images=[...document.querySelectorAll('[data-study-image]')],dialog=document.querySelector('.study-dialog');
 images.forEach(x=>{const el=x.querySelector('.study-enlarge');if(el)el.textContent=t.enlarge;});
 document.querySelectorAll('[data-craft-base]').forEach(stage=>{
  const imageButton=stage.querySelector('[data-study-image]'),image=imageButton.querySelector('img'),caption=stage.querySelector('figcaption');
  stage.querySelectorAll('[data-craft-mode]').forEach(button=>button.addEventListener('click',()=>{
   stage.querySelectorAll('[data-craft-mode]').forEach(x=>{const active=x===button;x.setAttribute('aria-pressed',String(active));x.classList.toggle('is-active',active);});
   image.src=button.dataset.craftSrc;image.alt=button.dataset.craftAlt;
   image.width=Number(button.dataset.craftWidth);image.height=Number(button.dataset.craftHeight);
   image.style.setProperty('--image-ratio',image.width+'/'+image.height);
   imageButton.setAttribute('aria-label',image.alt);imageButton.dataset.caption=button.dataset.craftCaption;
   caption.textContent=button.dataset.craftCaption;
  }));
 });
 if(dialog){
  let active=0,previousFocus=null;
  const show=index=>{
   active=(index+images.length)%images.length;
   const source=images[active].querySelector('img'),full=dialog.querySelector('[data-study-full]');
   full.src=source.getAttribute('src');full.alt=source.alt;
   dialog.querySelector('[data-study-caption]').textContent=images[active].dataset.caption;
   dialog.querySelector('[data-study-counter]').textContent=(active+1)+' / '+images.length;
  };
  const open=index=>{previousFocus=document.activeElement;show(index);dialog.showModal();document.body.classList.add('study-dialog-open');};
  const close=()=>dialog.close();
  images.forEach((button,index)=>button.addEventListener('click',()=>open(index)));
  dialog.querySelector('[data-study-close]').addEventListener('click',close);
  dialog.querySelector('[data-study-prev]').addEventListener('click',()=>show(active-1));
  dialog.querySelector('[data-study-next]').addEventListener('click',()=>show(active+1));
  dialog.addEventListener('close',()=>{document.body.classList.remove('study-dialog-open');previousFocus?.focus({preventScroll:true});});
  dialog.addEventListener('click',e=>{if(e.target===dialog)close();});
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(active+1);}if(e.key==='ArrowLeft'){e.preventDefault();show(active-1);}});
 }
 document.querySelectorAll('[data-motion]').forEach(stage=>{
  const button=stage.querySelector('[data-motion-toggle]');
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const set=()=>{stage.classList.toggle('is-paused',paused);button.textContent=paused?button.dataset.play:button.dataset.pause;button.setAttribute('aria-pressed',String(paused));};
  motionControls.set(stage,{button,setPaused:value=>{paused=value;set();}});
  set();if(paused){button.disabled=true;button.textContent=t.static;button.title=t.reduced;}else button.addEventListener('click',()=>{paused=!paused;set();});
 });
}
