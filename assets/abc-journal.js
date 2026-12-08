import {figure} from './case-studies.js';
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let spreadIndex=0;
const copy={
 ru:{
  label:'Сезонный журнал',title:'Время читать.',
  intro:'Редакционный пилот о кофе, городе и современной культуре. 28 страниц продолжают идею спокойного пространства через чтение, наблюдение и локальные истории конкретных кофеен.',
  caption:'Зимний выпуск ABC Editions. Обложка с цветной сезонной вставкой. Предметная визуализация.',
  issue:'Выпуск 04 / Зима 2026–27',issueTitle:'У номера есть тема. У места — свой голос.',
  issueCopy:'Кофейное досье, эссе о печатной культуре, история предмета, разговор с мастером и локальный репортаж. В московской версии — город за окнами Imperia; в петербургской — утренняя работа Bakehouse. Общая система связывает выпуски, содержание сохраняет характер каждого места.',
  pilot:'Примеры содержания и редакционные наброски. Тексты требуют дальнейшей редактуры; интервью, репортажи и локальные маршруты — отдельной подготовки.',
  facts:[['28','страниц в пилоте'],['2','локальные версии'],['4','сезонные темы']],
  preview:'Шесть разворотов',previewIntro:'Крупный набор, две колонки, кофейное досье, фотография и интервью. Цветовой этюд занимает один разворот; остальные страницы работают через типографику и белое поле.',
  tabs:['Город','Кофе','Свет','Два места','Интервью','Сезоны'],
  captions:[
   'Страницы 04–05. Типографическое вступление и эссе о кофейне как зимнем городском пространстве. Две текстовые колонки сохраняют удобную длину строки.',
   'Страницы 08–09. Досье сезонного напитка: вкусовая нота, состав и происхождение кофе. Редакционная структура для материала с баристой.',
   'Страницы 12–13. Единственный цветовой разворот. Самостоятельная визуальная пауза между текстовыми рубриками.',
   'Страницы 14–15. Две локальные заявки: фотодневник окна в Imperia и репортаж об утренней работе Bakehouse. Разная композиция при общей сетке; авторство исходных фотографий указано на страницах.',
   'Страницы 16–17. Заявка на разговор с мастером: время, качество и продолжение жизни вещи. Вопросы подготовлены; герой и ответы появятся после интервью.',
   'Страницы 20–21. Четыре сезонные темы: повторное использование, общие пространства, ручная работа и чтение. Пример редакционного календаря для дальнейшей разработки.'
  ],
  download:'Открыть редакционный пилот · 28 страниц · PDF',
  productTitle:'Отдельный предмет на полке кофейни.',
  productCopy:'Открытый экземпляр знакомит с номером у стойки. Запечатанный выпуск можно купить отдельно или вместе с кофе сезона. Локальный вкладыш и несколько страниц о конкретном месте дают повод сравнивать издания и возвращаться к серии.',
  productDetail:'Содержание, сезоны и локальные версии',
  productBody:'Весной — продолжение жизни вещей и работа соседних мастерских. Летом — общие столы и городские пространства. Осенью — ручная работа, редакторский выбор и культура вне бесконечной ленты. Зимой — чтение, свет, звук и кофейные ритуалы. Это направления для редакции: у каждого номера появляется актуальный повод после отдельного исследования. Локальная версия меняет репортаж, героя и маршрут; серия сохраняет название, формат и правила набора.',
  productBody2:'В пилоте есть оригинальные короткие тексты и задания на будущие материалы. Следующий этап — редактура с автором, интервью, съёмка и проверка локальных фактов. Тираж, себестоимость, розничная цена и состав комплекта с кофе определяются после производственной пробы.',
  materialTitle:'Формат, набор и печать',
  materialBody:'A5, 148 × 210 мм, 28 страниц вместе с обложкой. Рабочая конструкция — 24 страницы блока и 4 страницы обложки, скрепление на скобу. Белая матовая бумага, нейтральный чёрный текст, Inter 400/500. Внутренние поля, подписи и колонки учитывают сгиб; основные эссе набраны в диапазоне 9–10 pt. Подписи, интервью и локальные врезки используют отдельные ступени и интерлиньяж. В PDF сохранены текст и геометрия макета.',
  materialBody2:'Плотность бумаги и необходимость отдельной обложки уточняются на образце. Перед тиражом проверяются читаемость малого набора, просвечивание, раскрываемость, переходы единственного цветового разворота и направление волокна. Файл в печать готовится под технические требования выбранной типографии.',
  referenceTitle:'Редакционные источники',
  referenceBody:'Standart показывает, как кофе может быть входом в культурные истории. MacGuffin — как один обычный предмет связывает разные сюжеты. The Modern House — как пространство раскрывается через людей и их привычки. Эти источники изучены для редакционной структуры; они не являются партнёрами проекта.'
 },
 en:{
  label:'Seasonal journal',title:'Time to read.',
  intro:'An editorial pilot about coffee, city life and contemporary culture. Its 28 pages extend the idea of a quiet space through reading, observation and local stories from individual cafés.',
  caption:'The winter ABC Editions issue. A cover with a seasonal colour insert. Product visualisation.',
  issue:'Issue 04 / Winter 2026–27',issueTitle:'An issue has a theme. A place has its own voice.',
  issueCopy:'A coffee dossier, an essay on print culture, an object’s story, a conversation with a maker and local reportage. In the Moscow version: the city beyond Imperia’s windows. In Petersburg: the morning work of Bakehouse. A shared system connects the issues while the content retains each place’s character.',
  pilot:'Sample content and editorial drafts. Texts need further editing; interviews, reportage and local routes require separate preparation.',
  facts:[['28','pages in the pilot'],['2','local versions'],['4','seasonal themes']],
  preview:'Six spreads',previewIntro:'Large type, two columns, a coffee dossier, photography and an interview. A colour study takes one spread; the other pages work through typography and white space.',
  tabs:['City','Coffee','Light','Two places','Interview','Seasons'],
  captions:[
   'Pages 04–05. A typographic opening and an essay on the café as a winter urban room. Two text columns retain a comfortable line length.',
   'Pages 08–09. A seasonal drink dossier: tasting notes, ingredients and coffee origin. An editorial structure for a future story with a barista.',
   'Pages 12–13. The only colour spread. A visual pause in its own right between the text sections.',
   'Pages 14–15. Two local assignments: a window photo diary at Imperia and a report on morning work at Bakehouse. Different compositions share one grid; the original photographers are credited on the pages.',
   'Pages 16–17. A proposed conversation with a maker about time, quality and an object’s continuing life. Questions are drafted; a contributor and answers will follow an interview.',
   'Pages 20–21. Four seasonal themes: reuse, shared spaces, handwork and reading. A sample editorial calendar for further development.'
  ],
  download:'Open the editorial pilot · 28 pages · PDF',
  productTitle:'A separate object on the café shelf.',
  productCopy:'An open copy introduces the issue at the counter. A sealed copy can be purchased separately or together with seasonal coffee. A local insert and several pages about a particular place give readers a reason to compare editions and return to the series.',
  productDetail:'Content, seasons and local versions',
  productBody:'Spring explores continued use and neighbouring workshops. Summer turns to shared tables and urban spaces. Autumn follows handwork, editorial choice and culture beyond an endless feed. Winter brings reading, light, sound and coffee rituals. These are editorial directions: each issue needs a current angle established through separate research. A local version changes the reportage, contributor and route; the series retains its name, format and typographic rules.',
  productBody2:'The pilot includes original short texts and assignments for future stories. The next stage is editing with a writer, interviewing, photography and checking local facts. Print quantity, unit cost, retail price and a coffee bundle are decided after a production proof.',
  materialTitle:'Format, typography and printing',
  materialBody:'A5, 148 × 210 mm, 28 pages including the cover. The working construction is a 24-page text block plus a 4-page cover, saddle stitched. White matte stock, neutral black type, Inter 400/500. Inner margins, captions and columns account for the fold; main essays use 9–10 pt type. Captions, interview notes and local inserts have their own sizes and leading. The PDF preserves exact text and geometry.',
  materialBody2:'Paper weight and the need for a separate cover are resolved through a physical sample. Before printing, small-type legibility, show-through, opening, the single colour spread and grain direction are checked. A production file follows the chosen printer’s specifications.',
  referenceTitle:'Editorial references',
  referenceBody:'Standart shows how coffee can lead into cultural stories. MacGuffin uses an ordinary object to connect different subjects. The Modern House reveals spaces through people and their habits. These sources informed the editorial structure; they are not project partners.'
 }
};
export function renderJournal(lang){
 const l=lang==='en'?'en':'ru',t=copy[l];spreadIndex=Math.min(spreadIndex,t.tabs.length-1);
 return '<section class="abc-journal study-section" id="abc-journal"><div class="ed-section-intro"><div><p class="eyebrow">'+t.label+'</p><h2>'+t.title+'</h2></div><p>'+t.intro+'</p></div>'+
 figure('/assets/abc-editions/magazine-product.webp',t.caption,t.caption,'abc-journal-product',false,{width:1536,height:1024})+
 '<div class="abc-journal-introduction"><div><p class="eyebrow">'+t.issue+'</p><h3>'+t.issueTitle+'</h3></div><div><p>'+t.issueCopy+'</p><p class="abc-journal-pilot">'+t.pilot+'</p><dl class="abc-journal-facts">'+t.facts.map(([n,s])=>'<div><dt>'+n+'</dt><dd>'+s+'</dd></div>').join('')+'</dl></div></div>'+
 '<div class="abc-journal-reader"><div class="ed-section-intro"><div><h3>'+t.preview+'</h3></div><p>'+t.previewIntro+'</p></div><div class="abc-journal-tabs" role="tablist" aria-label="'+esc(t.preview)+'">'+t.tabs.map((s,i)=>'<button type="button" role="tab" id="journal-tab-'+i+'" data-journal-tab="'+i+'" aria-selected="'+(i===spreadIndex)+'" aria-controls="journal-panel-'+i+'" tabindex="'+(i===spreadIndex?'0':'-1')+'">'+s+'</button>').join('')+'</div>'+t.captions.map((s,i)=>'<div id="journal-panel-'+i+'" class="abc-journal-panel" role="tabpanel" aria-labelledby="journal-tab-'+i+'"'+(i===spreadIndex?'':' hidden')+'>'+figure('/assets/abc-editions/journal-spread-0'+(i+1)+'-'+l+'.svg',s,s,'study-artwork abc-journal-spread',false,{width:1600,height:1136})+'</div>').join('')+'<a class="pill abc-journal-download" href="/downloads/abc-editions-journal-'+l+'.pdf" target="_blank" rel="noopener">'+t.download+'</a></div>'+
 '<div class="abc-journal-product-note"><div><h3>'+t.productTitle+'</h3><p>'+t.productCopy+'</p></div><div><details class="abc-disclosure"><summary>'+t.productDetail+'</summary><div class="abc-disclosure-body"><p>'+t.productBody+'</p><p>'+t.productBody2+'</p></div></details><details class="abc-disclosure"><summary>'+t.materialTitle+'</summary><div class="abc-disclosure-body"><p>'+t.materialBody+'</p><p>'+t.materialBody2+'</p><div class="ed-source-links"><a href="/downloads/abc-editions-print-study.pdf" target="_blank" rel="noopener">'+(l==='ru'?'Печатная проба ABC · PDF':'ABC print study · PDF')+'</a></div></div></details><details class="abc-disclosure"><summary>'+t.referenceTitle+'</summary><div class="abc-disclosure-body"><p>'+t.referenceBody+'</p><div class="ed-source-links"><a href="https://standartmag.com/" target="_blank" rel="noopener">Standart</a><a href="https://www.macguffinmagazine.com/about" target="_blank" rel="noopener">MacGuffin</a><a href="https://themodernhouse.com/journal/london-review-of-books-alaska-buildings" target="_blank" rel="noopener">The Modern House / LRB45s</a></div></div></details></div></div></section>';
}
export function bindJournal(){
 const root=document.querySelector('#abc-journal');if(!root)return;
 const tabs=[...root.querySelectorAll('[data-journal-tab]')];
 function activate(i,focus=false){spreadIndex=i;tabs.forEach((b,j)=>{const on=i===j;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;root.querySelector('#journal-panel-'+j).hidden=!on;});if(focus)tabs[i].focus();}
 tabs.forEach(b=>b.addEventListener('click',()=>activate(Number(b.dataset.journalTab))));
 root.querySelector('.abc-journal-tabs').addEventListener('keydown',e=>{const i=tabs.indexOf(document.activeElement);if(i<0)return;let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();activate(next,true);}});
}
