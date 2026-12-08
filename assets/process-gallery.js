import {processNotes} from './process-notes.js';

const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

export function renderProcess(p,lang,figure){
 const q=processNotes[p.id]?.[lang];
 if(!q)return '';
 const single=q.images.length===1;
 const cards=q.images.map(x=>'<article class="case-process-card">'+
  figure('/assets/cases/'+p.id+'/'+x.src,x.alt,x.caption,'case-process-figure study-natural',false,p.assetSizes?.[x.src]||{width:1536,height:1024})+
  '<div class="case-process-note"><h3>'+esc(x.heading)+'</h3><p>'+esc(x.text)+'</p></div></article>').join('');
 return '<section class="case-process" id="case-process" aria-labelledby="case-process-title">'+
  '<div class="case-process-header"><div><p class="eyebrow">'+esc(q.eyebrow)+'</p><h2 id="case-process-title">'+esc(q.title)+'</h2></div><p>'+esc(q.intro)+'</p></div>'+
  '<div class="case-process-grid'+(single?' case-process-single':'')+'">'+cards+'</div>'+
  '<details class="case-process-details"><summary>'+esc(q.detailsTitle)+'</summary><div class="case-process-detail-body">'+q.details.map(x=>'<article><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></article>').join('')+'</div></details></section>';
}
