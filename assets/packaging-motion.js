/* Native brand geometry: an architectural arch and a repeated pastry edge. */
const packagingMotionCopy={
 dome:{
  ru:{title:'Арка задаёт движение.',intro:'Четверти круга собираются в цельную арку, а затем снова раскрываются. Короткий цикл продолжает архитектурную идею 23 DOME в экранных анонсах кафе.',description:'23 DOME: две кобальтовые четверти круга плавно поворачиваются и соединяются с прямым основанием в арку. Название и фраза «İyi düşünülmüş bir mola» остаются неподвижными.',foot:'Хорошо продуманная пауза.',label:'КОФЕ / ДЕСЕРТЫ / МЕСТО ДЛЯ ПАУЗЫ'},
  en:{title:'An arch sets things in motion.',intro:'Quarter-circles come together as a complete arch, then open out again. A short loop extends the architectural idea of 23 DOME into the café’s digital announcements.',description:'23 DOME: two cobalt quarter-circles rotate gently and join a straight base to form an arch. The name and the words “İyi düşünülmüş bir mola” remain still.',foot:'A well-considered pause.',label:'COFFEE / DESSERTS / A PLACE TO PAUSE'}
 },
 hanci:{
  ru:{title:'Полукруг задаёт ритм.',intro:'Прямая граница цвета постепенно превращается в знакомый волнообразный край. Мягкое движение продолжает тот же мотив, который объединяет коробки, стаканы и упаковочную бумагу Hancı.',description:'Hancı: сливочные полукруги по очереди поднимаются и опускаются, собирая фирменный волнообразный край на вишнёвом поле. Название пекарни и фраза «Her güne biraz özen» остаются неподвижными.',foot:'Немного заботы в каждом дне.',label:'ОДНА ФОРМА. ТЁПЛЫЙ ХАРАКТЕР.'},
  en:{title:'A semicircle sets the rhythm.',intro:'A straight colour boundary gradually becomes the familiar scalloped edge. This gentle movement extends the motif shared by Hancı’s boxes, cups and wrapping paper.',description:'Hancı: cream semicircles rise and settle in sequence to form the signature scalloped edge against a cherry field. The bakery name and “Her güne biraz özen” remain still.',foot:'A little care, every day.',label:'ONE SHAPE. A WARM CHARACTER.'}
 }
};

function domeVisual(q){
 return '<div class="packaging-motion-header dome-motion-header"><span class="dome-motion-brand">23<span>DOME</span></span><span class="packaging-motion-kicker">COFFEE HOUSE</span></div><div class="dome-motion-composition"><div class="dome-motion-copy"><p>İyi düşünülmüş<br>bir mola.</p><span>'+q.foot+'</span></div><svg class="dome-motion-arch" viewBox="0 0 540 460" width="540" height="460" focusable="false"><path class="dome-motion-ground" d="M65 417H475"/><g class="dome-motion-base"><path d="M100 250H440V400H100Z" fill="#214CCB"/></g><g class="dome-motion-quarter dome-motion-quarter-left"><path d="M100 250A170 170 0 0 1 270 80V250Z" fill="#214CCB"/></g><g class="dome-motion-quarter dome-motion-quarter-right"><path d="M270 80A170 170 0 0 1 440 250H270Z" fill="#214CCB"/></g></svg></div>';
}

function hanciVisual(q){
 const edge=Array.from({length:10},(_,i)=>'<circle class="hanci-motion-repeat" style="--repeat:'+i+'" cx="'+(i*150-75)+'" cy="80" r="75" fill="#F6EEDB"/>').join('');
 return '<div class="packaging-motion-header hanci-motion-header"><span class="packaging-motion-kicker">PASTANELERİ</span><span class="packaging-motion-kicker">'+q.label+'</span></div><div class="hanci-motion-centre"><span class="hanci-motion-wordmark">hancı</span><p>Her güne biraz özen.</p></div><div class="hanci-motion-edge"><svg viewBox="0 0 1200 240" width="1200" height="240" focusable="false"><path d="M0 80H1200V240H0Z" fill="#A51E2D"/>'+edge+'</svg></div>';
}

export function renderPackagingMotion(id,lang,labels){
 const q=packagingMotionCopy[id]?.[lang];if(!q)return '';
 const heading=id+'-motion-title',canvas=id+'-motion-canvas';
 return '<section class="study-section study-motion-section packaging-motion-section" id="study-motion" aria-labelledby="'+heading+'"><div class="study-section-title"><h2 id="'+heading+'">'+q.title+'</h2><p>'+q.intro+'</p></div><div class="study-motion packaging-motion packaging-motion-'+id+'" data-motion><div id="'+canvas+'" aria-hidden="true">'+(id==='dome'?domeVisual(q):hanciVisual(q))+'</div><p class="sr-only">'+q.description+'</p><div class="packaging-motion-footer"><p aria-hidden="true">'+(id==='dome'?q.label:q.foot)+'</p><button class="study-motion-toggle" type="button" data-motion-toggle data-pause="'+labels.pause+'" data-play="'+labels.play+'" aria-controls="'+canvas+'" aria-pressed="false">'+labels.pause+'</button></div></div></section>';
}
