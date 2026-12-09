import {copy,contact} from './content.js';
import {projects} from './cases.js';
import {resumeProjects} from './resume-projects.js';
import {renderStudy,bindStudy,restoreStudyMotion} from './case-studies.js';
import {renderRevolt,bindRevolt} from './revolt-study.js';
import {renderEffect,bindEffect} from './effect-study.js';
import {renderABC,bindABC} from './abc-study.js';
import {renderExperiments,bindExperiments} from './experiments.js';

const root=document.getElementById('app');
const currentPath=location.pathname.replace(/index\.html$/,'').replace(/\/+$/,'')||'/';
let language='ru';
const requested=new URLSearchParams(location.search).get('lang');
try{language=requested==='en'||requested==='ru'?requested:(localStorage.getItem('mz-language')==='en'?'en':'ru');if(requested==='ru'||requested==='en')localStorage.setItem('mz-language',language);}catch{language=requested==='en'?'en':'ru';}
let seasonIndex=2;
const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const lines=value=>escape(value).replace(/\n/g,'<br>');
const url=path=>{const target=new URL(path,location.origin);if(language==='en')target.searchParams.set('lang','en');return target.pathname+target.search+target.hash;};
const external=(href,label,cls='text-link')=>'<a class="'+cls+'" href="'+escape(href)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a>';
const buttonLink=(href,label,style='')=>'<a class="pill '+style+'" href="'+url(href)+'">'+escape(label)+'</a>';
const c=()=>copy[language];
// Unlisted pages stay available at their direct URLs; only their navigation entries are hidden.
const unlistedPages=new Set(['/abc']);
const isPageListed=path=>!unlistedPages.has(path.replace(/\/+$/,'')||'/');
const featuredIds=['effect','revolt','hanci','wise','salad','kapka','folio','dome'];
const featured=featuredIds.map(id=>projects.find(p=>p.id===id));
const archiveIds=['iyzico','sure','mavi','harmony'];
const archive=archiveIds.map(id=>projects.find(p=>p.id===id));
const portfolioOrder=[...featured,...archive];
const pdfPath=kind=>'/downloads/michael-zaidman-'+(kind==='cv'?'cv':'selected-work')+'-'+language+'.pdf';
const pdfLink=(kind,label,style='')=>'<a class="pill '+style+'" href="'+pdfPath(kind)+'" download="mikhael-zaidman-'+(kind==='cv'?'cv':'selected-work')+'-'+language+'.pdf">'+escape(label)+'</a>';
const materialDownloads=()=>'<div class="download-materials"><a href="/downloads/michael-zaidman-print-specimens.pdf" download="mikhael-zaidman-print-specimens.pdf">'+(language==='ru'?'Печатная проба · PDF':'Print specimens · PDF')+'</a><a href="/downloads/michael-zaidman-digital-layouts.zip" download="mikhael-zaidman-digital-layouts.zip">'+(language==='ru'?'Digital-макеты · SVG':'Digital layouts · SVG')+'</a></div>';

function header(){
 const t=c();
 const links='<a href="'+url('/#projects')+'">'+t.nav.work+'</a><a href="'+url('/profile/')+'">'+t.nav.profile+'</a>'+(isPageListed('/abc')?'<a href="'+url('/abc/')+'">'+t.nav.abc+'</a>':'');
 return '<a class="skip-link" href="#main">'+(language==='ru'?'К содержимому':'Skip to content')+'</a><header class="site-header"><div class="container header-inner"><a class="brand" href="'+url('/')+'" aria-label="'+t.name+' — '+(language==='ru'?'главная':'home')+'">'+t.name+'</a><nav class="desktop-nav" aria-label="'+(language==='ru'?'Основная навигация':'Main navigation')+'">'+links+'</nav><div class="header-tools"><button class="language-switch" data-language aria-label="'+(language==='ru'?'Switch to English':'Переключить на русский')+'"><span class="'+(language==='ru'?'':'inactive')+'">RU</span><span class="separator" aria-hidden="true">/</span><span class="'+(language==='en'?'':'inactive')+'">EN</span></button><a class="pill dark" href="mailto:'+contact.email+'">'+t.nav.contact+'</a><button class="menu-button" data-menu aria-label="'+t.nav.menu+'" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button></div></div></header><nav class="mobile-nav" id="mobile-menu" aria-label="'+(language==='ru'?'Мобильная навигация':'Mobile navigation')+'">'+links+'<a class="mobile-contact" href="mailto:'+contact.email+'">'+contact.email+'</a></nav>';
}
function footer(includeContact=true){
 const t=c();
 return (includeContact?'<section class="contact-section" id="contact"><div class="container contact-layout"><div><h2>'+lines(t.contact.title)+'</h2><p class="contact-copy">'+t.contact.text+'</p></div><div class="contact-links"><a class="contact-email" href="mailto:'+contact.email+'">'+contact.email+'</a><div class="secondary-links">'+external('https://t.me/'+contact.telegram,'@'+contact.telegram)+'<button class="copy-button" data-copy>'+t.contact.copy+'</button></div></div></div></section>':'')+'<footer class="site-footer"><div class="container footer-inner"><span>'+t.footer.copyright+'</span><span>'+t.footer.note+'</span><div class="footer-links"><a class="footer-link" href="'+url('/profile/')+'">'+t.nav.profile+'</a><a class="footer-link" href="#top">'+t.footer.top+'</a></div></div></footer>';
}
function stats(){return '<div class="profile-summary">'+c().home.stats.map(item=>'<div><strong>'+item[0]+'</strong><p>'+item[1]+'</p></div>').join('')+'<p class="profile-text">'+c().home.bio+'</p></div>';}
function cards(items,extra=''){
 return items.map((p,index)=>{
  const q=p[language],cover=p.id==='salad'?'vegetable-basket.webp':'hero.webp';
  const size=p.assetSizes?.[cover]||{width:1536,height:1024};
  const alt=p.id==='salad'?(language==='ru'?'Salad Society: корзина местных овощей с фирменным ярлыком «От земли к столу».':'Salad Society: a basket of local vegetables with a branded “From soil to table” tag.'):q.heroAlt;
  return '<a class="project-card project-card-'+p.id+' '+extra+((index===0||(items.length%2===0&&index===items.length-1))&&extra==='selected-card'?' selected-lead':'')+'" href="'+url('/projects/'+p.slug+'/')+'"><div class="project-cover has-art"><img src="/assets/cases/'+p.id+'/'+cover+'" alt="'+escape(alt)+'" width="'+size.width+'" height="'+size.height+'" loading="lazy" decoding="async"></div><div class="project-card-copy"><h3 class="project-title">'+escape(p.brand)+'</h3><p class="project-card-description">'+escape(q.card)+'</p><p class="project-meta">'+escape(q.category)+'</p></div></a>';
 }).join('');
}
function home(){
 const t=c(),h=t.home;
 return '<main id="main"><div class="container"><section class="home-hero"><p class="eyebrow">'+t.role+'</p><h1>'+lines(h.title)+'</h1><p class="hero-intro">'+h.intro+'</p><div class="actions">'+buttonLink('/#projects',h.cta,'dark')+buttonLink('/profile/',h.cv)+'</div></section>'+stats()+
 (isPageListed('/abc')?'<section class="section home-feature" aria-labelledby="feature-title"><div class="section-heading"><h2 id="feature-title">'+h.featureLabel+'</h2><a class="text-link small" href="'+url('/abc/')+'">'+t.nav.abc+'</a></div><a class="feature-link" href="'+url('/abc/')+'"><div class="feature-image"><img src="/assets/abc-editions/editions-overview-'+language+'.svg" alt="'+t.abc.heroAlt+'" width="1800" height="1050" fetchpriority="high">'+(h.independent?'<span class="image-badge">'+escape(h.independent)+'</span>':'')+'</div><div class="feature-caption"><p class="eyebrow">ABC Co</p><h3>'+h.featureTitle+'</h3><p>'+h.featureText+'</p><span class="feature-read">'+(language==='ru'?'Смотреть проект':'View the project')+'</span></div></a></section>':'')+
 '<section class="'+(isPageListed('/abc')?'section-bottom':'section')+'" id="projects" aria-labelledby="projects-title"><div class="section-heading"><h2 id="projects-title">'+h.workTitle+'</h2><p>'+h.workText+'</p></div><div class="project-grid selected-grid">'+cards(featured,'selected-card')+'</div><p class="empty-caption">'+h.workNote+'</p><details class="project-archive" id="more-projects"><summary><span>'+h.archiveTitle+'</span><span class="archive-count">'+h.archiveOpen+'</span><span class="archive-symbol" aria-hidden="true"></span></summary><p class="archive-intro">'+h.archiveText+'</p><div class="project-grid archive-grid">'+cards(archive,'archive-card')+'</div></details></section>'+
 '<section class="portfolio-downloads"><div><h2>'+h.downloadTitle+'</h2><p>'+(isPageListed('/abc')?h.downloadText:h.downloadTextGeneral)+'</p></div><div class="download-options"><div class="actions">'+pdfLink('portfolio',h.portfolioPdf,'dark')+pdfLink('cv',h.cvPdf)+'</div>'+materialDownloads()+'</div></section></div></main>'+footer();
}
function breadcrumb(label){return '<div class="breadcrumb"><a href="'+url('/')+'">'+(language==='ru'?'Главная':'Home')+'</a><span class="slash" aria-hidden="true">/</span><span>'+escape(label)+'</span></div>';}
function profile(){
 const t=c(),p=t.profile;
 const sections=p.sections.map(section=>'<section class="resume-block"><h2>'+escape(section.title)+'</h2><div>'+(section.text?section.text.map(x=>'<p>'+escape(x)+'</p>').join(''):section.items.map(x=>'<div class="resume-sub"><h3>'+escape(x[0])+'</h3><p>'+escape(x[1])+'</p></div>').join(''))+'</div></section>').join('');
 const projectExperience=(items,title)=>'<section class="resume-project-group"><h2>'+escape(title)+'</h2><div>'+items.map(x=>{const q=x[language];return '<article class="resume-project"><div><h3><a href="'+url('/projects/'+x.slug+'/')+'">'+escape(x.brand)+'</a></h3><p class="resume-project-role">'+escape(q.role)+'</p>'+(q.status?'<p class="resume-project-status">'+escape(q.status)+'</p>':'')+'</div><div><p>'+escape(q.text)+'</p><a class="text-link resume-case-link" href="'+url('/projects/'+x.slug+'/')+'">'+escape(p.caseLink)+'</a></div></article>';}).join('')+'</div></section>';
 const practice='<section class="resume-experience"><div class="resume-experience-heading"><div><h2>'+escape(p.practiceTitle)+'</h2><p class="resume-practice-period">'+escape(p.practicePeriod)+'</p></div><div><p class="resume-practice-format">'+escape(p.practiceFormat)+'</p><p>'+escape(p.practiceIntro)+'</p></div></div>'+projectExperience(resumeProjects.filter(x=>x.kind==='employment'),p.employmentTitle)+projectExperience(resumeProjects.filter(x=>x.featured&&x.kind!=='employment'),p.selectedTitle)+projectExperience(resumeProjects.filter(x=>!x.featured),p.additionalTitle)+(isPageListed('/abc')?'<article class="resume-abc"><div><p class="eyebrow">ABC Co.</p><h3>'+escape(p.abcTitle)+'</h3></div><div><p>'+escape(p.abcText)+'</p><a class="text-link resume-case-link" href="'+url('/abc/')+'">'+escape(p.abc)+'</a></div></article>':'')+'</section>';
 const portrait='<figure class="resume-portrait"><img src="/assets/profile/mikhael-zaidman-portrait.png" width="1367" height="2048" alt="'+escape(p.portraitAlt)+'" fetchpriority="high" decoding="async"></figure>';
 return '<main id="main" class="container"><section class="page-hero">'+breadcrumb(t.nav.profile)+'<div class="resume-head"><div><p class="eyebrow">'+t.role+'</p><h1>'+lines(p.title)+'</h1><p class="role">'+p.target+'</p><p class="body-copy">'+p.intro+'</p><div class="actions no-print">'+pdfLink('cv',p.print,'dark')+pdfLink('portfolio',p.portfolio)+'</div><p class="small muted no-print" style="margin-top:14px">'+p.printNote+'</p></div><aside class="resume-aside">'+portrait+'<div class="resume-contact"><a class="text-link" href="mailto:'+contact.email+'">'+contact.email+'</a>'+external('https://t.me/'+contact.telegram,'@'+contact.telegram)+'<span class="small muted">Brand Designer &amp; Art Director</span>'+(isPageListed('/abc')?buttonLink('/abc/',p.abc,'outline'):'')+'</div></aside></div></section>'+stats()+'<div class="section resume-body">'+practice+sections+'</div><div class="resume-page-print no-print"><button class="pill" data-print>'+p.printPage+'</button></div></main>'+footer(false);
}
function shell(project){
 const renderer=project.id==='revolt'?renderRevolt:project.id==='effect'?renderEffect:renderStudy;
 return renderer(project,language,{url,breadcrumb,footer,next:portfolioOrder[(portfolioOrder.indexOf(project)+1)%portfolioOrder.length]});
}
function seasonPanel(){
 const a=c().abc,s=a.seasons[seasonIndex];
 return '<div class="season-art" style="--color1:'+s.colors[0]+';--color2:'+s.colors[1]+';--color3:'+s.colors[2]+'" role="img" aria-label="'+escape(s.name+' — '+s.names.join(', '))+'"><div class="color-field"></div><div class="season-paper"><span class="specimen-abc">abc</span><div class="specimen-title">'+lines(s.sample)+'</div><div class="specimen-art"></div><div class="specimen-foot"><span>'+s.caption+'</span><span>ABC CO.</span></div></div></div><div class="season-info"><p class="eyebrow">'+s.tab+'</p><h3>'+s.name+'</h3><p>'+s.desc+'</p><div class="swatch-row">'+s.colors.map((hex,i)=>'<div class="swatch"><div class="swatch-color" style="--swatch:'+hex+'"></div><span>'+s.names[i]+'</span><span>'+hex+'</span></div>').join('')+'</div><p class="inline-note">'+a.seasonNote+'</p></div>';
}
function svgFilter(){return '<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><filter id="pigment" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".013 .023" numOctaves="3" seed="12" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="105" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>';}
function tabs(kind,items,selected){return '<div class="tabs" role="tablist" aria-label="'+(kind==='day'?(language==='ru'?'Моменты дня':'Moments of the day'):(language==='ru'?'Сезонные палитры':'Seasonal palettes'))+'" data-tabs="'+kind+'">'+items.map((item,i)=>'<button class="tab" type="button" role="tab" id="'+kind+'-tab-'+i+'" aria-controls="'+kind+'-panel" aria-selected="'+(i===selected)+'" tabindex="'+(i===selected?'0':'-1')+'" data-index="'+i+'">'+item.tab+'</button>').join('')+'</div>';}
function abc(){
 return renderABC(language,{url,breadcrumb,footer,svgFilter,seasonTabs:()=>tabs('season',c().abc.seasons,seasonIndex),seasonPanel,seasonIndex});
}
function render(){
 const project=projects.find(p=>currentPath==='/projects/'+p.slug);
 const page=currentPath==='/abc'?'abc':currentPath==='/profile'?'profile':currentPath==='/experiments'?'experiments':project?'project':'home';
 document.documentElement.lang=language;
 document.title=page==='home'?c().name+' — '+(language==='ru'?'Портфолио':'Portfolio')+' · '+c().role:(page==='abc'?'ABC — '+c().abc.title.replace('\n',' '):page==='profile'?c().nav.profile:page==='experiments'?c().nav.research:project?project[language].title:c().role)+' | '+c().name;
 const description=page==='abc'?c().abc.intro:page==='profile'?c().profile.intro:page==='experiments'?(language==='ru'?'Авторские исследования типографики, материального цвета и движения. Интерактивные графические эксперименты Михаэля Зайдмана.':'Studies in typography, material colour and motion. Interactive graphic experiments by Mikhael Zaidman.'):project?project[language].subtitle:c().home.intro;
 document.querySelector('meta[name="description"]')?.setAttribute('content',description);
 document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);
 document.querySelector('meta[property="og:description"]')?.setAttribute('content',description);
 document.querySelector('meta[property="og:site_name"]')?.setAttribute('content',c().name+' — Brand Designer & Art Director');
 document.querySelector('meta[property="og:locale"]')?.setAttribute('content',language==='ru'?'ru_RU':'en_US');
 document.querySelector('meta[property="og:locale:alternate"]')?.setAttribute('content',language==='ru'?'en_US':'ru_RU');
 root.innerHTML=header()+(page==='abc'?abc():page==='profile'?profile():page==='experiments'?renderExperiments(language,{url,breadcrumb,footer}):project?shell(project):home());
 document.querySelectorAll('.desktop-nav a,.mobile-nav a').forEach(a=>{const target=new URL(a.href,location.origin);if(target.pathname.replace(/\/+$/,'')===currentPath&&!target.hash)a.setAttribute('aria-current','page');});
 bind();
}
function toast(message){
 document.querySelector('.toast')?.remove();const el=document.createElement('div');el.className='toast';el.setAttribute('role','status');el.textContent=message;document.body.appendChild(el);setTimeout(()=>el.remove(),3000);
}
function closeMenu(){const menu=document.querySelector('.mobile-nav');menu?.classList.remove('open');const b=document.querySelector('[data-menu]');b?.setAttribute('aria-expanded','false');b?.setAttribute('aria-label',c().nav.menu);}
function captureView(){
 const experiment={};
 ['type','color','tempo'].forEach(kind=>{const selected=document.querySelector('[data-exp-'+kind+'][aria-pressed="true"]');if(selected)experiment[kind]=selected.getAttribute('data-exp-'+kind);});
 return {
  details:[...document.querySelectorAll('details')].map((x,i)=>x.open?i:-1).filter(i=>i>=0),
  originalSpaces:[...document.querySelectorAll('[data-abc-space]')].filter(x=>x.querySelector('[data-space-mode="before"]').getAttribute('aria-pressed')==='true').map(x=>x.dataset.abcSpace),
  motion:[...document.querySelectorAll('[data-motion]')].map(x=>x.classList.contains('is-paused')),
  experiment,grid:document.querySelector('[data-exp-grid]')?.getAttribute('aria-pressed')==='true',
  craftMode:document.querySelector('[data-craft-mode][aria-pressed="true"]')?.dataset.craftMode,
  saladIngredient:document.querySelector('[data-salad-ingredient][aria-pressed="true"]')?.dataset.saladIngredient,
  saladSide:document.querySelector('[data-salad-side][aria-pressed="true"]')?.dataset.saladSide,
  effectProduct:document.querySelector('[data-effect-product][aria-pressed="true"]')?.dataset.effectProduct,
  effectMode:document.querySelector('[data-effect-view][aria-pressed="true"]')?.dataset.effectView,
  revoltProduct:document.querySelector('[data-revolt-product][aria-pressed="true"]')?.dataset.revoltProduct,
  revoltNavigation:document.querySelector('[data-revolt-navigation][aria-pressed="true"]')?.dataset.revoltNavigation,
  revoltLookbook:document.querySelector('[data-revolt-lookbook][aria-pressed="true"]')?.dataset.revoltLookbook,
  jersey:document.querySelector('[data-jersey-studio]')?Object.fromEntries(['colour','graphic','view','zone'].map(kind=>[kind,document.querySelector('[data-jersey-studio]').getAttribute('data-jersey-current-'+kind)])):null,
  experimentPaused:document.querySelector('[data-exp-pause]')?.getAttribute('aria-pressed')==='true'
 };
}
function restoreView(state){
 const details=[...document.querySelectorAll('details')];state.details.forEach(i=>{if(details[i])details[i].open=true;});
 state.originalSpaces.forEach(i=>document.querySelector('[data-abc-space="'+i+'"] [data-space-mode="before"]')?.click());
 document.querySelectorAll('[data-motion]').forEach((el,i)=>{const paused=state.motion[i];if(typeof paused!=='boolean'||restoreStudyMotion(el,paused))return;const b=el.querySelector('[data-motion-toggle]');if(!b?.disabled&&el.classList.contains('is-paused')!==paused)b?.click();});
 Object.entries(state.experiment).forEach(([kind,value])=>document.querySelector('[data-exp-'+kind+'="'+value+'"]')?.click());
 if(state.grid)document.querySelector('[data-exp-grid]')?.click();
 if(state.craftMode)document.querySelector('[data-craft-mode="'+state.craftMode+'"]')?.click();
 if(state.saladIngredient)document.querySelector('[data-salad-ingredient="'+state.saladIngredient+'"]')?.click();
 if(state.saladSide)document.querySelector('[data-salad-side="'+state.saladSide+'"]')?.click();
 if(state.effectProduct!==undefined)document.querySelector('[data-effect-product="'+state.effectProduct+'"]')?.click();
 if(state.effectMode!==undefined)document.querySelector('[data-effect-view="'+state.effectMode+'"]')?.click();
 if(state.revoltProduct!==undefined)document.querySelector('[data-revolt-product="'+state.revoltProduct+'"]')?.click();
 if(state.revoltNavigation!==undefined)document.querySelector('[data-revolt-navigation="'+state.revoltNavigation+'"]')?.click();
 if(state.revoltLookbook!==undefined)document.querySelector('[data-revolt-lookbook="'+state.revoltLookbook+'"]')?.click();
 if(state.jersey)for(const kind of ['colour','graphic','view','zone']){const value=state.jersey[kind];if(value!==null&&value!=='')document.querySelector('[data-jersey-'+kind+'="'+value+'"]:not(:disabled)')?.click();}
 const pause=document.querySelector('[data-exp-pause]');if(pause&&!pause.disabled&&(pause.getAttribute('aria-pressed')==='true')!==state.experimentPaused)pause.click();
}
function bind(){
 bindStudy(language);
 bindRevolt(language);
 bindEffect(language);
 bindABC(language);
 bindExperiments(language);
 document.querySelector('[data-language]')?.addEventListener('click',()=>{
  const y=scrollY,state=captureView();language=language==='ru'?'en':'ru';try{localStorage.setItem('mz-language',language);}catch{}
  const target=new URL(location.href);target.searchParams.set('lang',language);history.replaceState(null,'',target);render();restoreView(state);window.scrollTo({top:y,behavior:'instant'});document.querySelector('[data-language]')?.focus({preventScroll:true});
 });
 document.querySelector('[data-menu]')?.addEventListener('click',event=>{const isOpen=document.querySelector('.mobile-nav').classList.toggle('open');event.currentTarget.setAttribute('aria-expanded',String(isOpen));event.currentTarget.setAttribute('aria-label',isOpen?c().nav.close:c().nav.menu);});
 document.querySelectorAll('.mobile-nav a').forEach(a=>a.addEventListener('click',closeMenu));
 document.querySelector('[data-copy]')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(contact.email);toast(c().contact.copied);}catch{toast(c().contact.failed);}});
 document.querySelector('[data-print]')?.addEventListener('click',()=>window.print());
 document.querySelectorAll('[data-tabs]').forEach(group=>{
  const activate=(button,focus=false)=>{const index=Number(button.dataset.index);const kind=group.dataset.tabs;seasonIndex=index;group.querySelectorAll('[role="tab"]').forEach(tab=>{const selected=tab===button;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;});const panel=document.getElementById(kind+'-panel');panel.innerHTML=seasonPanel();panel.setAttribute('aria-labelledby',button.id);if(focus)button.focus();};
  group.querySelectorAll('[role="tab"]').forEach(button=>button.addEventListener('click',()=>activate(button)));
  group.addEventListener('keydown',event=>{const buttons=[...group.querySelectorAll('[role="tab"]')];const index=buttons.indexOf(document.activeElement);if(index<0)return;let next;if(event.key==='ArrowRight')next=(index+1)%buttons.length;if(event.key==='ArrowLeft')next=(index-1+buttons.length)%buttons.length;if(event.key==='Home')next=0;if(event.key==='End')next=buttons.length-1;if(next!==undefined){event.preventDefault();activate(buttons[next],true);}});
 });
}
document.addEventListener('keydown',event=>{if(event.key==='Escape'){const wasOpen=document.querySelector('.mobile-nav.open');closeMenu();if(wasOpen)document.querySelector('[data-menu]')?.focus();}});
window.addEventListener('resize',()=>{if(innerWidth>800)closeMenu();});
render();
if(location.hash){requestAnimationFrame(()=>{try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();}catch{}});}
