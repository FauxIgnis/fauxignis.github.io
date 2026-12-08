const editorialMotionCopy={
 salad:{
  ru:{title:'Живой ритм урожая.',intro:'Шесть ингредиентов собираются в подвижную серию: томат, баклажан, морковь, артишок, огурец и яйцо. У каждого свой ритм, а заголовок и знак сохраняют композицию.',description:'Salad Society: шесть ингредиентов покачиваются и приподнимаются по очереди, каждый на своём месте, рядом с надписью «Topraktan sofraya.» — «От земли к столу».',foot:'Местные продукты. Каждый день.'},
  en:{title:'The rhythm of a harvest.',intro:'Six ingredients form a moving series: tomato, aubergine, carrot, artichoke, cucumber and egg. Each has its own rhythm, while the headline and mark hold the composition together.',description:'Salad Society: six ingredients sway and rise in turn, each in its own space, beside the words “Topraktan sofraya.” — “From soil to table”.',foot:'Local produce. Every day.'}
 },
 folio:{
  ru:{title:'Сгиб задаёт ритм.',intro:'Шесть панелей раскрываются в одно типографическое поле. Название и оранжевая линия соединяют складную программу и графику фестиваля.',description:'FOLIO: шесть бумажных панелей плавно раскрываются и снова складываются. Бордовое название и оранжевая линия проходят через весь лист.',foot:'Читать. Встречаться. Сохранять.'},
  en:{title:'A rhythm set by the fold.',intro:'Six panels open into a single typographic field. The name and orange rule connect the folded programme with the festival’s graphics.',description:'FOLIO: six paper panels gently unfold and fold again. The burgundy name and orange rule run across the whole sheet.',foot:'Read. Meet. Keep.'}
 },
 kapka:{
  ru:{title:'Круг собирает серию.',intro:'Круг тарелки, кольцо чашки и цветной сектор превращаются в графический ритм. Формы меняют положение, сохраняя общую геометрию коллекции Around the Table.',description:'KAPKA: три композиции из кругов, колец и цветных секторов в кобальтовом, томатном и голубом цветах. Секторы поворачиваются внутри круглых форм, а силуэт чашки слегка меняет наклон.',foot:'AROUND THE TABLE',items:['ТАРЕЛКА','ЧАШКА','МИСКА']},
  en:{title:'A circle brings the series together.',intro:'The circle of a plate, the ring of a cup and a colour segment become a graphic rhythm. Their positions change while the geometry of the Around the Table collection stays coherent.',description:'KAPKA: three compositions of circles, rings and colour segments in cobalt, tomato and powder blue. The segments turn within circular forms while a cup silhouette tilts gently.',foot:'AROUND THE TABLE',items:['PLATE','CUP','BOWL']}
 }
};

function foldPanel(index){
 const direction=index===0?-1:index%2?2:-2;
 return '<div class="folio-motion-panel" style="--panel:'+index+';--fold-direction:'+direction+'"><div class="folio-motion-face"><span class="folio-motion-edition">BOOKS / PRINT / IDEAS</span><span class="folio-motion-word">FOLIO</span><span class="folio-motion-rule"></span><span class="folio-motion-baseline"></span></div>'+(index<5?foldPanel(index+1):'')+'</div>';
}

function renderKapkaShapes(q){
 const shapes=[
  '<defs><clipPath id="kapka-motion-plate-clip"><circle cx="120" cy="120" r="100"/></clipPath></defs><circle cx="120" cy="120" r="111" fill="#FFF1D8" stroke="#193CC5" stroke-width="6"/><circle cx="120" cy="120" r="103" fill="none" stroke="#193CC5" stroke-width="1"/><g clip-path="url(#kapka-motion-plate-clip)"><g class="kapka-motion-turn"><circle cx="172" cy="172" r="102" fill="#E44727"/></g></g>',
  '<g class="kapka-motion-cup"><circle cx="198" cy="120" r="23" fill="none" stroke="#193CC5" stroke-width="17"/><circle cx="108" cy="120" r="78" fill="#193CC5"/><circle cx="108" cy="120" r="61" fill="#FFF1D8"/><circle cx="108" cy="120" r="52" fill="none" stroke="#E44727" stroke-width="2"/><path d="M56 120a52 52 0 0 0 104 0Z" fill="#ACD1E8"/></g>',
  '<circle cx="120" cy="120" r="111" fill="#193CC5"/><circle cx="120" cy="120" r="99" fill="#FFF1D8"/><g class="kapka-motion-turn kapka-motion-turn-reverse"><path d="M120 21a99 99 0 0 1 0 198Z" fill="#ACD1E8"/><path d="M120 120V21a99 99 0 0 1 99 99Z" fill="#E44727"/></g><circle cx="120" cy="120" r="77" fill="none" stroke="#193CC5" stroke-width="1.5"/>'
 ];
 return '<div class="kapka-motion-header"><span>KAPKA</span><span>ENAMEL OBJECTS</span></div><div class="kapka-motion-table">'+shapes.map((shape,index)=>'<div class="kapka-motion-place"><svg viewBox="0 0 240 240" width="240" height="240" focusable="false">'+shape+'</svg><span class="kapka-motion-item"><span>0'+(index+1)+'</span>'+q.items[index]+'</span></div>').join('')+'</div><p class="kapka-motion-foot">'+q.foot+'</p>';
}

export function renderEditorialMotion(id,lang,labels){
 const q=editorialMotionCopy[id]?.[lang];if(!q)return '';
 const visual=id==='salad'?
  '<div class="salad-motion-header"><img class="salad-motion-logo" src="/assets/cases/salad/logo-clean.png" width="640" height="640" alt="" aria-hidden="true"><span>YEREL ÜRÜNLER / LOCAL PRODUCE</span></div><div class="salad-motion-copy"><p>Topraktan<br>sofraya.</p><span>From soil to table.</span></div><div class="salad-motion-harvest">'+['tomato','aubergine','carrot','artichoke','cucumber','egg'].map((name,index)=>'<div class="salad-motion-ingredient salad-motion-'+name+'" style="--ingredient:'+index+';--sway:'+(index%2?-1:1)+'"><img src="/assets/cases/salad/vegetable-'+name+'.svg" width="400" height="500" alt="" aria-hidden="true" decoding="async"></div>').join('')+'<span class="salad-motion-ground"></span></div><p class="salad-motion-foot">'+q.foot+'</p>':id==='folio'?
  '<div class="folio-motion-header"><span>FOLIO</span><span>BOOKS / PRINT / IDEAS</span></div><div class="folio-motion-perspective"><div class="folio-motion-sheet">'+foldPanel(0)+'</div></div><p class="folio-motion-foot">'+q.foot+'</p>':renderKapkaShapes(q);
 return '<section class="study-section study-motion-section editorial-motion-section" id="study-motion" aria-labelledby="editorial-motion-title"><div class="study-section-title"><h2 id="editorial-motion-title">'+q.title+'</h2><p>'+q.intro+'</p></div><div class="study-motion editorial-motion study-motion-'+id+'" data-motion><div class="editorial-motion-stage" id="'+id+'-motion-canvas" aria-hidden="true">'+visual+'</div><p class="sr-only">'+q.description+'</p><button class="study-motion-toggle" type="button" data-motion-toggle data-pause="'+labels.pause+'" data-play="'+labels.play+'" aria-controls="'+id+'-motion-canvas" aria-pressed="false">'+labels.pause+'</button></div></section>';
}
