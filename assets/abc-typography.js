import {figure} from './case-studies.js';

const text={
 ru:{
  label:'Типографическая система',title:'Сначала — текст и его порядок.',
  intro:'Белая бумага, нейтральный гротеск и точные оси. Меню, анонс и журнал меняют композицию под свою задачу, сохраняя общий характер.',
  menu:'Меню A4',show:'Показать сетку',hide:'Скрыть сетку',
  menuAlt:'Типографическое меню ABC: шесть колонок, отдельные оси названий, объёмов и цен',
  menuCaption:'Рабочий макет меню. Ассортимент и цены показаны как пример наполнения.',
  facts:[
   ['01 / Геометрия','210 × 297 мм','Поля 15 мм. Шесть колонок по 25 мм, межколонник 6 мм. Заголовок занимает всю ширину; названия, объёмы и цены используют отдельные оси.'],
   ['02 / Иерархия','64 / 24 / 12 / 9 pt','Название, раздел, позиция и служебная строка. Разница масштаба задаёт порядок чтения; начертания 400 и 500 поддерживают его.'],
   ['03 / Вертикальный ритм','Модуль 4 pt','Основной текст — 12/16 pt, подписи — 9/12 pt. Интерлиньяж и интервалы кратны модулю. Базовые линии связывают соседние колонки.'],
   ['04 / Выравнивание','У текста своя ось','Названия — влево, объёмы и цены — вправо. Табличные цифры сохраняют одинаковую ширину знаков; перенос названия не сдвигает цену.']
  ],
  details:'Настройки набора и адаптация',
  technical:[
   ['Шрифт и начертания','Веб-типографика ABC использует SFPro 400/500. В этой разработке печатные макеты собраны в Inter 400/500; на Apple-устройствах интерфейс использует системную гарнитуру. Точное совпадение фирменного набора требует исходной гарнитуры и параметров брендбука.'],
   ['Интервалы и акценты','В основном тексте трекинг нулевой; у крупных заголовков — −0,025 em, у коротких меток — +0,06 em. Акцент создают размер, свободное поле и положение на странице. Полужирный набор остаётся редким.'],
   ['Два языка','RU и EN используют одинаковые роли и оси. Разную длину строк компенсируют ширина блока и осмысленный перенос. Межбуквенный интервал и пропорции шрифта не растягиваются под строку.'],
   ['Проверка на носителе','Меню проверяется в масштабе 1:1, афиша — с рабочей дистанции. Контрольные строки включают длинные названия, многозначные цены, знаки валюты, единицы измерения и мелкие подписи.']
  ],
  specCaption:'Размеры, сетка, ступени иерархии и оси выравнивания в одном техническом листе.',
  sources:'Исследование типографики',
  sourceText:'В основу положены практические принципы: типографическая вариативность внутри одной айдентики, поддерживаемая структура меню, базовая сетка и табличные цифры. Их применение к ABC — авторское решение.',
  applicationsLabel:'Ежедневные носители',applicationsTitle:'Разные сообщения. Разный масштаб.',
  applicationsIntro:'Меню помогает выбрать. Анонс выделяет новинку. Карточка приглашает к чтению. Цветовое поле используется там, где оно добавляет смысл серии.',
  poster:'Анонс нового напитка',posterCaption:'A3. «Цитрус» — пример сезонного сообщения: крупное название, короткое описание и тихая служебная строка. Рецептура уточняется отдельно.',
  local:'Локальный редакционный комплект',localCaption:'Вкладыш «Один квартал.» — пример локальной рубрики. Горизонтальная композиция и крупный номер отличают его от меню и афиши.',
  issueCaption:'A6. Карточка нового выпуска: обложка журнала становится коротким приглашением к чтению.',
  bookmarkCaption:'60 × 180 мм. Закладка с рубриками выпуска работает как небольшой самостоятельный печатный носитель.',
  mockupCaption:'Визуализация меню и сезонного анонса на столе ABC Bakehouse. Типографика сохраняет читаемость рядом с фактурным материалом.',
  context:'Локальная версия',contextText:'Общими остаются белый фон, гарнитура, поля и служебные строки. Для каждой кофейни меняются локальный индекс, тема вкладыша, последовательность материалов и масштаб заголовка. Адреса, маршруты и события добавляются после редакционной проверки.'
 },
 en:{
  label:'Typographic system',title:'Start with the text and its order.',
  intro:'White paper, a neutral sans serif and precise alignments. Menus, announcements and the journal change composition to suit their purpose while retaining a shared character.',
  menu:'A4 menu',show:'Show grid',hide:'Hide grid',
  menuAlt:'ABC typographic menu with six columns and separate axes for names, volumes and prices',
  menuCaption:'Working menu layout. Items and prices are sample content.',
  facts:[
   ['01 / Geometry','210 × 297 mm','15 mm margins. Six 25 mm columns with 6 mm gutters. The title spans the full width; names, volumes and prices follow independent axes.'],
   ['02 / Hierarchy','64 / 24 / 12 / 9 pt','Title, section, item and service line. Scale establishes the reading order, supported by weights 400 and 500.'],
   ['03 / Vertical rhythm','4 pt module','Body text at 12/16 pt; captions at 9/12 pt. Leading and spacing follow the module. Baselines connect adjacent columns.'],
   ['04 / Alignment','Each role has an axis','Names align left, volumes and prices right. Tabular figures keep a consistent numeral width; a wrapped name does not move its price.']
  ],
  details:'Typesetting and adaptation',
  technical:[
   ['Typeface and weights','ABC’s web typography uses SFPro 400/500. The print layouts in this development use Inter 400/500; on Apple devices the interface uses the system typeface. An exact match requires the original brand typeface and brand-guideline settings.'],
   ['Spacing and emphasis','Body tracking is zero; large headlines use −0.025 em, short labels +0.06 em. Size, whitespace and position create emphasis. Heavier weights are used sparingly.'],
   ['Two languages','Russian and English share typographic roles and alignments. Text width and deliberate line breaks absorb different line lengths. Letter spacing and type proportions are not stretched to fill a line.'],
   ['Testing at size','The menu is checked at 1:1, the poster from its intended reading distance. Proofs include long names, multi-digit prices, currency symbols, units and small captions.']
  ],
  specCaption:'Dimensions, grid, hierarchy and alignment axes in one technical sheet.',
  sources:'Typography research',
  sourceText:'The system draws on practical principles: typographic variation within an identity, maintainable menus, baseline grids and tabular figures. Their application to ABC is an original design decision.',
  applicationsLabel:'Everyday applications',applicationsTitle:'Different messages. Different scales.',
  applicationsIntro:'A menu supports a choice. An announcement highlights a new drink. A card invites reading. A colour field appears where it adds meaning to the collection.',
  poster:'A new seasonal drink',posterCaption:'A3. Citrus is a sample seasonal announcement: a large name, a short description and a quiet service line. The recipe is developed separately.',
  local:'A local editorial set',localCaption:'The One city block insert is a sample local feature. Its horizontal composition and large index distinguish it from the menu and poster.',
  issueCaption:'A6. A new-issue card turns the journal cover into a short invitation to read.',
  bookmarkCaption:'60 × 180 mm. A bookmark with the issue’s features becomes a small standalone printed application.',
  mockupCaption:'A visualisation of the menu and seasonal announcement on a table at ABC Bakehouse. Type remains clear alongside a richly textured material.',
  context:'Local edition',contextText:'White paper, type, margins and service lines stay consistent. Each café varies its local index, insert theme, content sequence and headline scale. Addresses, routes and events are added after editorial verification.'
 }
};
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=(name,lang)=>'/assets/abc-type/'+name+'-'+lang+'.svg';
function detailBlocks(items){return items.map(([h,p])=>'<article><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></article>').join('');}

export function renderTypography(lang){
 const t=text[lang];
 return '<section class="study-section abc-type-system" id="abc-type"><div class="ed-section-intro"><div><p class="eyebrow">'+t.label+'</p><h2>'+t.title+'</h2></div><p>'+t.intro+'</p></div><div class="abc-type-lab"><div class="abc-type-specimen"><div class="abc-type-toolbar"><h3>'+t.menu+'</h3><button type="button" class="abc-type-toggle" data-type-grid aria-pressed="false" aria-controls="abc-menu-grid" data-show="'+t.show+'" data-hide="'+t.hide+'">'+t.show+'</button></div><figure class="abc-type-menu"><div class="abc-type-menu-stage"><button type="button" class="study-image-button abc-type-menu-button" data-study-image data-caption="'+esc(t.menuCaption)+'" aria-label="'+esc(t.menuAlt)+'"><img class="abc-type-menu-art" src="'+asset('menu-a4',lang)+'" alt="'+t.menuAlt+'" width="595" height="842" loading="lazy" decoding="async"><span class="study-enlarge" aria-hidden="true"></span></button><img id="abc-menu-grid" class="abc-type-grid-overlay" src="/assets/abc-type/menu-grid-overlay.svg" alt="" aria-hidden="true" width="595" height="842" loading="lazy" hidden></div><figcaption>'+t.menuCaption+'</figcaption></figure></div><div class="abc-type-facts">'+t.facts.map(([label,title,p])=>'<article><p class="eyebrow">'+label+'</p><h3>'+title+'</h3><p>'+p+'</p></article>').join('')+'</div></div><details class="abc-disclosure abc-type-technical"><summary>'+t.details+'</summary><div class="abc-disclosure-body"><div class="abc-type-detail-grid">'+detailBlocks(t.technical)+'</div>'+figure(asset('type-grid',lang),t.specCaption,t.specCaption,'study-artwork abc-type-spec-sheet',false,{width:1200,height:1000})+'</div></details><details class="abc-disclosure abc-type-research"><summary>'+t.sources+'</summary><div class="abc-disclosure-body"><p>'+t.sourceText+'</p><div class="abc-type-source-links"><a href="https://order.design/project/groove" target="_blank" rel="noopener noreferrer">Order · Groove</a><a href="https://order.design/project/gage-and-tollner" target="_blank" rel="noopener noreferrer">Order · Gage &amp; Tollner</a><a href="https://helpx.adobe.com/indesign/desktop/layout-and-grid-tools/grids/use-a-baseline-grid.html" target="_blank" rel="noopener noreferrer">Adobe · Baseline grids</a><a href="https://www.typotheque.com/choosing-numerals" target="_blank" rel="noopener noreferrer">Typotheque · Numerals</a></div></div></details></section>';
}

export function renderTypeApplications(lang){
 const t=text[lang];
 return '<section class="study-section abc-type-applications" id="abc-type-applications"><div class="ed-section-intro"><div><p class="eyebrow">'+t.applicationsLabel+'</p><h2>'+t.applicationsTitle+'</h2></div><p>'+t.applicationsIntro+'</p></div><div class="abc-type-application-grid"><article class="abc-type-poster"><h3>'+t.poster+'</h3>'+figure(asset('seasonal-citrus-a3',lang),t.posterCaption,t.posterCaption,'study-artwork',false,{width:842,height:1191})+'</article><article class="abc-type-local"><h3>'+t.local+'</h3>'+figure(asset('local-program-cards',lang),t.localCaption,t.localCaption,'study-artwork',false,{width:595,height:420})+'<div class="abc-type-small-items">'+figure(asset('new-issue-a6',lang),t.issueCaption,t.issueCaption,'study-artwork',false,{width:298,height:420})+figure(asset('reading-bookmark',lang),t.bookmarkCaption,t.bookmarkCaption,'study-artwork',false,{width:170,height:510})+'</div><div class="abc-type-local-note"><p class="eyebrow">'+t.context+'</p><p>'+t.contextText+'</p></div></article></div></section>';
}

export function bindTypography(){
 const button=document.querySelector('[data-type-grid]'),overlay=document.querySelector('#abc-menu-grid');
 if(!button||!overlay)return;
 button.addEventListener('click',()=>{const show=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(show));button.textContent=show?button.dataset.hide:button.dataset.show;overlay.hidden=!show;});
}
