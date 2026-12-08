export const processNotes={
  effect:{
    ru:{
      eyebrow:'Макет и материал',
      title:'Детали, которые видны вблизи.',
      intro:'Масштаб текста, цветовые различия и технические зоны рассматриваются вместе с формой упаковки.',
      images:[
        {
          src:'process-proofs.webp',
          alt:'Лист с тремя макетами Effect, одно белое саше без печати, линейка и лупа.',
          caption:'Три печатных макета и саше без печати.',
          heading:'Сравнить линейку в одном масштабе.',
          text:'Сверить положение номера, длину названия и строку ингредиента. Оценить, остаются ли различимыми соседние позиции.'
        },
        {
          src:'process-material.webp',
          alt:'Крупный план саше Effect Citrus на белой картонной заготовке: швы, материал и типографика.',
          caption:'Саше Citrus и картонная заготовка вблизи.',
          heading:'Рассмотреть графику на материале.',
          text:'Проверить поля у швов, тонкие линии и читаемость мелкого набора. Сопоставить материал саше и коробки.'
        }
      ],
      detailsTitle:'На что смотреть при подготовке макета',
      details:[
        {title:'Размер и иерархия',text:'Оценивать макет в натуральном размере: бренд, код, вкус и состав должны сохранять самостоятельные уровни чтения.'},
        {title:'Конструкция и данные',text:'Сверять технические зоны с развёрткой поставщика. Массу, состав и обязательные сведения переносить из утверждённой спецификации продукта.'}
      ]
    },
    en:{
      eyebrow:'Artwork and material',
      title:'Details at close range.',
      intro:'Type size, colour distinctions and technical areas are considered alongside the shape of the pack.',
      images:[
        {
          src:'process-proofs.webp',
          alt:'A sheet with three Effect layouts, one unprinted white sachet, a ruler and a magnifier.',
          caption:'Three printed layouts and an unprinted sachet.',
          heading:'Compare the range at one scale.',
          text:'Check number placement, name length and the ingredient line. Assess whether neighbouring products remain easy to distinguish.'
        },
        {
          src:'process-material.webp',
          alt:'An Effect Citrus sachet on a white carton blank, showing seals, material and typography at close range.',
          caption:'The Citrus sachet and a carton blank at close range.',
          heading:'Examine the graphics on the material.',
          text:'Check margins near the seals, fine rules and small-type legibility. Compare the sachet and carton materials.'
        }
      ],
      detailsTitle:'What to examine when preparing the artwork',
      details:[
        {title:'Size and hierarchy',text:'Assess artwork at actual size: brand, code, flavour and ingredients should retain distinct levels of reading.'},
        {title:'Structure and data',text:'Check technical zones against the supplier’s dieline. Transfer net weight, ingredients and mandatory information from the approved product specification.'}
      ]
    }
  },
  hanci:{
    ru:{
      eyebrow:'Бумага и конструкция',
      title:'Рисунок встречается со сгибом.',
      intro:'Упаковочная графика рассматривается на плоскости и в собранной форме.',
      images:[
        {
          src:'process-sample-v4.webp',
          alt:'Двухсоставная коробка Hancı в собранном виде и плоская развёртка съёмной крышки: верхняя панель, четыре борта и четыре симметричных клеевых клапана.',
          caption:'Двухсоставная коробка и развёртка съёмной крышки. Логотип занимает верхнюю панель, полукруглый орнамент проходит по бортам.',
          heading:'Понятная конструкция крышки.',
          text:'Центральная панель становится верхом крышки. Четыре борта одинаковой высоты отгибаются вниз; угловые клапаны уходят внутрь и соединяют соседние борта. На всех сторонах сохраняется один масштаб полукруглого мотива.'
        }
      ],
      detailsTitle:'Детали упаковочной системы',
      details:[
        {title:'Сгибы и соединения',text:'Распределять рисунок по видимым плоскостям, сохраняя технические области для сгиба и соединения деталей.'},
        {title:'Сменная информация',text:'Оставлять отдельную зону для названия изделия и маркировки, чтобы новая позиция не требовала менять основную графику.'}
      ]
    },
    en:{
      eyebrow:'Paper and structure',
      title:'Where the pattern meets the fold.',
      intro:'Packaging graphics are considered both flat and in their assembled form.',
      images:[
        {
          src:'process-sample-v4.webp',
          alt:'An assembled two-piece Hancı box beside the flat blank of its removable lid: a top panel, four walls and four symmetrical glue tabs.',
          caption:'A two-piece box and the flat blank of its removable lid. The wordmark sits on the top panel; the semicircular motif runs around the walls.',
          heading:'A clear lid construction.',
          text:'The central panel becomes the top of the lid. Four walls of equal height fold down; the corner tabs turn inside and join the adjacent walls. The semicircular motif keeps the same scale on every side.'
        }
      ],
      detailsTitle:'Packaging system details',
      details:[
        {title:'Folds and joins',text:'Distribute the pattern across visible panels while preserving technical areas for folds and joins.'},
        {title:'Variable information',text:'Reserve a separate area for the product name and labelling so a new item does not require changes to the main graphics.'}
      ]
    }
  },
  folio:{
    ru:{
      eyebrow:'Печатный объект',
      title:'Печать, сгиб и корешок.',
      intro:'Обложка, бумажные тетради и программки показывают разные части печатного комплекта.',
      images:[
        {
          src:'process-binding-v2.webp',
          alt:'Обложка FOLIO, сложенные тетради без печати, корешки и стопка программок.',
          caption:'Обложка, бумажные тетради и программки.',
          heading:'Учесть бумагу и фальцовку.',
          text:'Сопоставить материал обложки и внутреннего блока. Проверить припуски, направление сгиба и свободное поле у корешка.'
        }
      ],
      detailsTitle:'Детали редакционного макета',
      details:[
        {title:'Поле у корешка',text:'Соотносить внутренние поля с конструкцией издания. Сохранять расстояние от сгиба до текста и служебных подписей.'},
        {title:'Фальцовка и припуски',text:'Сверять направление сгиба, размер после обрезки и положение графики на обложке. Задавать припуски по требованиям выбранной конструкции.'}
      ]
    },
    en:{
      eyebrow:'The printed object',
      title:'Print, folds and the spine.',
      intro:'The cover, folded paper sections and programmes show different parts of the print collection.',
      images:[
        {
          src:'process-binding-v2.webp',
          alt:'A FOLIO cover, folded unprinted sections, spines and a stack of programme leaflets.',
          caption:'The cover, folded paper sections and programmes.',
          heading:'Account for paper and folding.',
          text:'Compare the cover and inner-block materials. Check allowances, fold direction and clear space near the spine.'
        }
      ],
      detailsTitle:'Editorial artwork details',
      details:[
        {title:'Space near the spine',text:'Relate inner margins to the publication’s construction. Keep space between the fold, body text and small labels.'},
        {title:'Folds and allowances',text:'Check fold direction, final trim size and the position of cover graphics. Set allowances for the chosen construction.'}
      ]
    }
  }
};
