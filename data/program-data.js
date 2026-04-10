// data/program-data.js — Учебная программа: тематические блоки A2
// Feature: czech-a2-exam-prep

(function () {
  var PROGRAM_DATA = {
    blocks: [
      {
        id: "block_1",
        title: "Представление и знакомство",
        goals: [
          "Уметь представиться и спросить имя",
          "Рассказать о себе (возраст, национальность, профессия)",
          "Заполнить простую анкету с личными данными"
        ],
        grammar: [
          "Nominativ существительных",
          "Глагол být (быть) — спряжение",
          "Глагол jmenovat se (называться) — возвратный глагол"
        ],
        vocabulary: "introduction",
        dialogues: "introduction",
        quizIds: ["quiz_intro"],
        exerciseIds: ["ex_intro_1"]
      },
      {
        id: "block_2",
        title: "Семья и отношения",
        goals: [
          "Описать членов семьи и родственные связи",
          "Рассказать о семейном положении",
          "Описать внешность и характер человека"
        ],
        grammar: [
          "Притяжательные местоимения (můj, tvůj, jeho, její)",
          "Akuzativ существительных — vzor pán, žena, město",
          "Прилагательные — согласование с существительными"
        ],
        vocabulary: "family",
        dialogues: "family",
        quizIds: ["quiz_family"],
        exerciseIds: ["ex_family_1"]
      },
      {
        id: "block_3",
        title: "Покупки и магазины",
        goals: [
          "Спросить цену и оплатить покупку",
          "Описать товар (размер, цвет, количество)",
          "Вести диалог с продавцом в магазине"
        ],
        grammar: [
          "Genitiv существительных — vzor hrad, město",
          "Числительные и счёт (1–1000)",
          "Указательные местоимения (ten, ta, to)"
        ],
        vocabulary: "shopping",
        dialogues: "shopping",
        quizIds: ["quiz_shopping"],
        exerciseIds: ["ex_shopping_1"]
      },
      {
        id: "block_4",
        title: "Здоровье и врач",
        goals: [
          "Описать симптомы и самочувствие",
          "Записаться на приём к врачу",
          "Понять инструкции врача и рецепт"
        ],
        grammar: [
          "Dativ существительных — vzor pán, žena",
          "Модальные глаголы (muset, moci, smět)",
          "Возвратные глаголы (cítit se, léčit se)"
        ],
        vocabulary: "health",
        dialogues: "health",
        quizIds: ["quiz_health"],
        exerciseIds: ["ex_health_1"]
      },
      {
        id: "block_5",
        title: "Транспорт и путешествия",
        goals: [
          "Купить билет и спросить расписание",
          "Спросить и объяснить дорогу",
          "Ориентироваться в городском транспорте"
        ],
        grammar: [
          "Instrumentál существительных — vzor pán, žena, město",
          "Предлоги с instrumentálem (s, se, před, za, nad, pod, mezi)",
          "Повелительное наклонение (jděte, zastavte, odbočte)"
        ],
        vocabulary: "transport",
        dialogues: "transport",
        quizIds: ["quiz_transport"],
        exerciseIds: ["ex_transport_1"]
      },
      {
        id: "block_6",
        title: "Жильё и дом",
        goals: [
          "Описать квартиру и комнаты",
          "Вести диалог с арендодателем",
          "Сообщить о проблеме в квартире"
        ],
        grammar: [
          "Lokál существительных — vzor hrad, město, žena",
          "Предлоги с lokálem (v, ve, na, o, po, při)",
          "Прилагательные — lokál (tvrdý, jarní vzory)"
        ],
        vocabulary: "housing",
        dialogues: "housing",
        quizIds: ["quiz_housing"],
        exerciseIds: ["ex_housing_1"]
      },
      {
        id: "block_7",
        title: "Работа и профессии",
        goals: [
          "Рассказать о своей профессии и опыте работы",
          "Понять объявление о вакансии",
          "Пройти простое собеседование на чешском"
        ],
        grammar: [
          "Genitiv множественного числа",
          "Vokativ — обращение (pane, paní, doktore)",
          "Глаголы с предлогами (pracovat v, starat se o)"
        ],
        vocabulary: "work",
        dialogues: "work",
        quizIds: ["quiz_work"],
        exerciseIds: ["ex_work_1"]
      },
      {
        id: "block_8",
        title: "Свободное время и хобби",
        goals: [
          "Рассказать о своих увлечениях и хобби",
          "Пригласить друга на мероприятие",
          "Описать планы на выходные"
        ],
        grammar: [
          "Будущее время (budu + инфинитив)",
          "Akuzativ с предлогами (na, pro, za)",
          "Наречия времени (dnes, zítra, včera, často, někdy)"
        ],
        vocabulary: "leisure",
        dialogues: "leisure",
        quizIds: ["quiz_leisure"],
        exerciseIds: ["ex_leisure_1"]
      },
      {
        id: "block_9",
        title: "Внешность и характер",
        goals: [
          "Описать внешность человека (рост, цвет волос, глаз)",
          "Охарактеризовать характер и темперамент",
          "Сравнить людей по внешности и характеру"
        ],
        grammar: [
          "Прилагательные — сравнительная степень (vyšší, hezčí)",
          "Прилагательные — превосходная степень (nejvyšší, nejhezčí)",
          "Инструментал прилагательных (s dlouhými vlasy)"
        ],
        vocabulary: "appearance",
        dialogues: "family",
        quizIds: ["quiz_appearance"],
        exerciseIds: ["ex_appearance_1"]
      },
      {
        id: "block_10",
        title: "Одежда и электроника",
        goals: [
          "Описать одежду и аксессуары по цвету и размеру",
          "Вести диалог в магазине электроники",
          "Сравнить товары и выбрать подходящий"
        ],
        grammar: [
          "Akuzativ прилагательных (novou bundu, černý kabát)",
          "Указательные местоимения в akuzativu (tenhle, tamten)",
          "Конструкция líbit se + dativ (líbí se mi)"
        ],
        vocabulary: "clothing",
        dialogues: "shopping",
        quizIds: ["quiz_clothing"],
        exerciseIds: ["ex_clothing_1"]
      },
      {
        id: "block_11",
        title: "Кухня и готовка",
        goals: [
          "Назвать кухонную утварь и бытовую технику",
          "Описать процесс приготовления простого блюда",
          "Понять рецепт на чешском языке"
        ],
        grammar: [
          "Повелительное наклонение (nakrájejte, přidejte, zamíchejte)",
          "Genitiv с количественными выражениями (trochu soli, kousek másla)",
          "Возвратные глаголы в кухонном контексте (ohřát se, vařit se)"
        ],
        vocabulary: "kitchen",
        dialogues: "shopping",
        quizIds: ["quiz_kitchen"],
        exerciseIds: ["ex_kitchen_1"]
      },
      {
        id: "block_12",
        title: "Государственные услуги",
        goals: [
          "Ориентироваться в государственных учреждениях",
          "Заполнить заявление и подать документы",
          "Понять инструкции чиновника на чешском"
        ],
        grammar: [
          "Пассивные конструкции (je vyžadováno, je potřeba)",
          "Модальные глаголы с инфинитивом (musíte předložit, je třeba vyplnit)",
          "Genitiv с предлогами (bez povolení, do konce měsíce)"
        ],
        vocabulary: "government",
        dialogues: "government",
        quizIds: ["quiz_government"],
        exerciseIds: ["ex_government_1"]
      },
      {
        id: "block_13",
        title: "Ремонт и мастера",
        goals: [
          "Описать неисправность или поломку в квартире",
          "Вызвать мастера и объяснить проблему",
          "Договориться о сроках и стоимости ремонта"
        ],
        grammar: [
          "Kondicionál (chtěl bych, mohl byste, potřeboval bych)",
          "Akuzativ с глаголами (opravit kohoutek, vyměnit zámek)",
          "Временные предлоги (do pátku, za hodinu, během dne)"
        ],
        vocabulary: "repairs",
        dialogues: "repairs",
        quizIds: ["quiz_repairs"],
        exerciseIds: ["ex_repairs_1"]
      },
      {
        id: "block_14",
        title: "Автомобиль и вождение",
        goals: [
          "Описать автомобиль и его части",
          "Вести диалог на автосервисе или заправке",
          "Понять дорожные знаки и правила движения"
        ],
        grammar: [
          "Instrumentál с предлогами (jet autem, za benzínkou)",
          "Lokál с предлогами движения (na křižovatce, v zatáčce)",
          "Глаголы движения (jet, řídit, zastavit, odbočit)"
        ],
        vocabulary: "driving",
        dialogues: "driving",
        quizIds: ["quiz_driving"],
        exerciseIds: ["ex_driving_1"]
      },
      {
        id: "block_15",
        title: "Погода и времена года",
        goals: [
          "Описать текущую погоду и прогноз",
          "Рассказать о временах года и климате",
          "Обсудить планы в зависимости от погоды"
        ],
        grammar: [
          "Безличные конструкции (je teplo, je zima, prší, sněží)",
          "Будущее время для прогнозов (bude pršet, bude sněžit)",
          "Наречия степени (hodně, málo, trochu, velmi)"
        ],
        vocabulary: "weather",
        dialogues: "leisure",
        quizIds: ["quiz_weather"],
        exerciseIds: ["ex_weather_1"]
      },
      {
        id: "block_16",
        title: "Еда и ресторан",
        goals: [
          "Заказать еду и напитки в ресторане",
          "Описать вкус и состав блюда",
          "Выразить предпочтения в еде и диетические ограничения"
        ],
        grammar: [
          "Akuzativ с глаголами заказа (objednat si polévku, dát si kávu)",
          "Genitiv с партитивным значением (sklenice vody, kousek dortu)",
          "Прилагательные вкуса (sladký, slaný, kyselý, hořký, pálivý)"
        ],
        vocabulary: "food",
        dialogues: "shopping",
        quizIds: ["quiz_food"],
        exerciseIds: ["ex_food_1"]
      },
      {
        id: "block_17",
        title: "Условное наклонение и вежливость",
        goals: [
          "Образовывать условное наклонение (bych, bys, by, bychom, byste)",
          "Использовать вежливые просьбы (Chtěl bych, Mohl byste)",
          "Строить условные предложения с kdyby"
        ],
        grammar: [
          "Условное наклонение: l-причастие + bych/bys/by/bychom/byste",
          "Конструкции с kdyby (kdybych, kdybys, kdyby...)",
          "Вежливые формы: Chtěl bych, Mohl byste, Bylo by možné"
        ],
        vocabulary: "introduction",
        dialogues: "introduction",
        quizIds: ["quiz_grammar_conditional"],
        exerciseIds: ["ex_grammar_cond"]
      },
      {
        id: "block_18",
        title: "Будущее время и приставочные глаголы",
        goals: [
          "Различать будущее совершенных и несовершенных глаголов",
          "Понимать значение основных приставок (při-, od-, vy-, na-, za-)",
          "Образовывать новые глаголы с помощью приставок"
        ],
        grammar: [
          "Несовершенные: budu + инфинитив (budu psát)",
          "Совершенные: настоящее время = будущее (napíšu)",
          "Приставки: při-, od-, vy-, na-, za-, pře-, pro-, roz-, s-"
        ],
        vocabulary: "work",
        dialogues: "work",
        quizIds: ["quiz_grammar_future"],
        exerciseIds: ["ex_grammar_future"]
      },
      {
        id: "block_19",
        title: "Порядок слов и управление глаголов",
        goals: [
          "Правильно размещать энклитики на второй позиции",
          "Знать управление основных глаголов (предлог + падеж)",
          "Строить сложные предложения с который (který)"
        ],
        grammar: [
          "Правило второй позиции для энклитик",
          "Порядок энклитик: jsem → se/si → mi/ti/mu",
          "Управление: myslet na, starat se o, souhlasit s, pocházet z"
        ],
        vocabulary: "introduction",
        dialogues: "introduction",
        quizIds: ["quiz_grammar_word_order", "quiz_grammar_prepositions"],
        exerciseIds: ["ex_grammar_prep"]
      },
      {
        id: "block_20",
        title: "Подготовка к экзамену",
        goals: [
          "Знать структуру экзамена A2 для ПМЖ",
          "Уметь заполнять формуляры и бланки",
          "Владеть клише для устной и письменной части"
        ],
        grammar: [
          "Структура письма: обращение → вступление → основная часть → заключение → подпись",
          "Алгоритм описания картинки: 5 шагов",
          "Фразы-связки: za prvé, kromě toho, podle mého názoru, na závěr"
        ],
        vocabulary: "government",
        dialogues: "government",
        quizIds: ["quiz_grammar_conditional"],
        exerciseIds: ["ex_grammar_cond"]
      }
    ]
  };

  // Export for browser
  if (typeof window !== 'undefined') {
    window.PROGRAM_DATA = PROGRAM_DATA;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PROGRAM_DATA;
  }
})();
