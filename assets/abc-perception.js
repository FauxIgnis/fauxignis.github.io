const copy={
 ru:{
  title:'Исследование восприятия',
  intro:'Цветовое поле и типографическая рамка решают разные задачи: изображение можно свободно рассматривать, информацию — последовательно читать. Исследования помогают сформулировать этот принцип и границы его проверки.',
  items:[
   {title:'Структура цветового поля',text:'В экспериментах Juricevic и коллег оценки дискомфорта зависели от распределения деталей на разных масштабах. Максимальное размытие само по себе не было универсальным решением. Поэтому поле сохраняет крупные переходы и небольшую внутреннюю неоднородность.',label:'Juricevic et al., 2010 · Структура изображения',url:'https://pubmed.ncbi.nlm.nih.gov/20842966/'},
   {title:'Локальные цветовые переходы',text:'Penacchio и коллеги обнаружили связь между большими локальными различиями цветности и зрительным дискомфортом. Отсюда проектное решение: мягко связывать оттенки внутри поля, сохраняя высокий контраст текста на светлой бумаге.',label:'Penacchio et al., 2021 · Цвет и зрительный комфорт',url:'https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2021.711064/full'},
   {title:'Рамка и группировка',text:'Эксперименты Palmer и Beck подтверждают, что общая ограниченная область влияет на восприятие элементов как группы. В системе ABC рамка объединяет носитель, а постоянные оси разделяют название, описание и цену.',label:'Palmer & Beck, 2007 · Группировка элементов',url:'https://pubmed.ncbi.nlm.nih.gov/17515217/'},
   {title:'Созерцательность как задача',text:'Исследования восстановления внимания часто используют фотографии природы. Их результаты нельзя напрямую переносить на абстрактные палитры. Здесь созерцательность — намерение художественного направления; изменение состояния гостей отдельно не измерялось.',label:'McDonnell et al., 2025 · Природные сцены и внимание',url:'https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2025.1575102/full'}
  ],
  testTitle:'Как проверить решение',
  test:'Сравнить варианты на одинаковой бумаге и при одинаковом освещении: попросить найти позицию и цену, оценить визуальную перегруженность и описать впечатление от поля. Так можно проверить читаемость и восприятие без заранее заданного обещания эффекта.',
  context:'Культурный ориентир — сдержанность раннего Japandi и внимание к материалу. Дзен здесь прочитан через паузу и свободное пространство в композиции.',
  contextLabel:'Философия ABC'
 },
 en:{
  title:'Perception research',
  intro:'The colour field and typographic frame serve different purposes: an image to explore and information to read in sequence. Research informs this principle and the limits of its evaluation.',
  items:[
   {title:'The structure of a colour field',text:'In experiments by Juricevic and colleagues, discomfort ratings varied with the distribution of detail across scales. Maximum blur was not a universal solution. The field therefore retains broad transitions and subtle internal variation.',label:'Juricevic et al., 2010 · Image structure',url:'https://pubmed.ncbi.nlm.nih.gov/20842966/'},
   {title:'Local colour transitions',text:'Penacchio and colleagues found an association between large local chromaticity differences and visual discomfort. The design interpretation is to connect colours softly within the field while retaining strong text contrast on pale paper.',label:'Penacchio et al., 2021 · Colour and visual comfort',url:'https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2021.711064/full'},
   {title:'Framing and grouping',text:'Experiments by Palmer and Beck support the role of a shared bounded region in perceptual grouping. In the ABC system, the frame unifies an application while consistent axes distinguish names, descriptions and prices.',label:'Palmer & Beck, 2007 · Perceptual grouping',url:'https://pubmed.ncbi.nlm.nih.gov/17515217/'},
   {title:'A contemplative intention',text:'Attention-restoration research often uses photographs of nature. Its findings cannot be directly attributed to abstract palettes. Here, contemplation is an art-direction intention; changes in guests’ mental state have not been measured.',label:'McDonnell et al., 2025 · Nature scenes and attention',url:'https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2025.1575102/full'}
  ],
  testTitle:'How to evaluate it',
  test:'Compare alternatives on the same paper under the same lighting. Ask participants to find an item and its price, rate visual clutter and describe their impression of the field. This tests readability and perception without presuming an effect.',
  context:'The cultural reference is the restraint and material sensitivity of the early Japandi interior. Zen is interpreted here through a pause and open space in the composition.',
  contextLabel:'ABC philosophy'
 }
};
export function renderPerceptionNote(lang){
 const t=copy[lang];
 return '<details class="abc-perception-note" id="abc-perception"><summary>'+t.title+'</summary><div class="abc-perception-body"><p class="abc-perception-intro">'+t.intro+'</p><div class="abc-perception-grid">'+t.items.map(x=>'<article><h3>'+x.title+'</h3><p>'+x.text+'</p><a href="'+x.url+'" target="_blank" rel="noopener noreferrer">'+x.label+'</a></article>').join('')+'</div><div class="abc-perception-test"><h3>'+t.testTitle+'</h3><p>'+t.test+'</p></div><p class="abc-perception-context">'+t.context+' <a href="https://www.abc-roasters.com/philosophy" target="_blank" rel="noopener noreferrer">'+t.contextLabel+'</a></p></div></details>';
}
