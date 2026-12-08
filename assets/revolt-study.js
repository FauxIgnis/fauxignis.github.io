import {figure,studyDialog,caseFocus,artworkViewer} from './case-studies.js';

const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const lines=value=>esc(value).replace(/\n/g,'<br>');
const labels={
 ru:{role:'Моя роль',scope:'Направления',brand:'Создание бренда',system:'Визуальный язык',product:'Джерси и одежда',shoots:'Съёмки',community:'События',navigation:'Навигация',result:'Результат',view:'Разделы проекта',variants:['Типографика','Каллиграфия','Инверсия'],variantGroup:'Версия графики одежды',navModes:['Внутри площадки','Кофе-райд и кэмп'],navGroup:'Сценарий навигации',navCaption:'Вход, направление и обозначение зоны. Цвет объединяет носители, текст и стрелка определяют маршрут.',ridesCaption:'Точка встречи, выдача экипировки и кофе после маршрута. Тот же язык в другом контексте.',details:'Маршрут, размеры и материалы',journeyCaption:'Последовательность решений гостя: вход, регистрация и выбор активности. Схема показывает принцип маршрута.',productionCaption:'Форматы, поля и конструкция комплекта. Параметры крепления уточняются под конкретную площадку.',pdf:'Навигационный комплект · PDF',artworks:'Спортивная графика крупным планом',actionCaption:'Каллиграфическая форма проходит за фигурой райдера. Силуэт и движение становятся частью композиции.',wakeCaption:'Вейкбординг. Крупный гротеск, свободный рукописный акцент и фотография в действии.',participants:'участников',scale:'Масштаб событий',contribution:'Личный вклад',next:'Следующий проект',all:'Все проекты',profile:'Резюме',credits:'Михаэль Зайдман · Основатель, арт-дирекшен и графический дизайн'},
 en:{role:'My role',scope:'Disciplines',brand:'Building the brand',system:'Visual language',product:'Jersey & apparel',shoots:'Shoots',community:'Events',navigation:'Wayfinding',result:'Outcome',view:'Project sections',variants:['Typography','Calligraphy','Inversion'],variantGroup:'Apparel graphic version',navModes:['Inside the venue','Coffee ride & camp'],navGroup:'Wayfinding scenario',navCaption:'Entry, direction and destination. Colour connects the formats; type and arrows define the route.',ridesCaption:'Meeting point, equipment collection and coffee after the ride. The same language in a different setting.',details:'Journey, formats and materials',journeyCaption:'The guest’s decision sequence: entry, check-in and an activity. The diagram explains the route principle.',productionCaption:'Formats, margins and the kit’s construction. Fixings are adapted to the specific venue.',pdf:'Wayfinding kit · PDF',artworks:'A closer look at sports graphics',actionCaption:'Calligraphic form passes behind the rider. The silhouette and movement become part of the composition.',wakeCaption:'Wakeboarding. Bold type, a freehand accent and photography in action.',participants:'participants',scale:'Event scale',contribution:'My contribution',next:'Next project',all:'All projects',profile:'Résumé',credits:'Mikhael Zaidman · Founder, art direction and graphic design'}
};

function notes(items,extra=''){
 return '<div class="revolt-notes '+extra+'">'+items.map(n=>'<article><h3>'+esc(n.title)+'</h3><p>'+esc(n.text)+'</p></article>').join('')+'</div>';
}
function heading(data){
 return '<div class="revolt-section-heading"><div><p class="eyebrow">'+esc(data.label)+'</p><h2>'+esc(data.title)+'</h2></div><p class="revolt-intro">'+esc(data.intro)+'</p></div>';
}

const communityVideos=[
 {id:'MuFfDoBHIHc',title:'Revolt! / GESH',poster:'video-gesh.jpg'},
 {id:'b5aAfdkMVGw',title:'Revolt! / Atomic',poster:'video-atomic.jpg'},
 {id:'zkdBL52WXMM',title:'Revolt! / MUSTAG',poster:'video-mustag.jpg'}
];
function videoArchive(lang){
 const ru=lang==='ru';
 const copy=ru?{
  label:'Внутренний видеоархив',title:'Для своего сообщества.',
  intro:'Три видео из внутреннего контента Revolt. Они предназначены для участников сообщества и дополняют очные встречи и события; это не маркетинговые ролики.',
  player:'Внутреннее видео сообщества',play:'Смотреть',open:'Открыть на YouTube'
 }:{
  label:'Internal video archive',title:'Made for the community.',
  intro:'Three videos from Revolt’s internal content. Made for members of the community, they accompany its in-person gatherings and events; these are not marketing films.',
  player:'Internal community video',play:'Play',open:'Watch on YouTube'
 };
 return '<section class="revolt-section revolt-videos" id="revolt-videos">'+heading(copy)+
 '<div class="revolt-video-grid">'+communityVideos.map(video=>'<article class="revolt-video"><div class="revolt-video-player"><button type="button" class="revolt-video-launch" data-revolt-video="'+video.id+'" data-revolt-video-lang="'+lang+'" data-revolt-video-title="'+esc(video.title+' — '+copy.player)+'" aria-label="'+esc(copy.play+' '+video.title)+'"><img src="/assets/cases/revolt/'+video.poster+'" alt="" aria-hidden="true" width="1280" height="720" loading="lazy" decoding="async"><span class="revolt-video-preview-title" aria-hidden="true">'+esc(video.title)+'</span><span class="revolt-video-play" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48" focusable="false"><rect width="68" height="48" rx="12" fill="#f00"/><path d="M27 14 45 24 27 34Z" fill="#fff"/></svg></span></button></div><div class="revolt-video-caption"><h3>'+esc(video.title)+'</h3><a href="https://www.youtube.com/watch?v='+video.id+'" target="_blank" rel="noopener" aria-label="'+esc(copy.open+' — '+video.title)+'">'+copy.open+'</a></div></article>').join('')+'</div></section>';
}

const jerseyCopy={
 ru:{title:'Джерси / Drop 1',colour:'Цвет',black:'Чёрный',magenta:'Маджента',graphic:'Графика на спине',calligraphy:'Каллиграфия',type:'Типографика',side:'Ракурс макета',front:'Спереди',back:'Сзади',set:'Весь комплект',enlarge:'Открыть полный макет',availability:'Для мадженты — каллиграфическая версия.',help:'Смените цвет, графику и сторону, чтобы рассмотреть расположение принта.',detailTitle:'Положение графики',zones:['Грудь','Спина','Рукава'],zoneDescriptions:['Компактный логотип держит переднюю сторону спокойной. Его положение связано с осью горловины и центром изделия.','Крупный принт на спине становится главным жестом вещи. Каллиграфия и наборная версия предлагают два разных ритма в одной системе.','Небольшие знаки на рукавах поддерживают основную композицию. Их видно сбоку, когда тело и ткань находятся в движении.'],alt:'Макет джерси Revolt',caption:'Исходный макет комплекта: перед, спина и шорты. Графика сохранена без изменений.'},
 en:{title:'Jersey / Drop 1',colour:'Colour',black:'Black',magenta:'Magenta',graphic:'Back graphic',calligraphy:'Calligraphy',type:'Typography',side:'Artwork view',front:'Front',back:'Back',set:'Full set',enlarge:'Open the complete artwork',availability:'Magenta is shown in the calligraphic version.',help:'Change the colour, graphic and view to explore print placement.',detailTitle:'Graphic placement',zones:['Chest','Back','Sleeves'],zoneDescriptions:['A compact wordmark keeps the front composed. Its placement relates to the neckline and the centre of the garment.','The large back print is the garment’s main gesture. Calligraphy and typography offer two distinct rhythms within the same system.','Small sleeve marks continue the main composition. They become visible from the side as the body and fabric move.'],alt:'Revolt jersey artwork',caption:'Original complete flat: front, back and shorts. The supplied artwork is unchanged.'}
};
function jerseyViewer(lang){
 const t=jerseyCopy[lang],base='/assets/cases/revolt/';
 const buttons=(attribute,items,selected)=>items.map(([value,label,swatch])=>'<button type="button" data-jersey-'+attribute+'="'+value+'" aria-pressed="'+(value===selected)+'" aria-controls="jersey-render">'+(swatch?'<span class="jersey-swatch" style="background:'+swatch+'" aria-hidden="true"></span>':'')+esc(label)+'</button>').join('');
 return '<div class="jersey-studio" data-jersey-studio data-jersey-lang="'+lang+'"><div class="jersey-studio-header"><h3>'+t.title+'</h3><span data-jersey-state aria-live="polite" class="jersey-state">'+t.black+' / '+t.front+'</span></div>'+
 '<div class="jersey-stage" id="jersey-render"><svg class="jersey-drawing" data-jersey-drawing viewBox="110 270 900 440" role="img" aria-labelledby="jersey-drawing-title"><title id="jersey-drawing-title">'+t.alt+' — '+t.black+', '+t.front+'</title><defs><clipPath id="jersey-window" clipPathUnits="userSpaceOnUse"><rect data-jersey-window x="110" y="270" width="900" height="440"/></clipPath></defs><image clip-path="url(#jersey-window)" data-jersey-art href="'+base+'garment-symbol.webp" x="0" y="0" width="2048" height="1245"/></svg></div>'+
 '<div class="jersey-view-controls" role="group" aria-label="'+t.side+'">'+buttons('view',[['front',t.front],['back',t.back],['set',t.set]],'front')+'</div>'+
 '<div class="jersey-options"><div><p>'+t.colour+'</p><div class="jersey-option-group" role="group" aria-label="'+t.colour+'">'+buttons('colour',[['black',t.black,'#111111'],['magenta',t.magenta,'#E0006B']],'black')+'</div></div><div><p>'+t.graphic+'</p><div class="jersey-option-group" role="group" aria-label="'+t.graphic+'">'+buttons('graphic',[['calligraphy',t.calligraphy],['type',t.type]],'calligraphy')+'</div></div></div>'+
 '<p class="jersey-help" data-jersey-availability>'+t.help+'</p><details class="jersey-details"><summary>'+t.detailTitle+'</summary><div class="jersey-detail-controls" role="group" aria-label="'+t.detailTitle+'">'+buttons('zone',t.zones.map((v,i)=>[String(i),v]),'0')+'</div><p data-jersey-zone-description>'+t.zoneDescriptions[0]+'</p></details>'+
 '<button type="button" class="jersey-enlarge" data-study-image data-jersey-full data-caption="'+esc(t.caption)+'" aria-label="'+t.enlarge+'"><img src="'+base+'garment-symbol.webp" alt="'+t.alt+'" width="2048" height="1245" hidden>'+t.enlarge+'</button></div>';
}
function lookbook(p,lang,img){
 const ru=lang==='ru',items=[
 ['hoodie-pier.webp',ru?'У воды':'By the water',ru?'Свободный силуэт и крупный принт на спине. Одежда в повседневной жизни сообщества.':'A relaxed silhouette and a large back print. Apparel in the community’s everyday life.'],
 ['hoodie-portrait.webp',ru?'В городе':'In the city',ru?'Фронтальный знак на чёрном худи. Портрет из городской съёмки.':'The front wordmark on a black hoodie. A portrait from the city shoot.'],
 ['hoodie-back-detail.webp',ru?'Деталь':'Detail',ru?'Иерархия принта: название, номер дропа и короткое сообщение.':'Print hierarchy: brand name, drop number and a short message.'],
 ['athlete-wake.webp',ru?'На споте':'At the spot',ru?'Одежда Revolt в съёмке с участником вейк-сообщества.':'Revolt apparel photographed with a member of the wakeboarding community.'],
 ['coffee-cup.webp',ru?'После заезда':'After the ride',ru?'Стакан и кофр. Один знак на вещах повседневного окружения.':'A cup and an equipment case. One mark on everyday objects.']
 ];
 return '<div class="revolt-lookbook"><div class="revolt-lookbook-stage" id="revolt-lookbook-panels">'+items.map(([src,label,caption],i)=>'<div data-revolt-lookbook-panel="'+i+'"'+(i?' hidden':'')+'>'+img(src,caption,caption)+'</div>').join('')+'</div><div class="revolt-lookbook-side"><p class="eyebrow">'+(ru?'Фотографии проекта':'Project photography')+'</p><h3>'+(ru?'Один цвет. Разные ситуации.':'One colour. Different settings.')+'</h3><p>'+(ru?'Маджента остаётся точкой внимания в городе, у воды и в небольших предметах. Фотографии связывают графику с реальным размером вещи и её использованием.':'Magenta remains the focal point in the city, by the water and on small objects. Photography connects the graphics to the real scale of a garment and the way it is worn.')+'</p><div class="revolt-lookbook-thumbs" role="group" aria-label="'+(ru?'Выбор фотографии':'Choose a photograph')+'">'+items.map(([src,label],i)=>'<button type="button" data-revolt-lookbook="'+i+'" aria-pressed="'+(i===0)+'" aria-controls="revolt-lookbook-panels"><img src="/assets/cases/revolt/'+src+'" alt="" aria-hidden="true" loading="lazy" width="'+(p.assetSizes?.[src]?.width||1280)+'" height="'+(p.assetSizes?.[src]?.height||1920)+'"><span>'+label+'</span></button>').join('')+'</div></div></div>';
}

export function renderRevolt(p,lang,helpers){
 const q=p[lang],t=labels[lang],base='/assets/cases/revolt/',next=helpers.next;
 const detail=lang==='ru'?{
  range:'Изделия',graphicDetails:'Раскладки принтов и варианты цвета',production:'Работа с производством',
  fabricAlt:'Готовый чёрный свитшот Revolt на канате: крупный маджентовый принт на спине.',fabricCaption:'Свитшот Revolt. Масштаб принта, поверхность ткани и готовое изделие.',
  back:'Лонгслив. Визуализация посадки и принта на спине.',front:'Футболка. Визуализация компактного знака на груди.',
  shorts:'Шорты. Визуализация нанесения на ткань.',hat:'Панама. Визуализация знака на компактной поверхности.',cap:'Кепка. Визуализация графики на вельвете.',
  athlete:'Одежда Revolt в съёмке с участником вейк-сообщества.',cup:'Стакан Revolt. Печатный носитель в повседневном окружении.',
  city:'Городская съёмка и поездки',print:'Бирка, упаковочная лента и бумага. Разработка печатного комплекта.',
  printDetail:'Бирка 70 × 100 мм: две стороны, поля и иерархия информации.',printOpen:'Рассмотреть размеры и подготовку макета',
  productionPoints:[['Материал','Учитываю поверхность, фактуру и условия использования носителя.'],['Макет','Разделяю графику, размеры размещения и технические пояснения.'],['Подрядчик','Самостоятельно согласовываю макеты с печатными фабриками и мастерскими.']]
 }:{
  range:'Products',graphicDetails:'Print placement and colour variants',production:'Working with production',
  fabricAlt:'A finished black Revolt sweatshirt hanging over a rope, with a large magenta back print.',fabricCaption:'Revolt sweatshirt. Print scale, fabric surface and the finished garment.',
  back:'Long sleeve. A visualisation of fit and the back print.',front:'T-shirt. A visualisation of the compact chest mark.',
  shorts:'Shorts. A visualisation of the print on fabric.',hat:'Bucket hat. A visualisation of the mark on a small surface.',cap:'Cap. A visualisation of graphics on corduroy.',
  athlete:'Revolt apparel photographed with a member of the wakeboarding community.',cup:'Revolt cup. A printed application in an everyday setting.',
  city:'City photography and trips',print:'Swing tag, packaging band and tissue. A print development set.',
  printDetail:'70 × 100 mm tag: two sides, margins and information hierarchy.',printOpen:'View dimensions and artwork preparation',
  productionPoints:[['Material','Consider the surface, texture and conditions of use.'],['Artwork','Separate graphics, placement dimensions and technical notes.'],['Production partners','Coordinate artwork directly with print factories and workshops.']]
 };
 const img=(name,alt,caption,extra='',priority=false)=>figure(base+name,alt,caption,'revolt-figure '+extra,priority,p.assetSizes?.[name]||{width:1800,height:1160});
 const fig=(f,extra='')=>img(f.src,f.alt,f.caption,extra);
 const controls=(kind,items,group)=>'<div class="revolt-controls" role="group" aria-label="'+esc(group)+'">'+items.map((label,i)=>'<button type="button" data-revolt-'+kind+'="'+i+'" aria-pressed="'+(i===0)+'" aria-controls="revolt-'+kind+'-panels">'+esc(label)+'</button>').join('')+'</div>';
 const systemCaption=lang==='ru'?'Леттеринг и наборная типографика в графике кэмпа.':'Lettering and typography in the camp graphics.';
 const nextSize=next.assetSizes?.['hero.webp']||{width:1536,height:1024};
 const navigationImages=[['wayfinding-system.svg',t.navCaption],['wayfinding-rides.svg',t.ridesCaption]];
 return '<main id="main" class="revolt-page">'+
 '<section class="revolt-head"><div class="container">'+helpers.breadcrumb('Revolt!')+
 '<div class="revolt-topline"><p>Revolt! / '+esc(q.statusLabel)+'</p><p>'+esc(q.archiveLabel)+'</p></div>'+
 img('hero.webp',q.heroAlt,q.heroCaption,'revolt-hero-image',true)+
 '<div class="revolt-opening-copy"><h1>'+esc(q.title.replace(/^Revolt!\s*/,''))+'</h1><p>'+esc(q.subtitle)+'</p></div>'+
 '<dl class="revolt-meta"><div><dt>'+t.role+'</dt><dd>'+esc(q.role)+'</dd></div><div><dt>'+t.scope+'</dt><dd>'+esc(q.category)+'</dd></div></dl></div></section>'+
 '<div class="container"><nav class="revolt-jump" aria-label="'+t.view+'">'+[['product',t.product],['brand',t.brand],['shoots',t.shoots],['community',t.community],['videos',lang==='ru'?'Видео':'Videos'],['navigation',t.navigation]].map(([id,label])=>'<a href="#revolt-'+id+'">'+label+'</a>').join('')+'</nav>'+caseFocus(p,lang)+
 '<section class="revolt-section revolt-product" id="revolt-product">'+heading(q.product)+
 '<div class="revolt-jersey-feature">'+jerseyViewer(lang)+img('jersey-water.webp',lang==='ru'?'Маджентовое джерси Revolt на человеке у воды; крупная чёрная каллиграфия на спине.':'Magenta Revolt jersey worn by the water, with large black calligraphy across the back.',lang==='ru'?'Джерси в жизни. Крупный рисунок на спине читается в движении и со стороны.':'The jersey in use. The large back graphic remains visible in motion and from a distance.','revolt-jersey-life')+'</div>'+
 notes(q.product.notes,'revolt-jersey-notes')+
 '<div class="revolt-range-heading"><p class="eyebrow">'+detail.range+'</p><h3>'+(lang==='ru'?'От джерси к остальной коллекции.':'From the jersey to the wider collection.')+'</h3></div>'+
 img('product-sweatshirt.webp',detail.fabricAlt,detail.fabricCaption,'revolt-fabric')+
 '<div class="revolt-product-models">'+img('longsleeve-back.webp',detail.back,detail.back)+img('tshirt-front.webp',detail.front,detail.front)+'</div>'+
 '<div class="revolt-accessories">'+[['shorts-detail.webp',detail.shorts],['bucket-hat.webp',detail.hat],['cord-cap.webp',detail.cap]].map(([src,caption])=>img(src,caption,caption)).join('')+'</div>'+
 '<details class="revolt-production"><summary>'+detail.graphicDetails+'</summary>'+controls('product',t.variants,t.variantGroup)+'<div class="revolt-product-layout"><div id="revolt-product-panels">'+q.product.figures.map((f,i)=>'<div data-revolt-product-panel="'+i+'"'+(i?' hidden':'')+'>'+fig(f)+'</div>').join('')+'</div>'+notes(q.product.notes)+'</div></details>'+
 '<div class="revolt-making"><div><p class="eyebrow">'+detail.production+'</p><h3>'+esc(q.productionTitle)+'</h3><p>'+esc(q.production)+'</p></div><div class="revolt-making-points">'+detail.productionPoints.map(([title,text])=>'<article><h4>'+title+'</h4><p>'+text+'</p></article>').join('')+'</div></div><div class="revolt-process-editorial">'+img('drop-one-process.webp',lang==='ru'?'Авторский постер Revolt Drop 1 с фотографией аэрографа и краски.':'Author-supplied Revolt Drop 1 poster with an airbrush and ink.',lang==='ru'?'Drop 1. Рабочий процесс в визуальном языке коллекции.':'Drop 1. The working process in the collection’s visual language.')+'<div><p class="eyebrow">'+(lang==='ru'?'Материал и графика':'Material and graphics')+'</p><h3>'+(lang==='ru'?'Вещь продолжается за пределами макета.':'The garment continues beyond the artwork.')+'</h3><p>'+(lang==='ru'?'В архиве коллекции предметная съёмка, рабочие детали и фотографии участников существуют рядом. Та же типографика связывает процесс, готовую вещь и кампанию.':'Product photographs, working details and portraits of participants sit together in the collection archive. The same typography connects the process, the finished garment and the campaign.')+'</p></div></div></section>'+
 '<section class="revolt-section" id="revolt-brand"><div class="revolt-brand-copy"><div><p class="eyebrow">'+t.brand+'</p><h2>'+lines(q.ideaTitle)+'</h2></div><div class="revolt-body"><p>'+esc(q.context)+'</p><p>'+esc(q.idea)+'</p>'+(q.offlineModel?'<p>'+esc(q.offlineModel)+'</p>':'')+'</div></div>'+
 '<div class="revolt-contribution"><p class="eyebrow">'+t.contribution+'</p><p>'+esc(q.contribution.text)+'</p></div>'+
 '<div class="revolt-system"><div><p class="eyebrow">'+t.system+'</p><h3>'+esc(q.systemTitle)+'</h3><p>'+esc(q.system)+'</p><div class="revolt-palette">'+p.theme.colors.map(color=>'<div><span class="revolt-colour" style="background:'+color.hex+'"></span><span>'+esc(color[lang])+'</span><span>'+color.hex+'</span></div>').join('')+'</div></div>'+img('camp-lockup.webp',systemCaption,systemCaption)+'</div><details class="revolt-production revolt-wordmark-archive"><summary>'+(lang==='ru'?'Оригинальный знак и композиция':'Original wordmark and composition')+'</summary>'+img('cover-magenta.webp',lang==='ru'?'Белый оригинальный логотип Revolt! на маджентовом поле.':'The original white Revolt! wordmark on magenta.',lang==='ru'?'Знак и основная цветовая пара бренда.':'The wordmark and the brand’s primary colour pairing.')+'</details></section>'+
 '<section class="revolt-section revolt-print"><div class="revolt-section-heading"><div><p class="eyebrow">'+esc(q.materials.label)+'</p><h2>'+esc(q.materials.titlePrint)+'</h2></div><p class="revolt-intro">'+esc(q.materials.introPrint)+'</p></div>'+artworkViewer(p,lang,{src:base+'product-print-system.svg',alt:detail.print,caption:detail.print,...p.assetSizes['product-print-system.svg'],extra:'revolt-figure'})+'<details class="revolt-production"><summary>'+detail.printOpen+'</summary>'+img('product-print-detail.svg',detail.printDetail,detail.printDetail)+'</details></section>'+
 '<section class="revolt-section" id="revolt-shoots">'+heading(q.shoots)+lookbook(p,lang,img)+'<details class="revolt-production"><summary>'+detail.city+'</summary><div class="revolt-photo-pair">'+q.shoots.figures.map(f=>fig(f)).join('')+'</div>'+img('camp-snow.webp',lang==='ru'?'Райдеры в джерси Revolt на снежном склоне.':'Riders wearing Revolt jerseys on a snowy slope.',lang==='ru'?'Snow & Revolt. Одежда в поездке.':'Snow & Revolt. Apparel on a shared trip.')+'</details></section></div>'+
 '<section class="revolt-community revolt-section" id="revolt-community"><div class="container">'+heading(q.community)+notes(q.community.notes)+
 '<div class="revolt-poster-pair">'+q.community.figures.slice(0,2).map(f=>fig(f)).join('')+'</div><div class="revolt-programme-wide">'+q.community.figures.slice(2).map(f=>fig(f)).join('')+'</div>'+
 '<div class="revolt-drop-series"><div class="revolt-section-heading"><div><p class="eyebrow">DROP NO / 1</p><h3>'+(lang==='ru'?'Одна коллекция в разных средах.':'One collection across different settings.')+'</h3></div><p class="revolt-intro">'+(lang==='ru'?'Городская поездка, вейкбординг и движение. Крупный знак держит серию вместе; свободная рукописная линия добавляет каждому кадру свой ритм.':'City riding, wakeboarding and movement. The oversized wordmark holds the series together; a freehand line gives each frame its own rhythm.')+'</p></div><div class="revolt-drop-grid">'+[['drop-one-cycling.webp',lang==='ru'?'Drop 1. Городская поездка.':'Drop 1. A city ride.'],['drop-one-wake.webp',lang==='ru'?'Drop 1. Вейкбординг.':'Drop 1. Wakeboarding.'],['drop-one-action.webp',lang==='ru'?'Drop 1. Движение и рукописный акцент.':'Drop 1. Movement and a freehand accent.']].map(([src,caption])=>img(src,caption,caption)).join('')+'</div></div>'+
 '<details class="revolt-archive"><summary>'+t.artworks+'</summary><div class="revolt-action-pair">'+img('snowboard-action-one.webp',t.actionCaption,t.actionCaption)+img('wake-poster.webp',t.wakeCaption,t.wakeCaption)+'</div></details></div></section>'+
 '<div class="container">'+videoArchive(lang)+'<section class="revolt-section revolt-navigation" id="revolt-navigation">'+heading(q.navigation)+
 '<div class="revolt-event-context"><div><p class="eyebrow">'+t.scale+'</p><p class="revolt-scale">500<span>'+t.participants+'</span></p></div><p>'+esc(q.navigation.context)+'</p></div>'+
 controls('navigation',t.navModes,t.navGroup)+'<div id="revolt-navigation-panels">'+navigationImages.map(([name,caption],i)=>'<div data-revolt-navigation-panel="'+i+'"'+(i?' hidden':'')+'>'+img(name,caption,caption)+'</div>').join('')+'</div>'+notes(q.navigation.notes,'revolt-navigation-notes')+
 '<details class="revolt-production"><summary>'+t.details+'</summary><div class="revolt-production-body">'+img('wayfinding-journey.svg',t.journeyCaption,t.journeyCaption)+img('wayfinding-production.svg',t.productionCaption,t.productionCaption)+'</div></details><div class="revolt-download"><a class="pill dark" href="/downloads/revolt-wayfinding-study.pdf" download>'+t.pdf+'</a></div></section>'+
 '<section class="revolt-section revolt-outcome" id="revolt-outcome"><div class="revolt-section-heading"><div><p class="eyebrow">'+t.result+'</p><h2>'+esc(q.resultTitle)+'</h2></div><p class="revolt-intro">'+esc(q.result)+'</p></div><div class="revolt-outputs">'+q.deliverables.map(x=>'<article><p>'+esc(x.value)+'</p><h3>'+esc(x.label)+'</h3><p>'+esc(x.detail)+'</p></article>').join('')+'</div><p class="revolt-credits">'+t.credits+'</p></section>'+
 '<section class="study-next"><div><p class="eyebrow">'+t.next+'</p><a class="study-next-title" href="'+helpers.url('/projects/'+next.slug+'/')+'">'+esc(next.brand)+'</a><p>'+esc(next[lang].category)+'</p></div><a class="study-next-image" href="'+helpers.url('/projects/'+next.slug+'/')+'"><img src="/assets/cases/'+next.id+'/hero.webp" alt="'+esc(next[lang].heroAlt)+'" loading="lazy" width="'+nextSize.width+'" height="'+nextSize.height+'"></a></section><div class="study-back actions"><a class="pill" href="'+helpers.url('/#projects')+'">'+t.all+'</a><a class="pill outline" href="'+helpers.url('/profile/')+'">'+t.profile+'</a></div></div>'+studyDialog(lang)+'</main>'+helpers.footer();
}

export function bindRevolt(){
 document.querySelectorAll('[data-revolt-video]').forEach(button=>button.addEventListener('click',()=>{
  const video=communityVideos.find(item=>item.id===button.dataset.revoltVideo);
  if(!video)return;
  const player=document.createElement('iframe');
  const lang=button.dataset.revoltVideoLang==='en'?'en':'ru';
  player.src='https://www.youtube-nocookie.com/embed/'+video.id+'?autoplay=1&playsinline=1&rel=0&hl='+lang;
  player.title=button.dataset.revoltVideoTitle;
  player.width='640';player.height='360';
  player.referrerPolicy='strict-origin-when-cross-origin';
  player.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  player.allowFullscreen=true;
  button.replaceWith(player);
  player.focus();
 }));
 for(const kind of ['product','navigation','lookbook']){
  document.querySelectorAll('[data-revolt-'+kind+']').forEach(button=>button.addEventListener('click',()=>{
   const selected=button.getAttribute('data-revolt-'+kind);
   document.querySelectorAll('[data-revolt-'+kind+']').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
   document.querySelectorAll('[data-revolt-'+kind+'-panel]').forEach(panel=>{panel.hidden=panel.getAttribute('data-revolt-'+kind+'-panel')!==selected;});
  }));
 } document.querySelectorAll('[data-jersey-studio]').forEach(studio=>{
  const t=jerseyCopy[studio.dataset.jerseyLang||'ru'];
  const state={colour:'black',graphic:'calligraphy',view:'front',zone:0};
  const boxes={front:'110 270 900 440',back:'1038 270 900 440',set:'0 0 2048 1245'};
  const update=()=>{
   const src='/assets/cases/revolt/'+(state.colour==='magenta'?'garment-magenta.webp':state.graphic==='type'?'garment-wordmark.webp':'garment-symbol.webp');
   const side=t[state.view],colour=t[state.colour],graphic=t[state.graphic];
   studio.querySelector('[data-jersey-art]').setAttribute('href',src);
   const box=state.graphic==='type'&&state.view!=='set'?boxes[state.view].replace('270','248'):boxes[state.view];
   studio.querySelector('[data-jersey-drawing]').setAttribute('viewBox',box);
   const crop=box.split(' '),clip=studio.querySelector('[data-jersey-window]');
   ['x','y','width','height'].forEach((attribute,index)=>clip.setAttribute(attribute,crop[index]));
   studio.querySelector('#jersey-drawing-title').textContent=t.alt+' — '+colour+', '+graphic+', '+side;
   studio.querySelector('[data-jersey-state]').textContent=colour+' / '+side;
   const full=studio.querySelector('[data-jersey-full]');
   full.querySelector('img').src=src;full.querySelector('img').alt=t.alt+' — '+colour+', '+graphic;
   full.dataset.caption=colour+' · '+graphic+'. '+t.caption;
   for(const kind of ['colour','graphic','view']) studio.querySelectorAll('[data-jersey-'+kind+']').forEach(button=>button.setAttribute('aria-pressed',String(button.getAttribute('data-jersey-'+kind)===state[kind])));
   const typeButton=studio.querySelector('[data-jersey-graphic="type"]');
   typeButton.disabled=state.colour==='magenta';typeButton.setAttribute('aria-disabled',String(typeButton.disabled));
   studio.querySelector('[data-jersey-availability]').textContent=state.colour==='magenta'?t.availability:t.help;
   studio.querySelectorAll('[data-jersey-zone]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.jerseyZone)===state.zone)));
   let description=state.zone===null?t.caption:t.zoneDescriptions[state.zone];
   if(state.zone===2&&state.graphic==='type')description=studio.dataset.jerseyLang==='ru'?'В типографической версии рукава остаются свободными: внимание сосредоточено на сообщении спереди и сзади.':'The typography version leaves the sleeves clear, keeping attention on the messages on the front and back.';
   studio.querySelector('[data-jersey-zone-description]').textContent=description;
   Object.entries(state).forEach(([key,value])=>studio.setAttribute('data-jersey-current-'+key,value===null?'':String(value)));
  };
  for(const kind of ['colour','graphic','view'])studio.querySelectorAll('[data-jersey-'+kind+']').forEach(button=>button.addEventListener('click',()=>{
   state[kind]=button.getAttribute('data-jersey-'+kind);
   if(state.colour==='magenta')state.graphic='calligraphy';
   if(kind==='view')state.zone=state.view==='front'?0:state.view==='back'?1:null;
   update();
  }));
  studio.querySelectorAll('[data-jersey-zone]').forEach(button=>button.addEventListener('click',()=>{
   state.zone=Number(button.dataset.jerseyZone);state.view=state.zone===1?'back':'front';update();
  }));
  studio.querySelectorAll('[role="group"]').forEach(group=>group.addEventListener('keydown',event=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key))return;
   const buttons=[...group.querySelectorAll('button:not(:disabled)')],index=buttons.indexOf(document.activeElement);
   if(index<0)return;
   const delta=event.key==='ArrowLeft'||event.key==='ArrowUp'?-1:1;
   const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+delta+buttons.length)%buttons.length;
   event.preventDefault();buttons[next].focus();buttons[next].click();
  }));
  update();
 });

}
