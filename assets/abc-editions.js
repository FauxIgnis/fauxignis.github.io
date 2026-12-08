import {editionsCopy} from './abc-editions-data.js';
import {figure} from './case-studies.js';
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const names=['spring','summer','autumn','winter'];
const formats=['poster','cover','label'];
export const editionPalettes=[['#DCD86F','#9FC7AA','#007C77','#234E51','#EAB9B4','#F1EEE0'],['#2054BC','#4FBBD0','#EBCDB0','#E3979D','#233259','#F1EEDD'],['#8A2046','#D65B43','#522B5A','#D99845','#BE779A','#F2DFCA'],['#202F69','#25554C','#8887BF','#A7CED6','#C7C4D8','#ECEDEB']];
const sampleTitles={ru:[['Свет','и рост'],['Открытый','стол'],['Заметки','на полях'],['Время','читать']],en:[['Light','and growth'],['Open','table'],['Notes in','the margin'],['Time','to read']]};
const state={season:3,format:1,hideBrand:false};
let activeAudio=null;
const fieldURL=()=>'/assets/abc-editions/field-'+names[state.season]+'.webp';
const seasonTitle=lang=>editionsCopy[lang].seasonLabels[state.season];
const nameplate=()=>'<div class="ed-nameplate ed-brand"><span class="ed-mark">abc</span><span class="ed-imprint">ABC<br>EDITIONS</span></div>';
const editionFooter=lang=>'<div class="ed-print-foot"><span>'+esc(seasonTitle(lang))+'</span><span class="ed-brand">ABC CO.</span></div>';
const fieldImage=()=>'<img class="ed-field-image" src="'+fieldURL()+'" alt="" aria-hidden="true" width="1536" height="1024" decoding="async">';
function mainArtwork(lang){
 const title=sampleTitles[lang][state.season];
 return '<div class="ed-art-stage ed-format-'+formats[state.format]+(state.hideBrand?' ed-hide-brand':'')+'" style="--ed-field:url(\''+fieldURL()+'\')"><div class="ed-paper">'+nameplate()+'<div class="ed-print-title">'+title.map(esc).join('<br>')+'</div><div class="ed-print-window">'+fieldImage()+'</div>'+editionFooter(lang)+'</div></div>';
}
function buttons(kind,labels,selected){return '<div class="ed-controls" role="group" aria-label="'+esc(kind.label)+'">'+labels.map((x,i)=>'<button type="button" data-ed-'+kind.key+'="'+i+'" aria-pressed="'+(i===selected)+'">'+esc(x)+'</button>').join('')+'</div>';}
function seasonPanel(lang){
 const t=editionsCopy[lang],s=t.seasonalProgram[state.season];
 return '<div class="ed-season-layout"><div class="ed-visual-column"><div class="ed-stage-slot">'+mainArtwork(lang)+'</div><div class="ed-art-tools">'+buttons({label:t.formatLabel,key:'format'},t.formats,state.format)+'<button class="ed-brand-toggle" type="button" data-ed-brand aria-pressed="'+state.hideBrand+'">'+(state.hideBrand?t.showBrand:t.hideBrand)+'</button></div></div><div class="ed-season-copy"><p class="eyebrow">ABC EDITIONS / '+esc(seasonTitle(lang))+'</p><h3>'+esc(s.name)+'</h3><p class="ed-season-summary">'+esc(t.programSummary[state.season])+'</p><div class="ed-palette" aria-label="'+t.colourLabel+'">'+editionPalettes[state.season].map(hex=>'<span style="background:'+hex+'" title="'+hex+'"></span>').join('')+'</div><details class="abc-disclosure ed-program"><summary>'+t.programDetails+'</summary><div class="abc-disclosure-body"><dl class="ed-program-details">'+[['city',t.cityLabel],['culture',t.cultureLabel],['food',t.foodLabel]].map(([key,label])=>'<div><dt>'+label+'</dt><dd>'+esc(s[key])+'</dd></div>').join('')+'</dl></div></details><details class="abc-disclosure ed-sound-disclosure"><summary>'+t.soundTitle+'</summary><div class="abc-disclosure-body"><p>'+esc(s.sound)+'</p><audio controls preload="none" aria-label="'+t.soundLabel+' — '+esc(s.name)+'" src="/assets/abc-editions/audio/'+names[state.season]+'.mp3"><a href="/assets/abc-editions/audio/'+names[state.season]+'.mp3">'+t.soundFallback+'</a></audio><p class="ed-fine-note">'+t.soundNote+'</p></div></details></div></div>';
}
export function renderEditionNotes(lang){
 const t=editionsCopy[lang];
 return '<details class="abc-disclosure ed-cultural-note"><summary>'+t.cultureSummary+'</summary><div class="abc-disclosure-body"><p>'+t.culture+'</p><div class="ed-source-links"><a href="https://www.metmuseum.org/essays/seasonal-imagery-in-japanese-art" target="_blank" rel="noopener noreferrer">The Met · '+(lang==='ru'?'Сезонные образы':'Seasonal imagery')+'</a><a href="https://www.moma.pref.kanagawa.jp/wordpress/wp-content/uploads/2023-yoshimura-hiroshi-flyer.pdf" target="_blank" rel="noopener noreferrer">Kanagawa · Hiroshi Yoshimura</a></div></div></details>';
}
export function stopEditionsAudio(){if(activeAudio){activeAudio.pause();activeAudio=null;}}
export function renderEditions(lang){
 const t=editionsCopy[lang];
 return '<section class="editions-section" id="abc-editions"><div class="ed-section-intro"><div><p class="eyebrow">ABC EDITIONS</p><h2>'+t.programTitle+'</h2></div><p>'+t.programIntro+'</p></div><div class="ed-season-tabs" role="tablist" aria-label="'+(lang==='ru'?'Издания по сезонам':'Seasonal editions')+'">'+t.seasonLabels.map((s,i)=>'<button type="button" role="tab" id="ed-season-tab-'+i+'" data-ed-season="'+i+'" aria-selected="'+(i===state.season)+'" aria-controls="ed-season-panel" tabindex="'+(i===state.season?'0':'-1')+'">'+s+'</button>').join('')+'</div><div id="ed-season-panel" role="tabpanel" aria-labelledby="ed-season-tab-'+state.season+'" tabindex="0">'+seasonPanel(lang)+'</div></section>';
}
export function bindEditions(lang){
 stopEditionsAudio();
 const root=document.querySelector('#abc-editions');if(!root)return;
 const t=editionsCopy[lang],panel=root.querySelector('#ed-season-panel');
 function bindAudio(){const audio=panel.querySelector('audio');if(!audio)return;audio.volume=.55;audio.addEventListener('play',()=>{if(activeAudio&&activeAudio!==audio)activeAudio.pause();activeAudio=audio;});audio.addEventListener('ended',()=>{if(activeAudio===audio)activeAudio=null;});const detail=audio.closest('details');detail?.addEventListener('toggle',()=>{if(!detail.open)audio.pause();});}
 function repaintStage(){root.querySelector('.ed-stage-slot').innerHTML=mainArtwork(lang);}
 function activateSeason(i,focus=false){stopEditionsAudio();state.season=i;const tabs=[...root.querySelectorAll('[data-ed-season]')];tabs.forEach(b=>{const on=Number(b.dataset.edSeason)===i;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});const open=[...panel.querySelectorAll('details')].map(d=>d.open);panel.setAttribute('aria-labelledby','ed-season-tab-'+i);panel.innerHTML=seasonPanel(lang);panel.querySelectorAll('details').forEach((d,j)=>d.open=!!open[j]);bindAudio();if(focus)tabs[i].focus();}
 root.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-ed-season'))activateSeason(Number(b.dataset.edSeason));
  if(b.hasAttribute('data-ed-format')){state.format=Number(b.dataset.edFormat);repaintStage();root.querySelectorAll('[data-ed-format]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.edFormat)===state.format)));}
  if(b.hasAttribute('data-ed-brand')){state.hideBrand=!state.hideBrand;repaintStage();b.setAttribute('aria-pressed',String(state.hideBrand));b.textContent=state.hideBrand?t.showBrand:t.hideBrand;}
 });
 root.querySelector('.ed-season-tabs').addEventListener('keydown',event=>{const tabs=[...root.querySelectorAll('[data-ed-season]')],i=tabs.indexOf(document.activeElement);if(i<0)return;let next;if(event.key==='ArrowRight')next=(i+1)%4;if(event.key==='ArrowLeft')next=(i+3)%4;if(event.key==='Home')next=0;if(event.key==='End')next=3;if(next!==undefined){event.preventDefault();activateSeason(next,true);}});
 bindAudio();
}
if(typeof document!=='undefined'){document.addEventListener('visibilitychange',()=>{if(document.hidden)stopEditionsAudio();});window.addEventListener('pagehide',stopEditionsAudio);}
