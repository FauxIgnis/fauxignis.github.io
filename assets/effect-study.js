import {figure,studyDialog,caseFocus} from './case-studies.js';
import {renderProcess} from './process-gallery.js';
import {renderEffectMotion} from './effect-motion.js';

const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const labels={
 ru:{
  role:'Моя роль',period:'Период работы',engagement:'Формат',range:'Ассортимент',identity:'Айдентика',formats:'Упаковка',craft:'Конструкция',history:'Развитие бренда',result:'Результат',view:'Разделы проекта',
  brand:'Продуктовый бренд',contribution:'Личная ответственность',system:'01 / Визуальный язык',assortment:'02 / Продуктовая система',extension:'03 / Расширение линейки',packaging:'04 / От саше к коробке',technical:'05 / Макет и производство',digital:'06 / Цифровая коммуникация',
  choose:'Выберите позицию',flavour:'Вкус',ingredient:'Строка ингредиента',code:'Постоянный код',constant:'Общие элементы',constantText:'Логотип, положение кода, типографическая иерархия и разрезанный круг.',variable:'Переменные элементы',variableText:'Название, цвет, ингредиент и сведения о конкретном продукте.',compare:'Рассмотреть все шесть позиций',packAlt:'Лицевая сторона саше Effect',packCaption:'Код, название и цвет обозначают один и тот же продукт на разных носителях.',
  extensionTitle:'Добавить продукт. Сохранить узнаваемость.',extensionText:'Новые вкусы получают собственные номера и цвета. Мастер-макет сохраняет привычный порядок чтения — от бренда и кода к вкусу и составу. Для ограниченного выпуска предусмотрен отдельный маркер.',
  techTitle:'У красивой упаковки есть рабочая сторона.',techText:'Лицевая сторона даёт быстрый ориентир. Оборот собирает подробные сведения. Зоны шва, открытия и переменной маркировки отделены от графики.',layout:'Лицевой макет',technicalView:'Сетка и оборот',techAlt:'Effect: сетка лицевой и оборотной стороны саше, швы, безопасное поле и переменные сведения.',techCaption:'Проектная конструкция 48 × 144 мм: швы по 6 мм, отдельные поля для обязательных сведений и переменной маркировки. Финальный шаблон сверяется с развёрткой производителя.',frontAlt:'Лицевые макеты трёх саше Effect.',frontCaption:'Одна иерархия для трёх позиций: бренд, код, знак, название и строка ингредиента.',
  detailTitle:'Один продукт — несколько форматов.',digitalTitle:'Та же система на другом экране.',digitalText:'В квадратной публикации и вертикальном анонсе сохраняются код, название и цвет. Соотношение элементов меняется вместе с форматом; продукт остаётся узнаваемым.',
  next:'Следующий проект',all:'Все проекты',profile:'Резюме',credits:'Михаэль Зайдман · Главный дизайнер Effect, 2022–2025',nda:'Effect приобретён крупной фармацевтической компанией в 2025 году. Название покупателя не раскрывается по условиям NDA.'
 },
 en:{
  role:'My role',period:'Tenure',engagement:'Engagement',range:'Product range',identity:'Identity',formats:'Packaging',craft:'Construction',history:'Brand development',result:'Outcome',view:'Project sections',
  brand:'Product brand',contribution:'Personal responsibility',system:'01 / Visual language',assortment:'02 / Product system',extension:'03 / Range expansion',packaging:'04 / From sachet to carton',technical:'05 / Artwork and production',digital:'06 / Digital communication',
  choose:'Choose a product',flavour:'Flavour',ingredient:'Ingredient line',code:'Permanent code',constant:'Shared elements',constantText:'Wordmark, code position, typographic hierarchy and the split-circle motif.',variable:'Variable elements',variableText:'Name, colour, ingredient and product-specific information.',compare:'Compare all six products',packAlt:'Effect sachet front',packCaption:'Code, name and colour identify the same product across different applications.',
  extensionTitle:'Add a product. Keep the recognition.',extensionText:'New flavours receive their own numbers and colours. The master artwork keeps the familiar reading order, from brand and code to flavour and ingredients. Limited releases have a separate edition marker.',
  techTitle:'Good packaging has a working side.',techText:'The front gives a clear point of identification. The reverse holds detailed information. Seal, opening and variable-marking areas remain separate from the graphics.',layout:'Front artwork',technicalView:'Grid and reverse',techAlt:'Effect sachet front and reverse grid, seals, safe zone and variable information.',techCaption:'Proposed 48 × 144 mm construction: 6 mm seals and dedicated fields for mandatory and variable information. The final template is checked against the manufacturer’s dieline.',frontAlt:'Front artwork for three Effect sachets.',frontCaption:'One hierarchy across three products: brand, code, symbol, name and ingredient line.',
  detailTitle:'One product, several formats.',digitalTitle:'The same system on a different screen.',digitalText:'Square posts and vertical announcements retain the product code, name and colour. The proportions adapt to the format while the product remains recognisable.',
  next:'Next project',all:'All projects',profile:'Résumé',credits:'Mikhael Zaidman · Head of Design at Effect, 2022–2025',nda:'Effect was acquired by a major pharmaceutical company in 2025. The buyer’s name is confidential under an NDA.'
 }
};

export function renderEffect(p,lang,helpers){
 const q=p[lang],t=labels[lang],base='/assets/cases/effect/',next=helpers.next,art=p.art[lang],suffix=lang==='en'?'.en.svg':'.svg';
 const size=name=>p.assetSizes?.[name]||{width:1600,height:1100};
 const img=(name,alt,caption,cls='',priority=false)=>figure(base+name,alt,caption,'effect-figure '+cls,priority,size(name));
 const board=(name,alt,caption)=>img(name+suffix,alt,caption,'effect-board');
 const heading=(label,title,text)=>'<div class="effect-section-heading"><div><p class="eyebrow">'+esc(label)+'</p><h2>'+esc(title)+'</h2></div><p>'+esc(text)+'</p></div>';
 const gallery=name=>q.gallery.find(x=>x.src===name+suffix)||q.gallery.find(x=>x.src.startsWith(name+'.'));
 const gal=name=>{const g=gallery(name);return board(name,g.alt,g.caption);};
 const first=q.assortment[0],mix=q.mixPack;
 const mixSection='<section class="effect-section effect-mix-section" id="effect-mix">'+heading(mix.label,mix.title,mix.intro)+img('mix-box.webp',mix.mockupAlt,mix.mockupCaption,'effect-mix-photo')+'<div class="effect-mix-features">'+mix.features.map(x=>'<article><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></article>').join('')+'</div><div class="effect-mix-insert-heading"><h3>'+esc(mix.insertTitle)+'</h3><p>'+esc(mix.insertText)+'</p></div>'+img('mix-insert'+suffix,mix.insertAlt,mix.insertCaption,'effect-board effect-mix-insert')+'<details class="effect-details effect-mix-sources"><summary>'+esc(mix.sourcesLabel)+'</summary><div><p>'+esc(mix.sourcesText)+'</p><p>'+mix.sources.map(x=>'<a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+esc(x.label)+'</a>').join('')+'</p></div></details></section>';
 const productButtons=q.assortment.map((x,i)=>'<button type="button" class="effect-product-button" data-effect-product="'+x.id+'" data-title="'+esc(x.title)+'" data-flavour="'+esc(x.flavour)+'" data-ingredient="'+esc(x.ingredient)+'" data-color="'+x.color+'" aria-pressed="'+(i===0)+'" aria-controls="effect-product-panel"><span class="effect-product-swatch" style="--swatch:'+x.color+'" aria-hidden="true"></span><span class="effect-product-code">'+x.id+'</span><span>'+esc(x.title)+'</span></button>').join('');
 const pack=figure(base+'pack-'+first.id+'.svg',t.packAlt+' '+first.id+' '+first.title,t.packCaption,'effect-pack-figure',false,{width:272,height:752});
 const technicalViews=[{id:'front',label:t.layout,file:'label-front.svg',alt:t.frontAlt,caption:t.frontCaption},{id:'technical',label:t.technicalView,file:'craft'+suffix,alt:t.techAlt,caption:t.techCaption}];
 const technicalButtons=technicalViews.map(x=>'<button type="button" data-effect-view="'+x.id+'" data-src="'+base+x.file+'" data-alt="'+esc(x.alt)+'" data-caption="'+esc(x.caption)+'" data-width="'+size(x.file).width+'" data-height="'+size(x.file).height+'" aria-pressed="'+(x.id==='technical')+'" aria-controls="effect-technical-panel">'+x.label+'</button>').join('');
 const nextSize=next.assetSizes?.['hero.webp']||{width:1536,height:1024};
 return '<main id="main" class="effect-page"><div class="container">'+
 '<section class="effect-hero">'+helpers.breadcrumb('Effect')+'<div class="effect-kicker"><span>'+t.brand+'</span><span>2022–2025</span></div><h1>'+esc(q.title)+'</h1><p class="effect-subtitle">'+esc(q.subtitle)+'</p><dl class="effect-meta"><div><dt>'+t.role+'</dt><dd>'+esc(q.role.split(' · ')[0])+'</dd></div><div><dt>'+t.engagement+'</dt><dd>'+esc(q.engagement)+'</dd></div><div><dt>'+t.period+'</dt><dd>2022–2025</dd></div></dl></section>'+
 img('hero.webp',q.heroAlt,q.heroCaption,'effect-hero-image',true)+
 '<nav class="effect-jump" aria-label="'+t.view+'">'+[['role',t.history],['identity',t.identity],['motion',lang==='ru'?'В движении':'In motion'],['range',t.range],['formats',t.formats],['mix',lang==='ru'?'Набор MIX':'MIX set'],['craft',t.craft]].map(([id,label])=>'<a href="#effect-'+id+'">'+label+'</a>').join('')+'</nav>'+caseFocus(p,lang)+
 '<section class="effect-section" id="effect-role">'+heading(t.contribution,q.contextTitle,q.context)+'<div class="effect-lifecycle">'+q.lifecycle.stages.map(x=>'<article><p class="effect-phase">'+esc(x.phase)+'</p><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></article>').join('')+'</div><div class="effect-responsibility"><h3>'+esc(q.contribution.title)+'</h3><p>'+esc(q.contribution.text)+'</p></div></section>'+
 '<section class="effect-section" id="effect-identity">'+heading(t.system,q.ideaTitle,q.idea)+board('system',art.systemAlt,art.systemCaption)+'</section>'+renderEffectMotion(p,lang)+
 '<section class="effect-section" id="effect-range">'+heading(t.assortment,q.assortmentTitle,q.assortmentIntro)+'<div class="effect-assortment" style="--effect-color:'+first.color+'"><div class="effect-product-controls" role="group" aria-label="'+t.choose+'">'+productButtons+'</div><div class="effect-product-display" id="effect-product-panel"><div class="effect-pack-stage">'+pack+'</div><div class="effect-product-info" aria-live="polite" aria-atomic="true"><p class="effect-product-index" data-effect-index>01</p><h3 data-effect-title>'+first.title+'</h3><dl><div><dt>'+t.flavour+'</dt><dd data-effect-flavour>'+esc(first.flavour)+'</dd></div><div><dt>'+t.ingredient+'</dt><dd data-effect-ingredient>'+esc(first.ingredient)+'</dd></div></dl><div class="effect-product-rules"><div><h4>'+t.constant+'</h4><p>'+t.constantText+'</p></div><div><h4>'+t.variable+'</h4><p>'+t.variableText+'</p></div></div></div></div></div><details class="effect-details effect-comparison"><summary>'+t.compare+'</summary>'+board('applications',art.applicationAlt,art.applicationCaption)+'</details></section>'+
 '<section class="effect-section" id="effect-extension">'+heading(t.extension,t.extensionTitle,t.extensionText)+gal('extension')+'</section>'+
 '<section class="effect-section" id="effect-formats">'+heading(t.packaging,t.detailTitle,q.summary)+img('detail.webp',q.detailAlt,q.detailCaption,'effect-detail-image')+'<div class="effect-applications">'+q.applications.map(x=>'<article><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></article>').join('')+'</div>'+gal('print-kit')+'</section>'+mixSection+
 '<section class="effect-section" id="effect-craft">'+heading(t.technical,t.techTitle,t.techText)+'<div class="effect-view-controls" role="group" aria-label="'+t.craft+'">'+technicalButtons+'</div><div id="effect-technical-panel">'+img('craft'+suffix,t.techAlt,t.techCaption,'effect-board')+'</div><details class="effect-details effect-production"><summary>'+esc(q.productionNotes.title)+'</summary><div class="effect-production-body"><p>'+esc(q.productionNotes.text)+'</p><div>'+q.productionNotes.items.map(x=>'<article><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></article>').join('')+'</div></div></details></section>'+
 renderProcess(p,lang,figure)+'<section class="effect-section" id="effect-digital">'+heading(t.digital,t.digitalTitle,t.digitalText)+gal('digital')+'</section>'+
 '<section class="effect-section effect-outcome">'+heading(t.result,q.resultTitle,q.result)+'<div class="effect-outputs">'+q.deliverables.map(x=>'<article><p class="effect-output-label">'+esc(x.value)+'</p><h3>'+esc(x.label)+'</h3><p>'+esc(x.detail)+'</p></article>').join('')+'</div><p class="effect-credit">'+t.credits+'</p></section>'+
 '<section class="study-next"><div><p class="eyebrow">'+t.next+'</p><a class="study-next-title" href="'+helpers.url('/projects/'+next.slug+'/')+'">'+esc(next.brand)+'</a><p>'+esc(next[lang].category)+'</p></div><a class="study-next-image" href="'+helpers.url('/projects/'+next.slug+'/')+'"><img src="/assets/cases/'+next.id+'/hero.webp" alt="'+esc(next[lang].heroAlt)+'" loading="lazy" width="'+nextSize.width+'" height="'+nextSize.height+'"></a></section><div class="study-back actions"><a class="pill" href="'+helpers.url('/#projects')+'">'+t.all+'</a><a class="pill outline" href="'+helpers.url('/profile/')+'">'+t.profile+'</a></div></div>'+studyDialog(lang)+'</main>'+helpers.footer();
}

export function bindEffect(lang){
 const page=document.querySelector('.effect-page');if(!page)return;
 const t=labels[lang],stage=page.querySelector('.effect-assortment'),panel=page.querySelector('#effect-product-panel');
 const buttons=[...page.querySelectorAll('[data-effect-product]')];
 const selectProduct=button=>{
  const d=button.dataset;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  stage.style.setProperty('--effect-color',d.color);
  const image=panel.querySelector('.effect-pack-figure img'),imageButton=panel.querySelector('[data-study-image]');
  image.src='/assets/cases/effect/pack-'+d.effectProduct+'.svg';image.alt=t.packAlt+' '+d.effectProduct+' '+d.title;imageButton.setAttribute('aria-label',image.alt);
  panel.querySelector('[data-effect-index]').textContent=d.effectProduct;
  panel.querySelector('[data-effect-title]').textContent=d.title;
  panel.querySelector('[data-effect-flavour]').textContent=d.flavour;
  panel.querySelector('[data-effect-ingredient]').textContent=d.ingredient;
 };
 buttons.forEach((button,index)=>{
  button.addEventListener('click',()=>selectProduct(button));
  button.addEventListener('keydown',event=>{
   let next;if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%buttons.length;
   if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index+buttons.length-1)%buttons.length;
   if(event.key==='Home')next=0;if(event.key==='End')next=buttons.length-1;
   if(next!==undefined){event.preventDefault();buttons[next].focus();selectProduct(buttons[next]);}
  });
 });
 const views=[...page.querySelectorAll('[data-effect-view]')],technical=page.querySelector('#effect-technical-panel');
 views.forEach(button=>button.addEventListener('click',()=>{
  const d=button.dataset;views.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const image=technical.querySelector('img'),imageButton=technical.querySelector('[data-study-image]');
  image.src=d.src;image.alt=d.alt;image.width=Number(d.width);image.height=Number(d.height);image.style.setProperty('--image-ratio',d.width+'/'+d.height);
  imageButton.setAttribute('aria-label',d.alt);imageButton.dataset.caption=d.caption;technical.querySelector('figcaption').textContent=d.caption;
 }));
}
