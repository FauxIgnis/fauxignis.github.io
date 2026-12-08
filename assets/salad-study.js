const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

const ingredients=[
 {id:'tomato',tr:'Domates',en:'Tomato',ru:'Томат',colour:'#A14F3A',menu:'Bahçe Kasesi',note:{ru:'Томат задаёт тёплый акцент серии. Крупный силуэт работает на обложке, небольшая версия — на этикетке и в меню.',en:'Tomato brings a warm accent to the series. The large silhouette leads the cover; a smaller version identifies labels and menu entries.'}},
 {id:'aubergine',tr:'Patlıcan',en:'Aubergine',ru:'Баклажан',colour:'#604454',menu:'Fırın Kasesi',note:{ru:'Вытянутая форма баклажана меняет композицию, сохраняя поля, положение заголовка и подпись бренда.',en:'The elongated aubergine changes the composition while retaining the same margins, title position and brand signature.'}},
 {id:'carrot',tr:'Havuç',en:'Carrot',ru:'Морковь',colour:'#B96D38',menu:'Kök Kasesi',note:{ru:'Морковь добавляет серии направленность и яркий цвет. Изображение остаётся простым и читаемым в малом формате.',en:'Carrot gives the series direction and a bright colour. Its simple shape remains readable at a small size.'}},
 {id:'artichoke',tr:'Enginar',en:'Artichoke',ru:'Артишок',colour:'#7A8153',menu:'Enginar Kasesi',note:{ru:'Собранный силуэт артишока создаёт спокойный вариант обложки. Характер овоща передаётся несколькими крупными формами.',en:'The compact artichoke creates a quieter cover. A few broad shapes convey the ingredient’s character.'}},
 {id:'cucumber',tr:'Salatalık',en:'Cucumber',ru:'Огурец',colour:'#567850',note:{ru:'Продольный срез огурца добавляет серии ещё одну вытянутую форму. Две зелёные плоскости и спокойный ритм семян сохраняют ясность силуэта.',en:'A cucumber cut lengthwise adds another elongated shape to the series. Two green planes and a quiet rhythm of seeds keep the silhouette clear.'}},
 {id:'egg',tr:'Yumurta',en:'Egg',ru:'Яйцо',colour:'#D4A13F',note:{ru:'Половинка яйца расширяет серию за пределы овощей. Тёплая светлая форма и охристый желток сохраняют общий принцип: несколько цветовых плоскостей на белой бумаге.',en:'A halved egg extends the series beyond vegetables. A warm pale shape and ochre yolk retain the same principle: a few flat areas of colour on white paper.'}}
];

const copy={
 ru:{eyebrow:'Серия ингредиентов',title:'У каждого продукта — своя история.',intro:'Выберите один из шести ингредиентов и переверните карточку. На лицевой стороне — образ продукта; на обороте — место для хозяйства, происхождения, даты и связи с меню.',choose:'Выбрать ингредиент',side:'Сторона карточки',cover:'Обложка',origin:'Происхождение',originTitle:'Откуда он приехал?',originText:'Карточка связывает продукт с конкретным хозяйством. Название производителя, место выращивания и данные сбора занимают постоянные поля; их содержание меняется вместе с поставкой.',fields:[['Хозяйство','Название фермы и производитель.'],['Место','Регион и населённый пункт.'],['Сбор','Сезон или дата сбора урожая.'],['В меню','Блюдо, в котором используется ингредиент.']],eggOriginText:'Карточка яйца сохраняет общую структуру: хозяйство, место производства и использование в меню. Вместо сбора урожая указываются дата производства или партия по сведениям поставщика.',eggDateField:['Производство','Дата производства или номер партии по данным поставщика.'],note:'Показана структура карточки происхождения. Данные конкретного хозяйства заполняются по информации поставщика.',coverCaption:'Обложка серии: крупная антиква, цветной силуэт и исходный знак Salad Society.',originCaption:'Оборот карточки: хозяйство, место выращивания, сбор и блюдо. Поля показаны как шаблон заполнения.',eggOriginCaption:'Оборот карточки яйца: хозяйство, место, дата производства или партия и блюдо. Поля показаны как шаблон заполнения.'},
 en:{eyebrow:'The ingredient series',title:'Every ingredient has a story.',intro:'Choose one of six ingredients and turn the card. The front introduces the ingredient; the reverse makes room for its producer, origin, date and place on the menu.',choose:'Choose an ingredient',side:'Card side',cover:'Cover',origin:'Origin',originTitle:'Where does it come from?',originText:'The card connects an ingredient with its grower. Producer, origin and harvest details occupy fixed fields; their content changes with each delivery.',fields:[['Producer','The farm and producer’s name.'],['Place','Region and locality.'],['Harvest','Harvest season or date.'],['On the menu','The dish that uses the ingredient.']],eggOriginText:'The egg card retains the same structure: farm, production location and use on the menu. The production date or batch, provided by the supplier, replaces the harvest field.',eggDateField:['Production','Production date or batch number supplied by the producer.'],note:'A template for ingredient provenance. Farm details are filled in using information from the supplier.',coverCaption:'A cover from the series: expressive serif type, a coloured silhouette and the original Salad Society mark.',originCaption:'The reverse: producer, origin, harvest and dish. Fields are shown as a template to be completed.',eggOriginCaption:'The egg card reverse: producer, origin, production date or batch and dish. Fields are shown as a template to be completed.'}
};

const originCopy=(t,ingredient)=>ingredient.id==='egg'?{text:t.eggOriginText,fields:t.fields.map((field,index)=>index===2?t.eggDateField:field),caption:t.eggOriginCaption}:{text:t.originText,fields:t.fields,caption:t.originCaption};
const renderFields=fields=>fields.map(x=>'<div><dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd></div>').join('');

export function renderSaladStudio(lang,figure){
 const t=copy[lang],first=ingredients[0];
 return '<section class="study-section salad-studio" id="ingredient-studio" data-salad-studio data-language="'+lang+'"><div class="study-section-title"><div><p class="eyebrow">'+t.eyebrow+'</p><h2>'+t.title+'</h2></div><p>'+t.intro+'</p></div>'+
 '<div class="salad-ingredient-controls" role="group" aria-label="'+t.choose+'">'+ingredients.map((x,i)=>'<button type="button" data-salad-ingredient="'+x.id+'" aria-pressed="'+(i===0)+'" aria-controls="salad-card-preview" style="--ingredient-colour:'+x.colour+'"><span aria-hidden="true"></span>'+x[lang]+'</button>').join('')+'</div>'+
 '<div class="salad-studio-layout"><div class="salad-card-stage"><div class="salad-side-controls" role="group" aria-label="'+t.side+'"><button type="button" data-salad-side="cover" aria-pressed="true" aria-controls="salad-card-preview">'+t.cover+'</button><button type="button" data-salad-side="origin" aria-pressed="false" aria-controls="salad-card-preview">'+t.origin+'</button></div><div id="salad-card-preview">'+figure('/assets/cases/salad/tomato-cover.svg','Salad Society · '+first[lang],t.coverCaption,'salad-card-figure',false,{width:1000,height:1350})+'</div></div>'+
 '<div class="salad-story-panel"><p class="salad-ingredient-label" data-salad-name>'+first.tr+' / '+first.en+'</p><div data-salad-cover-copy><h3 data-salad-title>'+first[lang]+'</h3><p data-salad-note>'+esc(first.note[lang])+'</p><p class="salad-story-rule">'+(lang==='ru'?'Меняется продукт. Сохраняется композиция.':'The ingredient changes. The composition holds.')+'</p></div><div data-salad-origin-copy hidden><h3>'+t.originTitle+'</h3><p data-salad-origin-text>'+t.originText+'</p><dl data-salad-origin-fields>'+renderFields(t.fields)+'</dl><p class="salad-origin-note">'+t.note+'</p></div><p class="sr-only" role="status" aria-live="polite" data-salad-status></p></div></div></section>';
}

export function bindSaladStudio(){
 document.querySelectorAll('[data-salad-studio]').forEach(stage=>{
  const lang=stage.dataset.language,t=copy[lang];let current=ingredients[0],side='cover';
  const imageButton=stage.querySelector('[data-study-image]'),img=imageButton.querySelector('img'),caption=stage.querySelector('figcaption');
  const refresh=()=>{
   const front=side==='cover',origin=originCopy(t,current),description=front?t.coverCaption:origin.caption;
   img.src='/assets/cases/salad/'+current.id+(front?'-cover.svg':'-origin.svg');
   img.alt='Salad Society · '+current[lang]+' · '+(front?t.cover:t.origin);
   img.width=1000;img.height=1350;img.style.setProperty('--image-ratio','1000/1350');
   imageButton.setAttribute('aria-label',img.alt);imageButton.dataset.caption=description;caption.textContent=description;
   stage.querySelector('[data-salad-name]').textContent=current.tr+' / '+current.en;
   stage.querySelector('[data-salad-title]').textContent=current[lang];
   stage.querySelector('[data-salad-note]').textContent=current.note[lang];
   stage.querySelector('[data-salad-origin-text]').textContent=origin.text;
   stage.querySelector('[data-salad-origin-fields]').innerHTML=renderFields(origin.fields);
   stage.querySelector('[data-salad-cover-copy]').hidden=!front;
   stage.querySelector('[data-salad-origin-copy]').hidden=front;
   stage.querySelector('[data-salad-status]').textContent=current[lang]+': '+(front?t.cover:t.origin);
   stage.querySelectorAll('[data-salad-ingredient]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.saladIngredient===current.id)));
   stage.querySelectorAll('[data-salad-side]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.saladSide===side)));
  };
  stage.querySelectorAll('[data-salad-ingredient]').forEach(button=>button.addEventListener('click',()=>{current=ingredients.find(x=>x.id===button.dataset.saladIngredient)||ingredients[0];refresh();}));
  stage.querySelectorAll('[data-salad-side]').forEach(button=>button.addEventListener('click',()=>{side=button.dataset.saladSide;refresh();}));
  stage.querySelectorAll('[role="group"]').forEach(group=>group.addEventListener('keydown',event=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
   const buttons=[...group.querySelectorAll('button')],index=buttons.indexOf(document.activeElement);if(index<0)return;
   event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
   buttons[next].focus();buttons[next].click();
  }));
 });
}
