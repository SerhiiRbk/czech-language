// data/quizzes-data.js — Тесты по темам экзамена A2
// Feature: czech-a2-exam-prep

(function () {
  var QUIZZES_DATA = {
    quizzes: [
      {
        id: "quiz_intro",
        title: "Тест: Представление и знакомство",
        topic: "introduction",
        questions: [
          {
            id: "qi1",
            text: "Как правильно сказать «Меня зовут Павел»?",
            options: ["Jmenuji se Pavel.", "Jmenuju se Pavel.", "Jmenuješ se Pavel.", "Jmenuje se Pavel."],
            correctIndex: 0,
            explanation: "Глагол jmenovat se в 1-м лице ед.ч.: jmenuji se."
          },
          {
            id: "qi2",
            text: "Выберите правильный ответ на вопрос «Odkud jste?»:",
            options: ["Jsem z Ruska.", "Jsem do Ruska.", "Jsem v Rusku.", "Jsem na Rusko."],
            correctIndex: 0,
            explanation: "На вопрос «Откуда вы?» отвечаем: Jsem z + genitiv. Rusko → z Ruska."
          },
          {
            id: "qi3",
            text: "Какая форма глагола být правильная: «Oni ___ studenti»?",
            options: ["je", "jsme", "jste", "jsou"],
            correctIndex: 3,
            explanation: "Oni (они) — 3-е лицо мн.ч. глагола být: jsou."
          },
          {
            id: "qi4",
            text: "Как спросить «Сколько вам лет?» на чешском?",
            options: ["Kolik máte roků?", "Kolik je vám let?", "Kolik jste let?", "Kolik máte let?"],
            correctIndex: 1,
            explanation: "Правильная конструкция: Kolik je vám let? (дословно: сколько вам лет)."
          },
          {
            id: "qi5",
            text: "Выберите правильную форму: «___ Čech, ale mluvím česky.»",
            options: ["Nejsem", "Nejsi", "Není", "Nejsou"],
            correctIndex: 0,
            explanation: "1-е лицо ед.ч. отрицательной формы být: nejsem."
          },
          {
            id: "qi6",
            text: "Как правильно представиться формально?",
            options: ["Ahoj, já jsem Pavel.", "Dobrý den, jmenuji se Pavel Novák.", "Čau, jsem Pavel.", "Hej, já Pavel."],
            correctIndex: 1,
            explanation: "Формальное представление: Dobrý den + jmenuji se + полное имя."
          },
          {
            id: "qi7",
            text: "Выберите правильный вариант: «Jaká je vaše ___?» (профессия)",
            options: ["práce", "profese", "povolání", "zaměstnání"],
            correctIndex: 2,
            explanation: "Вопрос о профессии: Jaké je vaše povolání? Povolání — наиболее стандартный вариант."
          },
          {
            id: "qi8",
            text: "Как сказать «Я живу в Праге»?",
            options: ["Bydlím v Prahu.", "Bydlím v Praze.", "Bydlím na Praze.", "Bydlím do Prahy."],
            correctIndex: 1,
            explanation: "Предлог v + lokál. Praha → v Praze (lokál ženského rodu, vzor žena)."
          },
          {
            id: "qi9",
            text: "Какой ответ правильный: «Těší mě» означает…",
            options: ["До свидания", "Приятно познакомиться", "Извините", "Спасибо"],
            correctIndex: 1,
            explanation: "Těší mě — устойчивое выражение «Приятно познакомиться» (дословно: радует меня)."
          },
          {
            id: "qi10",
            text: "Выберите правильную форму: «My ___ z Ukrajiny.»",
            options: ["jsem", "jsi", "jsme", "jsou"],
            correctIndex: 2,
            explanation: "My (мы) — 1-е лицо мн.ч. глагола být: jsme."
          }
        ]
      },
      {
        id: "quiz_family",
        title: "Тест: Семья и отношения",
        topic: "family",
        questions: [
          {
            id: "qf1",
            text: "Как сказать «мой брат» на чешском?",
            options: ["moje bratr", "můj bratr", "má bratr", "mé bratr"],
            correctIndex: 1,
            explanation: "Bratr — мужской род. Притяжательное местоимение: můj (м.р. ед.ч. nominativ)."
          },
          {
            id: "qf2",
            text: "Выберите правильную форму: «Mám dva ___» (сын).",
            options: ["syny", "synové", "synů", "syni"],
            correctIndex: 0,
            explanation: "Mám + akuzativ мн.ч. Syn — vzor pán: akuzativ мн.ч. = syny."
          },
          {
            id: "qf3",
            text: "Как правильно: «To je ___ sestra» (моя)?",
            options: ["můj", "moje", "mé", "má"],
            correctIndex: 1,
            explanation: "Sestra — женский род. Притяжательное местоимение: moje/má (ж.р. ед.ч. nominativ). Moje — разговорная форма."
          },
          {
            id: "qf4",
            text: "Что означает слово «tchyně»?",
            options: ["тётя", "свекровь/тёща", "бабушка", "невестка"],
            correctIndex: 1,
            explanation: "Tchyně — свекровь или тёща (мать мужа или жены)."
          },
          {
            id: "qf5",
            text: "Выберите правильную форму: «Moje dcera je ___» (красивая).",
            options: ["hezký", "hezká", "hezké", "hezcí"],
            correctIndex: 1,
            explanation: "Dcera — женский род. Прилагательное hezký в ж.р. ед.ч.: hezká."
          },
          {
            id: "qf6",
            text: "Как сказать «У меня есть двое детей»?",
            options: ["Mám dva děti.", "Mám dvě děti.", "Mám dvě dětí.", "Mám dvou dětí."],
            correctIndex: 1,
            explanation: "Děti — средний/женский род мн.ч. Числительное: dvě (для ж.р. и ср.р.)."
          },
          {
            id: "qf7",
            text: "Какое слово означает «женатый/замужняя»?",
            options: ["svobodný", "rozvedený", "ženatý/vdaná", "ovdovělý"],
            correctIndex: 2,
            explanation: "Ženatý — женатый (для мужчин), vdaná — замужняя (для женщин)."
          },
          {
            id: "qf8",
            text: "Выберите правильный вариант: «Můj otec ___ v bance.» (работает)",
            options: ["pracuje", "pracují", "pracuji", "pracuješ"],
            correctIndex: 0,
            explanation: "Otec (он) — 3-е лицо ед.ч. Pracovat: pracuje."
          },
          {
            id: "qf9",
            text: "Как правильно: «Bydlíme s ___ rodiči» (мои)?",
            options: ["moje", "mými", "mojí", "můj"],
            correctIndex: 1,
            explanation: "S + instrumentál мн.ч. Притяжательное местоимение: s mými rodiči."
          },
          {
            id: "qf10",
            text: "Что означает «vnuk»?",
            options: ["племянник", "внук", "зять", "дядя"],
            correctIndex: 1,
            explanation: "Vnuk — внук. Vnučka — внучка."
          }
        ]
      },
      {
        id: "quiz_shopping",
        title: "Тест: Покупки и магазины",
        topic: "shopping",
        questions: [
          {
            id: "qs1",
            text: "Как спросить «Сколько это стоит?» на чешском?",
            options: ["Kolik to má?", "Kolik to stojí?", "Kolik to platí?", "Kolik to dělá?"],
            correctIndex: 1,
            explanation: "Kolik to stojí? — стандартный вопрос о цене (дословно: сколько это стоит?)."
          },
          {
            id: "qs2",
            text: "Выберите правильную форму: «Chtěl bych ___ chleba.» (кусок)",
            options: ["kus", "kousek", "kousků", "kusu"],
            correctIndex: 1,
            explanation: "Chtěl bych + akuzativ. Kousek chleba — кусочек хлеба (akuzativ = kousek, неодуш. м.р.)."
          },
          {
            id: "qs3",
            text: "Как сказать «Я хотел бы заплатить»?",
            options: ["Chtěl bych platit.", "Chtěl bych zaplatit.", "Chci platit.", "Budu platit."],
            correctIndex: 1,
            explanation: "Chtěl bych zaplatit — вежливая форма «Я хотел бы заплатить». Zaplatit — совершенный вид."
          },
          {
            id: "qs4",
            text: "Что означает «sleva»?",
            options: ["цена", "скидка", "чек", "сдача"],
            correctIndex: 1,
            explanation: "Sleva — скидка. Ve slevě — со скидкой."
          },
          {
            id: "qs5",
            text: "Выберите правильный вариант: «Dáte mi ___ mléka?» (литр)",
            options: ["litr", "litru", "litrem", "litrů"],
            correctIndex: 0,
            explanation: "Dáte mi + akuzativ. Litr — неодуш. м.р., akuzativ = litr (как nominativ)."
          },
          {
            id: "qs6",
            text: "Как сказать «Могу заплатить картой?»",
            options: ["Můžu platit kartu?", "Můžu platit kartou?", "Můžu platit karta?", "Můžu platit na kartu?"],
            correctIndex: 1,
            explanation: "Platit + instrumentál. Karta → kartou (vzor žena, instrumentál)."
          },
          {
            id: "qs7",
            text: "Что означает «pokladna»?",
            options: ["примерочная", "полка", "касса", "корзина"],
            correctIndex: 2,
            explanation: "Pokladna — касса. U pokladny — у кассы."
          },
          {
            id: "qs8",
            text: "Выберите правильную форму: «Potřebuji ___ boty.» (новые)",
            options: ["nový", "nové", "novou", "novým"],
            correctIndex: 1,
            explanation: "Boty — женский род мн.ч. Akuzativ мн.ч. прилагательного: nové."
          },
          {
            id: "qs9",
            text: "Как правильно: «Kde je nejbližší ___?» (аптека)",
            options: ["lékárna", "lékárnu", "lékárně", "lékárny"],
            correctIndex: 0,
            explanation: "После kde je используется nominativ. Lékárna — nominativ ед.ч."
          },
          {
            id: "qs10",
            text: "Что означает «účtenka»?",
            options: ["скидка", "цена", "чек", "пакет"],
            correctIndex: 2,
            explanation: "Účtenka — чек (кассовый). Můžu dostat účtenku? — Можно получить чек?"
          }
        ]
      },
      {
        id: "quiz_health",
        title: "Тест: Здоровье и врач",
        topic: "health",
        questions: [
          {
            id: "qh1",
            text: "Как сказать «У меня болит голова»?",
            options: ["Bolí mě hlava.", "Bolí mi hlava.", "Mám bolest hlava.", "Hlava mě bolí."],
            correctIndex: 0,
            explanation: "Bolí mě + nominativ части тела. Bolí mě hlava — у меня болит голова."
          },
          {
            id: "qh2",
            text: "Выберите правильный вариант: «Musím jít k ___» (врач).",
            options: ["doktor", "doktora", "doktorovi", "doktorem"],
            correctIndex: 2,
            explanation: "K + dativ. Doktor — vzor pán: dativ = doktorovi."
          },
          {
            id: "qh3",
            text: "Что означает «recept»?",
            options: ["рецепт (кулинарный)", "рецепт (медицинский)", "приём", "анализ"],
            correctIndex: 1,
            explanation: "Recept — рецепт (медицинский, от врача). Также может означать кулинарный рецепт, но в контексте здоровья — медицинский."
          },
          {
            id: "qh4",
            text: "Как правильно: «Cítím se ___» (плохо)?",
            options: ["špatný", "špatně", "špatná", "špatného"],
            correctIndex: 1,
            explanation: "Cítit se + наречие. Špatně — наречие (плохо). Špatný — прилагательное."
          },
          {
            id: "qh5",
            text: "Выберите правильную форму: «Mám ___» (температура).",
            options: ["teplota", "teplotu", "teplotě", "teplotou"],
            correctIndex: 1,
            explanation: "Mám + akuzativ. Teplota → teplotu (vzor žena, akuzativ)."
          },
          {
            id: "qh6",
            text: "Как сказать «Мне нужно записаться к врачу»?",
            options: ["Potřebuji se objednat k lékaři.", "Potřebuji jít k lékaři.", "Musím objednat lékaře.", "Chci lékaře."],
            correctIndex: 0,
            explanation: "Objednat se k lékaři — записаться к врачу. K + dativ: lékař → lékaři."
          },
          {
            id: "qh7",
            text: "Что означает «lékárna»?",
            options: ["больница", "поликлиника", "аптека", "лаборатория"],
            correctIndex: 2,
            explanation: "Lékárna — аптека. Nemocnice — больница."
          },
          {
            id: "qh8",
            text: "Выберите правильный вариант: «Berte ___ třikrát denně.» (этот лек)",
            options: ["tento lék", "tohoto léku", "tomuto léku", "tímto lékem"],
            correctIndex: 0,
            explanation: "Berte + akuzativ. Tento lék — akuzativ (неодуш. м.р. = nominativ)."
          },
          {
            id: "qh9",
            text: "Как правильно: «Bolí mě v ___» (горло)?",
            options: ["krk", "krku", "krkem", "krce"],
            correctIndex: 1,
            explanation: "V + lokál. Krk → v krku (vzor hrad, lokál)."
          },
          {
            id: "qh10",
            text: "Что означает «pojišťovna»?",
            options: ["поликлиника", "страховая компания", "скорая помощь", "аптека"],
            correctIndex: 1,
            explanation: "Pojišťovna — страховая компания. Zdravotní pojišťovna — медицинская страховая."
          }
        ]
      },
      {
        id: "quiz_transport",
        title: "Тест: Транспорт и путешествия",
        topic: "transport",
        questions: [
          {
            id: "qt1",
            text: "Как спросить «Где остановка автобуса?»",
            options: ["Kde je autobusová zastávka?", "Kde je autobus zastávka?", "Kde je zastávka autobus?", "Kde je stanice autobusu?"],
            correctIndex: 0,
            explanation: "Autobusová zastávka — автобусная остановка. Прилагательное согласуется с существительным."
          },
          {
            id: "qt2",
            text: "Выберите правильную форму: «Jedu ___ Brna.» (в направлении)",
            options: ["do", "na", "v", "k"],
            correctIndex: 0,
            explanation: "Do + genitiv — в направлении города. Jedu do Brna — еду в Брно."
          },
          {
            id: "qt3",
            text: "Как сказать «Один билет, пожалуйста»?",
            options: ["Jeden lístek, prosím.", "Jednu jízdenku, prosím.", "Jeden jízdenka, prosím.", "Jednu lístek, prosím."],
            correctIndex: 1,
            explanation: "Jízdenka — билет (на транспорт), женский род. Akuzativ: jednu jízdenku."
          },
          {
            id: "qt4",
            text: "Что означает «přestup»?",
            options: ["остановка", "пересадка", "билет", "расписание"],
            correctIndex: 1,
            explanation: "Přestup — пересадка. Přestupovat — делать пересадку."
          },
          {
            id: "qt5",
            text: "Выберите правильный вариант: «Vlak odjíždí v ___ hodin.»",
            options: ["osm", "osmi", "osmou", "osmé"],
            correctIndex: 0,
            explanation: "V + akuzativ для обозначения времени: v osm hodin — в восемь часов."
          },
          {
            id: "qt6",
            text: "Как правильно: «Pojedu tam ___» (поездом)?",
            options: ["vlak", "vlakem", "vlaku", "vlaky"],
            correctIndex: 1,
            explanation: "Instrumentál для обозначения средства передвижения. Vlak → vlakem (vzor hrad)."
          },
          {
            id: "qt7",
            text: "Что означает «jízdní řád»?",
            options: ["билет", "маршрут", "расписание", "платформа"],
            correctIndex: 2,
            explanation: "Jízdní řád — расписание (транспорта)."
          },
          {
            id: "qt8",
            text: "Выберите правильную форму: «Odbočte ___» (направо).",
            options: ["doprava", "napravo", "vpravo", "pravý"],
            correctIndex: 0,
            explanation: "Odbočte doprava — поверните направо. Doprava — наречие направления."
          },
          {
            id: "qt9",
            text: "Как сказать «Этот поезд идёт до Остравы?»",
            options: ["Tento vlak jede do Ostravy?", "Tento vlak jede na Ostravu?", "Tento vlak jede v Ostravě?", "Tento vlak jede k Ostravě?"],
            correctIndex: 0,
            explanation: "Do + genitiv города. Ostrava → do Ostravy (vzor žena, genitiv)."
          },
          {
            id: "qt10",
            text: "Что означает «zpáteční jízdenka»?",
            options: ["разовый билет", "билет туда и обратно", "проездной", "детский билет"],
            correctIndex: 1,
            explanation: "Zpáteční jízdenka — билет туда и обратно. Jednosměrná jízdenka — билет в одну сторону."
          }
        ]
      },
      {
        id: "quiz_housing",
        title: "Тест: Жильё и дом",
        topic: "housing",
        questions: [
          {
            id: "qho1",
            text: "Как сказать «Я ищу квартиру»?",
            options: ["Hledám byt.", "Hledám bytu.", "Hledám bytem.", "Hledám bytě."],
            correctIndex: 0,
            explanation: "Hledám + akuzativ. Byt — неодуш. м.р., akuzativ = byt (как nominativ)."
          },
          {
            id: "qho2",
            text: "Выберите правильную форму: «Bydlím v ___ patře.» (второй)",
            options: ["druhý", "druhém", "druhému", "druhým"],
            correctIndex: 1,
            explanation: "V + lokál. Druhý → druhém (tvrdý vzor, lokál ср.р.)."
          },
          {
            id: "qho3",
            text: "Что означает «nájem»?",
            options: ["ипотека", "аренда/арендная плата", "залог", "коммунальные услуги"],
            correctIndex: 1,
            explanation: "Nájem — аренда, арендная плата. Platit nájem — платить за аренду."
          },
          {
            id: "qho4",
            text: "Как правильно: «V kuchyni je ___» (холодильник)?",
            options: ["lednice", "lednici", "lednicí", "ledničku"],
            correctIndex: 0,
            explanation: "Je + nominativ. Lednice — nominativ ед.ч. (vzor růže)."
          },
          {
            id: "qho5",
            text: "Выберите правильный вариант: «Potřebuji opravit ___» (кран).",
            options: ["kohoutek", "kohoutku", "kohoutkem", "kohoutky"],
            correctIndex: 0,
            explanation: "Opravit + akuzativ. Kohoutek — неодуш. м.р., akuzativ = kohoutek."
          },
          {
            id: "qho6",
            text: "Как сказать «Квартира с балконом»?",
            options: ["Byt s balkón.", "Byt s balkónem.", "Byt s balkónu.", "Byt na balkóně."],
            correctIndex: 1,
            explanation: "S + instrumentál. Balkón → balkónem (vzor hrad, instrumentál)."
          },
          {
            id: "qho7",
            text: "Что означает «podnájem»?",
            options: ["покупка квартиры", "субаренда", "ипотека", "общежитие"],
            correctIndex: 1,
            explanation: "Podnájem — субаренда. Bydlet v podnájmu — жить в субаренде."
          },
          {
            id: "qho8",
            text: "Выберите правильную форму: «Na stole je ___» (лампа).",
            options: ["lampu", "lampa", "lampě", "lampou"],
            correctIndex: 1,
            explanation: "Je + nominativ. Lampa — nominativ ед.ч."
          },
          {
            id: "qho9",
            text: "Как правильно: «Byt má tři ___» (комнаты)?",
            options: ["pokoje", "pokojů", "pokojí", "pokojích"],
            correctIndex: 0,
            explanation: "Mít + akuzativ мн.ч. Pokoj → pokoje (vzor hrad, akuzativ мн.ч.)."
          },
          {
            id: "qho10",
            text: "Что означает «energie» в контексте жилья?",
            options: ["электричество", "коммунальные услуги (энергии)", "отопление", "газ"],
            correctIndex: 1,
            explanation: "Energie (мн.ч.) — коммунальные услуги (электричество, газ, вода). Nájem + energie — аренда + коммуналка."
          }
        ]
      },
      {
        id: "quiz_work",
        title: "Тест: Работа и профессии",
        topic: "work",
        questions: [
          {
            id: "qw1",
            text: "Как сказать «Я работаю программистом»?",
            options: ["Pracuji jako programátor.", "Pracuji programátor.", "Pracuji s programátorem.", "Pracuji na programátora."],
            correctIndex: 0,
            explanation: "Pracovat jako + nominativ профессии. Pracuji jako programátor."
          },
          {
            id: "qw2",
            text: "Выберите правильную форму: «Hledám novou ___» (работа).",
            options: ["práce", "práci", "prací", "prácu"],
            correctIndex: 1,
            explanation: "Hledám + akuzativ. Práce → práci (vzor růže, akuzativ)."
          },
          {
            id: "qw3",
            text: "Что означает «životopis»?",
            options: ["трудовой договор", "резюме/CV", "зарплата", "собеседование"],
            correctIndex: 1,
            explanation: "Životopis — резюме, CV (дословно: жизнеописание)."
          },
          {
            id: "qw4",
            text: "Как правильно обратиться к мужчине: «Добрый день, ___!»",
            options: ["pan Novák", "pane Nováku", "panu Novákovi", "panem Novákem"],
            correctIndex: 1,
            explanation: "Обращение — vokativ. Pán → pane, Novák → Nováku. Dobrý den, pane Nováku!"
          },
          {
            id: "qw5",
            text: "Выберите правильный вариант: «Pracuji ___ osmi do pěti.»",
            options: ["z", "od", "s", "mezi"],
            correctIndex: 1,
            explanation: "Od + genitiv ... do + genitiv — с ... до. Od osmi do pěti — с восьми до пяти."
          },
          {
            id: "qw6",
            text: "Как сказать «У меня есть опыт работы»?",
            options: ["Mám pracovní zkušenosti.", "Mám práci zkušenost.", "Mám zkušenost práce.", "Mám pracovní zkušenost."],
            correctIndex: 0,
            explanation: "Pracovní zkušenosti (мн.ч.) — опыт работы. Mám + akuzativ."
          },
          {
            id: "qw7",
            text: "Что означает «pohovor»?",
            options: ["зарплата", "отпуск", "собеседование", "контракт"],
            correctIndex: 2,
            explanation: "Pohovor — собеседование. Pracovní pohovor — рабочее собеседование."
          },
          {
            id: "qw8",
            text: "Выберите правильную форму: «Staráme se o ___» (клиенты).",
            options: ["klienty", "klientů", "klientech", "klienti"],
            correctIndex: 0,
            explanation: "Starat se o + akuzativ. Klient — vzor pán (одуш.): akuzativ мн.ч. = klienty."
          },
          {
            id: "qw9",
            text: "Как правильно: «Mám ___ na dovolenou» (право)?",
            options: ["právo", "nárok", "práva", "nároku"],
            correctIndex: 1,
            explanation: "Mít nárok na + akuzativ — иметь право на. Mám nárok na dovolenou."
          },
          {
            id: "qw10",
            text: "Что означает «výplata»?",
            options: ["налог", "зарплата (выплата)", "премия", "штраф"],
            correctIndex: 1,
            explanation: "Výplata — зарплата (выплата). Plat/mzda — зарплата (оклад)."
          }
        ]
      },
      {
        id: "quiz_leisure",
        title: "Тест: Свободное время и хобби",
        topic: "leisure",
        questions: [
          {
            id: "ql1",
            text: "Как сказать «Я люблю читать книги»?",
            options: ["Rád čtu knihy.", "Rád čtím knihy.", "Rád čtám knihy.", "Rád čtuju knihy."],
            correctIndex: 0,
            explanation: "Rád/ráda + глагол. Číst — неправильный глагол: čtu, čteš, čte..."
          },
          {
            id: "ql2",
            text: "Выберите правильную форму: «Půjdeme ___ kino?» (в)",
            options: ["v", "na", "do", "k"],
            correctIndex: 2,
            explanation: "Do + genitiv — для закрытых помещений. Jít do kina. Но: jít na koncert (мероприятие)."
          },
          {
            id: "ql3",
            text: "Как правильно: «V sobotu ___ na výlet.» (поедем)",
            options: ["jedeme", "pojedeme", "budeme jet", "jeli jsme"],
            correctIndex: 1,
            explanation: "Будущее время совершенного вида: pojedeme (поедем). Jet → pojedu, pojedeš, pojede..."
          },
          {
            id: "ql4",
            text: "Что означает «divadlo»?",
            options: ["кино", "театр", "музей", "стадион"],
            correctIndex: 1,
            explanation: "Divadlo — театр. Jít do divadla — пойти в театр."
          },
          {
            id: "ql5",
            text: "Выберите правильный вариант: «Hraji ___ každý týden.» (футбол)",
            options: ["fotbal", "fotbalu", "fotbalem", "fotbale"],
            correctIndex: 0,
            explanation: "Hrát + akuzativ. Fotbal — неодуш. м.р., akuzativ = fotbal."
          },
          {
            id: "ql6",
            text: "Как пригласить друга: «Nechceš jít ___ na pivo?»",
            options: ["dnes večer", "dnes večerem", "dnes večera", "dnes večeru"],
            correctIndex: 0,
            explanation: "Dnes večer — сегодня вечером. Наречие времени, не склоняется."
          },
          {
            id: "ql7",
            text: "Выберите правильную форму: «Zajímám se ___ hudbu.» (о)",
            options: ["na", "o", "za", "v"],
            correctIndex: 1,
            explanation: "Zajímat se o + akuzativ — интересоваться чем-л. Zajímám se o hudbu."
          },
          {
            id: "ql8",
            text: "Как сказать «В выходные я обычно отдыхаю»?",
            options: ["O víkendu obvykle odpočívám.", "Na víkend obvykle odpočívám.", "V víkendu obvykle odpočívám.", "Za víkend obvykle odpočívám."],
            correctIndex: 0,
            explanation: "O víkendu — в выходные (o + lokál). Odpočívat — отдыхать."
          },
          {
            id: "ql9",
            text: "Что означает «procházka»?",
            options: ["пробежка", "прогулка", "поездка", "экскурсия"],
            correctIndex: 1,
            explanation: "Procházka — прогулка. Jít na procházku — пойти на прогулку."
          },
          {
            id: "ql10",
            text: "Как правильно: «Budu ___ celý víkend.» (отдыхать)",
            options: ["odpočívat", "odpočívám", "odpočíval", "odpočinu"],
            correctIndex: 0,
            explanation: "Будущее время несовершенного вида: budu + инфинитив. Budu odpočívat."
          }
        ]
      },
      {
        id: "quiz_appearance",
        title: "Тест: Внешность и характер",
        topic: "appearance",
        questions: [
          {
            id: "qa1",
            text: "Как сказать «Он высокий» на чешском?",
            options: ["On je vysoká.", "On je vysoký.", "On je vysoké.", "On je vysocí."],
            correctIndex: 1,
            explanation: "On — м.р. Прилагательное vysoký в м.р. ед.ч. nominativ: vysoký."
          },
          {
            id: "qa2",
            text: "Выберите правильную форму: «Moje kamarádka je ___» (худая).",
            options: ["štíhlý", "štíhlá", "štíhlé", "štíhlí"],
            correctIndex: 1,
            explanation: "Kamarádka — ж.р. Прилагательное štíhlý в ж.р. ед.ч.: štíhlá."
          },
          {
            id: "qa3",
            text: "Что означает слово «vousy»?",
            options: ["волосы", "борода/усы", "брови", "ресницы"],
            correctIndex: 1,
            explanation: "Vousy — борода, усы. Mít vousy — иметь бороду."
          },
          {
            id: "qa4",
            text: "Как правильно: «Má ___ vlasy» (длинные)?",
            options: ["dlouhý", "dlouhé", "dlouhou", "dlouhá"],
            correctIndex: 1,
            explanation: "Vlasy — м.р. мн.ч. Akuzativ мн.ч. прилагательного: dlouhé."
          },
          {
            id: "qa5",
            text: "Выберите правильный вариант: «Je to ___ člověk» (добрый).",
            options: ["hodná", "hodný", "hodné", "hodní"],
            correctIndex: 1,
            explanation: "Člověk — м.р. Прилагательное hodný в м.р. ед.ч. nominativ: hodný."
          },
          {
            id: "qa6",
            text: "Что означает «plešatý»?",
            options: ["кудрявый", "лысый", "седой", "рыжий"],
            correctIndex: 1,
            explanation: "Plešatý — лысый. Kudrnatý — кудрявый, šedivý — седой."
          },
          {
            id: "qa7",
            text: "Как сказать «У неё голубые глаза»?",
            options: ["Má modré oči.", "Má modrý oči.", "Má modrou oči.", "Má modrá oči."],
            correctIndex: 0,
            explanation: "Oči — ж.р. мн.ч. Akuzativ мн.ч. прилагательного modrý: modré."
          },
          {
            id: "qa8",
            text: "Выберите правильную форму: «Vypadá ___» (молодо).",
            options: ["mladý", "mladě", "mladá", "mladého"],
            correctIndex: 1,
            explanation: "Vypadat + наречие. Mladě — наречие (молодо). Mladý — прилагательное."
          },
          {
            id: "qa9",
            text: "Что означает «spolehlivý»?",
            options: ["ленивый", "надёжный", "весёлый", "скромный"],
            correctIndex: 1,
            explanation: "Spolehlivý — надёжный. Spolehlivý člověk — надёжный человек."
          },
          {
            id: "qa10",
            text: "Как правильно: «Ona je velmi ___» (умная)?",
            options: ["chytrý", "chytrá", "chytré", "chytří"],
            correctIndex: 1,
            explanation: "Ona — ж.р. Прилагательное chytrý в ж.р. ед.ч.: chytrá."
          }
        ]
      },
      {
        id: "quiz_clothing",
        title: "Тест: Одежда и электроника",
        topic: "clothing",
        questions: [
          {
            id: "qcl1",
            text: "Как сказать «Мне нужна рубашка размера L»?",
            options: ["Potřebuji košili velikost L.", "Potřebuji košili velikosti L.", "Potřebuji košile velikost L.", "Potřebuji košilu velikosti L."],
            correctIndex: 1,
            explanation: "Potřebuji + akuzativ. Košile → košili (vzor růže, akuzativ). Velikosti — genitiv."
          },
          {
            id: "qcl2",
            text: "Выберите правильную форму: «Obléknu si ___ bundu» (тёплую).",
            options: ["teplý", "teplou", "teplé", "teplá"],
            correctIndex: 1,
            explanation: "Obléknout si + akuzativ. Bunda — ж.р., akuzativ: teplou bundu."
          },
          {
            id: "qcl3",
            text: "Что означает «rukavice»?",
            options: ["шарф", "перчатки", "шапка", "носки"],
            correctIndex: 1,
            explanation: "Rukavice — перчатки. Šála — шарф, čepice — шапка."
          },
          {
            id: "qcl4",
            text: "Как правильно: «Toto tričko je mi ___» (маленькое)?",
            options: ["malý", "malá", "malé", "malí"],
            correctIndex: 2,
            explanation: "Tričko — ср.р. Прилагательное malý в ср.р. ед.ч.: malé."
          },
          {
            id: "qcl5",
            text: "Выберите правильный вариант: «Kde si můžu ___ tyhle kalhoty?» (примерить)",
            options: ["zkusit", "vyzkoušet", "obléknout", "nosit"],
            correctIndex: 1,
            explanation: "Vyzkoušet (si) — примерить. Kde si můžu vyzkoušet...? — Где я могу примерить...?"
          },
          {
            id: "qcl6",
            text: "Что означает «nabíječka»?",
            options: ["наушники", "зарядное устройство", "клавиатура", "флешка"],
            correctIndex: 1,
            explanation: "Nabíječka — зарядное устройство. Nabíjet — заряжать."
          },
          {
            id: "qcl7",
            text: "Как сказать «Эти туфли слишком дорогие»?",
            options: ["Tyto boty jsou moc drahé.", "Tyto boty jsou moc drahý.", "Tyto boty jsou moc drahá.", "Tyto boty jsou moc drahých."],
            correctIndex: 0,
            explanation: "Boty — ж.р. мн.ч. Прилагательное drahý в мн.ч.: drahé."
          },
          {
            id: "qcl8",
            text: "Выберите правильную форму: «Potřebuji nový ___» (мобильный телефон).",
            options: ["mobil", "mobilu", "mobilem", "mobily"],
            correctIndex: 0,
            explanation: "Potřebuji + akuzativ. Mobil — неодуш. м.р., akuzativ = mobil."
          },
          {
            id: "qcl9",
            text: "Как правильно: «Sundej si ___» (куртку)?",
            options: ["bunda", "bundu", "bundě", "bundou"],
            correctIndex: 1,
            explanation: "Sundat si + akuzativ. Bunda → bundu (vzor žena, akuzativ)."
          },
          {
            id: "qcl10",
            text: "Что означает «sluchátka»?",
            options: ["колонки", "наушники", "микрофон", "динамик"],
            correctIndex: 1,
            explanation: "Sluchátka — наушники. Bezdrátová sluchátka — беспроводные наушники."
          }
        ]
      },
      {
        id: "quiz_kitchen",
        title: "Тест: Кухня и приготовление пищи",
        topic: "kitchen",
        questions: [
          {
            id: "qk1",
            text: "Как сказать «Я варю суп»?",
            options: ["Vařím polévku.", "Vařím polévka.", "Vařím polévce.", "Vařím polévkou."],
            correctIndex: 0,
            explanation: "Vařit + akuzativ. Polévka → polévku (vzor žena, akuzativ)."
          },
          {
            id: "qk2",
            text: "Выберите правильную форму: «Podej mi ___, prosím» (нож).",
            options: ["nůž", "nože", "noži", "nožem"],
            correctIndex: 0,
            explanation: "Podat + akuzativ. Nůž — неодуш. м.р., akuzativ = nůž."
          },
          {
            id: "qk3",
            text: "Что означает «prkénko»?",
            options: ["сковорода", "разделочная доска", "кастрюля", "тарелка"],
            correctIndex: 1,
            explanation: "Prkénko — разделочная доска (для нарезки). Krájet na prkénku — резать на доске."
          },
          {
            id: "qk4",
            text: "Как правильно: «Umyj si ___» (руки)?",
            options: ["ruce", "ruky", "rukou", "rukám"],
            correctIndex: 0,
            explanation: "Umýt si + akuzativ. Ruka → ruce (akuzativ мн.ч., неправильная форма)."
          },
          {
            id: "qk5",
            text: "Выберите правильный вариант: «Dej to do ___» (холодильник).",
            options: ["lednice", "lednici", "lednicí", "ledničky"],
            correctIndex: 0,
            explanation: "Do + genitiv. Lednice → lednice (vzor růže, genitiv = nominativ)."
          },
          {
            id: "qk6",
            text: "Что означает «utěrka»?",
            options: ["губка", "полотенце/тряпка для посуды", "щётка", "мыло"],
            correctIndex: 1,
            explanation: "Utěrka — кухонное полотенце, тряпка. Utřít — вытереть."
          },
          {
            id: "qk7",
            text: "Как сказать «Нужно помыть посуду»?",
            options: ["Musím umýt nádobí.", "Musím umýt nádobu.", "Musím mýt nádobím.", "Musím umýt nádobě."],
            correctIndex: 0,
            explanation: "Umýt + akuzativ. Nádobí — ср.р. (vzor stavení), akuzativ = nádobí."
          },
          {
            id: "qk8",
            text: "Выберите правильную форму: «Oloupej ___» (картошку).",
            options: ["brambory", "brambor", "bramborů", "bramborách"],
            correctIndex: 0,
            explanation: "Oloupat + akuzativ мн.ч. Brambor/brambora → brambory (akuzativ мн.ч.)."
          },
          {
            id: "qk9",
            text: "Как правильно: «Voda v ___ se vaří» (чайник)?",
            options: ["konvice", "konvici", "konvicí", "konvičce"],
            correctIndex: 1,
            explanation: "V + lokál. Konvice → v konvici (vzor růže, lokál)."
          },
          {
            id: "qk10",
            text: "Что означает «struhadlo»?",
            options: ["дуршлаг", "тёрка", "скалка", "венчик"],
            correctIndex: 1,
            explanation: "Struhadlo — тёрка. Strouhat — тереть (на тёрке)."
          }
        ]
      },
      {
        id: "quiz_government",
        title: "Тест: Государственные услуги и документы",
        topic: "government",
        questions: [
          {
            id: "qg1",
            text: "Как сказать «Мне нужно продлить визу»?",
            options: ["Potřebuji prodloužit vízum.", "Potřebuji prodloužit víza.", "Potřebuji prodloužit vízu.", "Potřebuji prodloužit vízem."],
            correctIndex: 0,
            explanation: "Prodloužit + akuzativ. Vízum — ср.р., akuzativ = vízum."
          },
          {
            id: "qg2",
            text: "Выберите правильную форму: «Musím jít na ___» (полиция по делам иностранцев).",
            options: ["cizinecká policie", "cizineckou policii", "cizinecké policii", "cizineckou policie"],
            correctIndex: 1,
            explanation: "Na + akuzativ. Cizinecká policie → cizineckou policii (ж.р. akuzativ)."
          },
          {
            id: "qg3",
            text: "Что означает «občanský průkaz»?",
            options: ["загранпаспорт", "удостоверение личности", "водительские права", "страховой полис"],
            correctIndex: 1,
            explanation: "Občanský průkaz — удостоверение личности (ID-карта). Cestovní pas — загранпаспорт."
          },
          {
            id: "qg4",
            text: "Как правильно: «Vyplňte tento ___» (формуляр)?",
            options: ["formulář", "formuláře", "formuláři", "formulářem"],
            correctIndex: 0,
            explanation: "Vyplnit + akuzativ. Formulář — неодуш. м.р., akuzativ = formulář."
          },
          {
            id: "qg5",
            text: "Выберите правильный вариант: «Potřebuji ___ z rejstříku trestů» (выписку).",
            options: ["výpis", "výpisu", "výpisem", "výpisy"],
            correctIndex: 0,
            explanation: "Potřebuji + akuzativ. Výpis — неодуш. м.р., akuzativ = výpis."
          },
          {
            id: "qg6",
            text: "Что означает «matrika»?",
            options: ["налоговая", "ЗАГС/матрика", "суд", "нотариус"],
            correctIndex: 1,
            explanation: "Matrika — ЗАГС (отдел записи актов гражданского состояния)."
          },
          {
            id: "qg7",
            text: "Как сказать «Где я могу получить разрешение на пребывание?»",
            options: ["Kde mohu dostat povolení k pobytu?", "Kde mohu dostat povolení na pobyt?", "Kde mohu dostat povolení pobytu?", "Kde mohu dostat povolení s pobytem?"],
            correctIndex: 0,
            explanation: "Povolení k pobytu — разрешение на пребывание. K + dativ: pobyt → pobytu."
          },
          {
            id: "qg8",
            text: "Выберите правильную форму: «Zaplaťte správní ___» (пошлину).",
            options: ["poplatek", "poplatku", "poplatkem", "poplatky"],
            correctIndex: 0,
            explanation: "Zaplatit + akuzativ. Poplatek — неодуш. м.р., akuzativ = poplatek."
          },
          {
            id: "qg9",
            text: "Как правильно: «Přihlásit se k trvalému ___» (пребыванию)?",
            options: ["pobyt", "pobytu", "pobytem", "pobytě"],
            correctIndex: 1,
            explanation: "K + dativ. Pobyt → pobytu (vzor hrad, dativ)."
          },
          {
            id: "qg10",
            text: "Что означает «ověřená kopie»?",
            options: ["оригинал", "заверенная копия", "фотокопия", "электронная копия"],
            correctIndex: 1,
            explanation: "Ověřená kopie — заверенная копия. Ověřit — заверить, подтвердить."
          }
        ]
      },
      {
        id: "quiz_repairs",
        title: "Тест: Ремонт и мастера",
        topic: "repairs",
        questions: [
          {
            id: "qr1",
            text: "Как сказать «Мне нужен сантехник»?",
            options: ["Potřebuji instalatéra.", "Potřebuji instalatér.", "Potřebuji instalatérem.", "Potřebuji instalatéru."],
            correctIndex: 0,
            explanation: "Potřebuji + akuzativ. Instalatér — одуш. м.р., akuzativ = instalatéra."
          },
          {
            id: "qr2",
            text: "Выберите правильную форму: «Rozbil se mi ___» (кран).",
            options: ["kohoutek", "kohoutku", "kohoutkem", "kohoutky"],
            correctIndex: 0,
            explanation: "Rozbít se — сломаться. Kohoutek — nominativ (подлежащее)."
          },
          {
            id: "qr3",
            text: "Что означает «elektrikář»?",
            options: ["сантехник", "электрик", "маляр", "столяр"],
            correctIndex: 1,
            explanation: "Elektrikář — электрик. Instalatér — сантехник, malíř — маляр."
          },
          {
            id: "qr4",
            text: "Как правильно: «Potřebuji opravit ___» (стиральную машину)?",
            options: ["pračka", "pračku", "pračce", "pračkou"],
            correctIndex: 1,
            explanation: "Opravit + akuzativ. Pračka → pračku (vzor žena, akuzativ)."
          },
          {
            id: "qr5",
            text: "Выберите правильный вариант: «Teče mi ___» (труба).",
            options: ["trubka", "trubku", "trubce", "trubkou"],
            correctIndex: 0,
            explanation: "Téct — течь. Trubka — nominativ (подлежащее). Teče mi trubka — у меня течёт труба."
          },
          {
            id: "qr6",
            text: "Что означает «zámečník»?",
            options: ["стекольщик", "слесарь/замочник", "плотник", "каменщик"],
            correctIndex: 1,
            explanation: "Zámečník — слесарь, замочник. Zámek — замок."
          },
          {
            id: "qr7",
            text: "Как сказать «Не работает отопление»?",
            options: ["Nefunguje topení.", "Nefunguje topením.", "Nefunguje topení se.", "Nefunguje na topení."],
            correctIndex: 0,
            explanation: "Nefungovat — не работать. Topení — nominativ (подлежащее)."
          },
          {
            id: "qr8",
            text: "Выберите правильную форму: «Zavolejte ___» (мастера).",
            options: ["řemeslník", "řemeslníka", "řemeslníku", "řemeslníkem"],
            correctIndex: 1,
            explanation: "Zavolat + akuzativ. Řemeslník — одуш. м.р., akuzativ = řemeslníka."
          },
          {
            id: "qr9",
            text: "Как правильно: «Musím vyměnit ___» (лампочку)?",
            options: ["žárovka", "žárovku", "žárovce", "žárovkou"],
            correctIndex: 1,
            explanation: "Vyměnit + akuzativ. Žárovka → žárovku (vzor žena, akuzativ)."
          },
          {
            id: "qr10",
            text: "Что означает «ucpaný»?",
            options: ["сломанный", "засорённый/забитый", "протекающий", "ржавый"],
            correctIndex: 1,
            explanation: "Ucpaný — засорённый, забитый. Ucpaný odpad — засорённый слив."
          }
        ]
      },
      {
        id: "quiz_driving",
        title: "Тест: Вождение и дорожное движение",
        topic: "driving",
        questions: [
          {
            id: "qd1",
            text: "Как сказать «Где ближайшая заправка?»",
            options: ["Kde je nejbližší čerpací stanice?", "Kde je nejbližší benzínka?", "Kde je nejbližší pumpa?", "Все варианты верны."],
            correctIndex: 3,
            explanation: "Čerpací stanice, benzínka, pumpa — все означают заправочную станцию."
          },
          {
            id: "qd2",
            text: "Выберите правильную форму: «Musím natankovat ___» (бензин).",
            options: ["benzín", "benzínu", "benzínem", "benzíny"],
            correctIndex: 0,
            explanation: "Natankovat + akuzativ. Benzín — неодуш. м.р., akuzativ = benzín."
          },
          {
            id: "qd3",
            text: "Что означает «řidičský průkaz»?",
            options: ["техпаспорт", "водительские права", "страховой полис", "регистрация"],
            correctIndex: 1,
            explanation: "Řidičský průkaz — водительские права. Řidič — водитель."
          },
          {
            id: "qd4",
            text: "Как правильно: «Zapněte si ___» (ремень безопасности)?",
            options: ["bezpečnostní pás", "bezpečnostního pásu", "bezpečnostním pásem", "bezpečnostní pásy"],
            correctIndex: 0,
            explanation: "Zapnout si + akuzativ. Bezpečnostní pás — неодуш. м.р., akuzativ = pás."
          },
          {
            id: "qd5",
            text: "Выберите правильный вариант: «Tady je zákaz ___» (стоянки).",
            options: ["parkování", "parkovat", "parkováním", "parkuje"],
            correctIndex: 0,
            explanation: "Zákaz + genitiv. Parkování — ср.р. (vzor stavení), genitiv = parkování."
          },
          {
            id: "qd6",
            text: "Что означает «křižovatka»?",
            options: ["мост", "перекрёсток", "тоннель", "объезд"],
            correctIndex: 1,
            explanation: "Křižovatka — перекрёсток. Na křižovatce — на перекрёстке."
          },
          {
            id: "qd7",
            text: "Как сказать «Ограничение скорости — 50 км/ч»?",
            options: ["Rychlostní omezení je padesát km/h.", "Omezení rychlosti je padesát km/h.", "Rychlost omezení je padesát km/h.", "Omezení na rychlost je padesát km/h."],
            correctIndex: 1,
            explanation: "Omezení rychlosti — ограничение скорости. Rychlost — genitiv: rychlosti."
          },
          {
            id: "qd8",
            text: "Выберите правильную форму: «Přední ___ je prasklé» (стекло).",
            options: ["sklo", "skla", "sklu", "sklem"],
            correctIndex: 0,
            explanation: "Sklo — nominativ (подлежащее). Prasklé — ср.р. прилагательное: prasklé."
          },
          {
            id: "qd9",
            text: "Как правильно: «Mám ___ pneumatiku» (проколотую)?",
            options: ["píchlý", "píchlou", "píchlé", "píchlá"],
            correctIndex: 1,
            explanation: "Mám + akuzativ. Pneumatika — ж.р., akuzativ: píchlou pneumatiku."
          },
          {
            id: "qd10",
            text: "Что означает «dálnice»?",
            options: ["объездная дорога", "автомагистраль", "просёлочная дорога", "парковка"],
            correctIndex: 1,
            explanation: "Dálnice — автомагистраль. Dálniční známka — виньетка для автомагистрали."
          }
        ]
      },
      {
        id: "quiz_weather",
        title: "Тест: Погода и времена года",
        topic: "weather",
        questions: [
          {
            id: "qwe1",
            text: "Как сказать «Сегодня солнечно»?",
            options: ["Dnes je slunečno.", "Dnes je slunce.", "Dnes je slunečný.", "Dnes je slunečná."],
            correctIndex: 0,
            explanation: "Slunečno — безличная форма (солнечно). Dnes je slunečno."
          },
          {
            id: "qwe2",
            text: "Выберите правильную форму: «V ___ je hodně sněhu» (зимой).",
            options: ["zima", "zimě", "zimu", "zimou"],
            correctIndex: 1,
            explanation: "V + lokál. Zima → v zimě (vzor žena, lokál)."
          },
          {
            id: "qwe3",
            text: "Что означает «bouřka»?",
            options: ["ветер", "гроза", "туман", "мороз"],
            correctIndex: 1,
            explanation: "Bouřka — гроза. Vítr — ветер, mlha — туман, mráz — мороз."
          },
          {
            id: "qwe4",
            text: "Как правильно: «Venku je ___ stupňů» (минус пять)?",
            options: ["mínus pět", "mínus pěti", "mínus pětí", "mínus páté"],
            correctIndex: 0,
            explanation: "Mínus pět stupňů — минус пять градусов. Числительное в основной форме."
          },
          {
            id: "qwe5",
            text: "Выберите правильный вариант: «Na jaře ___ květiny» (цветут).",
            options: ["kvetou", "kvete", "kvetí", "kveteme"],
            correctIndex: 0,
            explanation: "Květiny (они) — 3-е лицо мн.ч. Kvést: kvetou."
          },
          {
            id: "qwe6",
            text: "Что означает «předpověď počasí»?",
            options: ["климат", "прогноз погоды", "температура", "атмосферное давление"],
            correctIndex: 1,
            explanation: "Předpověď počasí — прогноз погоды. Předpověď — прогноз, počasí — погода."
          },
          {
            id: "qwe7",
            text: "Как сказать «Идёт дождь»?",
            options: ["Prší.", "Dešťuje.", "Je déšť.", "Padá déšť."],
            correctIndex: 0,
            explanation: "Prší — идёт дождь (безличный глагол). Pršet — идти (о дожде)."
          },
          {
            id: "qwe8",
            text: "Выберите правильную форму: «V ___ je krásně» (осенью).",
            options: ["podzim", "podzimu", "podzimě", "podzimem"],
            correctIndex: 0,
            explanation: "Na podzim — осенью (направление). V + lokál не используется с podzim стандартно; говорят na podzim."
          },
          {
            id: "qwe9",
            text: "Как правильно: «Fouká silný ___» (ветер)?",
            options: ["vítr", "větru", "větrem", "větry"],
            correctIndex: 0,
            explanation: "Foukat — дуть. Vítr — nominativ (подлежащее). Fouká silný vítr."
          },
          {
            id: "qwe10",
            text: "Что означает «oblačno»?",
            options: ["ясно", "облачно", "дождливо", "ветрено"],
            correctIndex: 1,
            explanation: "Oblačno — облачно. Jasno — ясно, zataženo — пасмурно."
          }
        ]
      },
      {
        id: "quiz_food",
        title: "Тест: Еда и ресторан",
        topic: "food",
        questions: [
          {
            id: "qfo1",
            text: "Как сказать «Я хотел бы заказать»?",
            options: ["Chtěl bych objednat.", "Chtěl bych objednávat.", "Chci objednat.", "Budu objednat."],
            correctIndex: 0,
            explanation: "Chtěl bych + инфинитив — вежливая форма. Objednat — совершенный вид."
          },
          {
            id: "qfo2",
            text: "Выберите правильную форму: «Dám si ___ polévku» (чесночную).",
            options: ["česnekový", "česnekovou", "česneková", "česnekovém"],
            correctIndex: 1,
            explanation: "Dát si + akuzativ. Polévka — ж.р., akuzativ: česnekovou polévku."
          },
          {
            id: "qfo3",
            text: "Что означает «příloha» в контексте ресторана?",
            options: ["десерт", "гарнир", "напиток", "закуска"],
            correctIndex: 1,
            explanation: "Příloha — гарнир (рис, картофель, овощи). Předkrm — закуска, dezert — десерт."
          },
          {
            id: "qfo4",
            text: "Как правильно: «Máte ___ jídlo?» (вегетарианское)",
            options: ["vegetariánský", "vegetariánské", "vegetariánskou", "vegetariánská"],
            correctIndex: 1,
            explanation: "Jídlo — ср.р. Прилагательное в ср.р. akuzativ: vegetariánské."
          },
          {
            id: "qfo5",
            text: "Выберите правильный вариант: «Přineste mi ___, prosím» (счёт).",
            options: ["účet", "účtu", "účtem", "účty"],
            correctIndex: 0,
            explanation: "Přinést + akuzativ. Účet — неодуш. м.р., akuzativ = účet."
          },
          {
            id: "qfo6",
            text: "Что означает «hlavní chod»?",
            options: ["закуска", "основное блюдо", "десерт", "напиток"],
            correctIndex: 1,
            explanation: "Hlavní chod — основное блюдо. Předkrm — закуска, dezert — десерт."
          },
          {
            id: "qfo7",
            text: "Как сказать «Я не ем мясо»?",
            options: ["Nejím maso.", "Nejím masa.", "Nejím masem.", "Nejím mase."],
            correctIndex: 0,
            explanation: "Jíst + akuzativ. Maso — ср.р., akuzativ = maso. Nejíst — не есть."
          },
          {
            id: "qfo8",
            text: "Выберите правильную форму: «Dám si sklenici ___» (вина).",
            options: ["víno", "vína", "vínu", "vínem"],
            correctIndex: 1,
            explanation: "Sklenice + genitiv. Víno → vína (vzor město, genitiv)."
          },
          {
            id: "qfo9",
            text: "Как правильно: «Je to moc ___» (острое)?",
            options: ["pálivý", "pálivé", "pálivá", "pálivě"],
            correctIndex: 1,
            explanation: "To — ср.р. Прилагательное pálivý в ср.р.: pálivé."
          },
          {
            id: "qfo10",
            text: "Что означает «spropitné»?",
            options: ["счёт", "чаевые", "меню", "скидка"],
            correctIndex: 1,
            explanation: "Spropitné — чаевые. Nechat spropitné — оставить чаевые."
          }
        ]
      },
      {
        id: "quiz_grammar_conditional",
        title: "Тест: Условное наклонение",
        topic: "grammar",
        questions: [
          { id: "qgc1", text: "Как правильно: 'Я бы хотел кофе'?", options: ["Chtěl bych kávu.", "Chtěl jsem kávu.", "Budu chtít kávu.", "Chtěl budu kávu."], correctIndex: 0, explanation: "Условное наклонение: l-причастие + bych. Chtěl bych = я бы хотел." },
          { id: "qgc2", text: "Выберите правильную форму: 'Если бы шёл дождь, мы бы остались дома.'", options: ["Kdyby pršelo, zůstali bychom doma.", "Když prší, zůstaneme doma.", "Kdyby prší, zůstali jsme doma.", "Jestli pršelo, zůstali bychom doma."], correctIndex: 0, explanation: "Kdyby + l-причастие в обеих частях. Kdyby pršelo, zůstali bychom doma." },
          { id: "qgc3", text: "Какая форма условной частицы для 'vy'?", options: ["by", "bych", "byste", "bychom"], correctIndex: 2, explanation: "Формы: já-bych, ty-bys, on-by, my-bychom, vy-byste, oni-by." },
          { id: "qgc4", text: "'Mohli byste mi pomoci?' — это:", options: ["вежливая просьба", "приказ", "прошедшее время", "будущее время"], correctIndex: 0, explanation: "Условное наклонение часто используется для вежливых просьб." },
          { id: "qgc5", text: "Как сказать 'Если бы я знал, я бы пришёл'?", options: ["Kdybych věděl, přišel bych.", "Když vím, přijdu.", "Kdybych vím, přijdu bych.", "Jestli věděl, přišel jsem."], correctIndex: 0, explanation: "Kdybych věděl (если бы я знал) + přišel bych (я бы пришёл)." },
          { id: "qgc6", text: "Как сказать 'Мы бы хотели забронировать столик'?", options: ["Chtěli bychom rezervovat stůl.", "Chtěli jsme rezervovat stůl.", "Budeme chtít rezervovat stůl.", "Chceme rezervovat stůl."], correctIndex: 0, explanation: "Chtěli bychom = мы бы хотели. Условное наклонение для вежливости." },
          { id: "qgc7", text: "Какая форма условной частицы для 'já'?", options: ["bych", "bys", "by", "bychom"], correctIndex: 0, explanation: "Já → bych, ty → bys, on → by, my → bychom, vy → byste." },
          { id: "qgc8", text: "'Rád bych zaplatil' означает:", options: ["Я бы хотел заплатить.", "Я заплатил.", "Я буду платить.", "Я плачу."], correctIndex: 0, explanation: "Rád bych + l-причастие = я бы хотел + действие." },
          { id: "qgc9", text: "Как образуется kdyby для 'my'?", options: ["kdybychom", "kdybych", "kdybyste", "kdyby"], correctIndex: 0, explanation: "Kdy + bychom = kdybychom. Kdybychom měli čas, šli bychom." },
          { id: "qgc10", text: "'Bylo by možné dostat slevu?' — это:", options: ["вежливый вопрос в условном наклонении", "вопрос в прошедшем времени", "вопрос в будущем времени", "приказ"], correctIndex: 0, explanation: "Bylo by možné = было бы возможно — вежливая форма вопроса." }
        ]
      },
      {
        id: "quiz_grammar_prepositions",
        title: "Тест: Предлоги и падежи",
        topic: "grammar",
        questions: [
          { id: "qgp1", text: "Какой предлог: 'Myslím ___ tebe'?", options: ["na", "o", "s", "z"], correctIndex: 0, explanation: "Myslet NA + akuzativ. Myslím na tebe = думаю о тебе." },
          { id: "qgp2", text: "Какой падеж после 'v'?", options: ["akuzativ (направление) / lokál (место)", "genitiv", "dativ", "instrumentál"], correctIndex: 0, explanation: "V + akuzativ (куда): Jdu v kino. V + lokál (где): Jsem v kině." },
          { id: "qgp3", text: "'Starám se ___ děti' — какой предлог?", options: ["o", "na", "s", "za"], correctIndex: 0, explanation: "Starat se O + akuzativ. Starám se o děti = забочусь о детях." },
          { id: "qgp4", text: "'Pocházím ___ Ruska' — какой предлог?", options: ["z", "od", "s", "na"], correctIndex: 0, explanation: "Pocházet Z + genitiv. Pocházím z Ruska = я родом из России." },
          { id: "qgp5", text: "'Souhlasím ___ vámi' — какой предлог?", options: ["s", "na", "o", "k"], correctIndex: 0, explanation: "Souhlasit S + instrumentál. Souhlasím s vámi = согласен с вами." },
          { id: "qgp6", text: "'Těším se ___ dovolenou' — какой предлог?", options: ["na", "o", "s", "z"], correctIndex: 0, explanation: "Těšit se NA + akuzativ. Těším se na dovolenou = жду отпуск." },
          { id: "qgp7", text: "'Bojím se ___ děti' — какой предлог?", options: ["o", "na", "z", "s"], correctIndex: 0, explanation: "Bát se O + akuzativ (бояться за). Bojím se o děti = боюсь за детей." },
          { id: "qgp8", text: "Какой падеж после предлога 'do'?", options: ["genitiv", "akuzativ", "lokál", "dativ"], correctIndex: 0, explanation: "Do + genitiv. Jdu do obchodu (genitiv от obchod)." },
          { id: "qgp9", text: "'Pomáhám mamince' — какой падеж?", options: ["dativ", "akuzativ", "genitiv", "instrumentál"], correctIndex: 0, explanation: "Pomáhat + dativ (без предлога). Mamince = dativ от maminka." },
          { id: "qgp10", text: "'Zajímám se ___ historii' — какой предлог?", options: ["o", "na", "s", "za"], correctIndex: 0, explanation: "Zajímat se O + akuzativ. Zajímám se o historii = интересуюсь историей." }
        ]
      },
      {
        id: "quiz_grammar_word_order",
        title: "Тест: Порядок слов",
        topic: "grammar",
        questions: [
          { id: "qgw1", text: "Какое предложение правильное?", options: ["Včera jsem byl v Praze.", "Včera v Praze jsem byl.", "Jsem včera byl v Praze.", "Se jmenuji Pavel."], correctIndex: 0, explanation: "Энклитика jsem стоит на второй позиции: Včera jsem byl v Praze." },
          { id: "qgw2", text: "Правильный порядок энклитик:", options: ["jsem se mu omluvil", "se jsem mu omluvil", "mu jsem se omluvil", "jsem mu se omluvil"], correctIndex: 0, explanation: "Порядок: 1) jsem, 2) se, 3) mu. Včera jsem se mu omluvil." },
          { id: "qgw3", text: "'Jak ___ jmenujete?' — что пропущено?", options: ["se", "si", "jsem", "jste"], correctIndex: 0, explanation: "Jak se jmenujete? Se стоит на второй позиции после jak." },
          { id: "qgw4", text: "Какое предложение НЕПРАВИЛЬНОЕ?", options: ["Se učím česky.", "Učím se česky.", "Česky se učím.", "Každý den se učím česky."], correctIndex: 0, explanation: "Se не может стоять на первом месте. Правильно: Učím se česky." },
          { id: "qgw5", text: "'Koupil jsem si nový telefon' — jsem si стоит:", options: ["на второй позиции", "на первой позиции", "в конце", "перед подлежащим"], correctIndex: 0, explanation: "Энклитики jsem si стоят на второй позиции после koupil." },
          { id: "qgw6", text: "Какой порядок энклитик правильный?", options: ["jsem se mu", "se jsem mu", "mu se jsem", "jsem mu se"], correctIndex: 0, explanation: "Порядок: 1) jsem, 2) se/si, 3) mi/ti/mu. Jsem se mu omluvil." },
          { id: "qgw7", text: "'Proč jste se rozhodli?' — энклитики стоят:", options: ["после вопросительного слова", "перед вопросительным словом", "в конце", "на первом месте"], correctIndex: 0, explanation: "В вопросах: вопросительное слово → энклитики. Proč jste se..." },
          { id: "qgw8", text: "Какое предложение правильное?", options: ["Ráno se sprchuju.", "Se ráno sprchuju.", "Ráno sprchuju se.", "Sprchuju ráno se."], correctIndex: 0, explanation: "Se на второй позиции: Ráno se sprchuju." },
          { id: "qgw9", text: "'Kde jste byl včera?' — jste стоит:", options: ["сразу после kde", "в конце", "перед kde", "после byl"], correctIndex: 0, explanation: "Kde jste byl? Энклитика jste сразу после вопросительного слова." },
          { id: "qgw10", text: "Какое предложение НЕПРАВИЛЬНОЕ?", options: ["Jsem se učil česky.", "Včera jsem se učil česky.", "Česky jsem se učil.", "Učil jsem se česky."], correctIndex: 0, explanation: "Jsem не может быть первым словом (кроме ответа 'Jsem student'). Правильно: Učil jsem se česky." }
        ]
      },
      {
        id: "quiz_grammar_future",
        title: "Тест: Будущее время",
        topic: "grammar",
        questions: [
          { id: "qgf1", text: "Как сказать 'Я напишу письмо'?", options: ["Napíšu dopis.", "Budu napsat dopis.", "Budu psát dopis.", "Napsal jsem dopis."], correctIndex: 0, explanation: "Napsat — совершенный глагол. Будущее = форма настоящего: napíšu." },
          { id: "qgf2", text: "'Budu číst knihu' — это:", options: ["будущее несовершенного глагола", "будущее совершенного глагола", "прошедшее время", "условное наклонение"], correctIndex: 0, explanation: "Číst — несовершенный. Будущее = budu + инфинитив." },
          { id: "qgf3", text: "Какое предложение НЕПРАВИЛЬНОЕ?", options: ["Budu koupit auto.", "Koupím auto.", "Budu kupovat auto.", "Koupil jsem auto."], correctIndex: 0, explanation: "Koupit — совершенный. Нельзя: budu koupit. Правильно: koupím." },
          { id: "qgf4", text: "'Přijdu zítra' означает:", options: ["Я приду завтра.", "Я пришёл вчера.", "Я прихожу каждый день.", "Я бы пришёл."], correctIndex: 0, explanation: "Přijít — совершенный. Přijdu = будущее время = я приду." },
          { id: "qgf5", text: "Как сказать 'Мы будем работать целый день'?", options: ["Budeme pracovat celý den.", "Pracujeme celý den.", "Budeme pracujeme celý den.", "Pracovali jsme celý den."], correctIndex: 0, explanation: "Pracovat — несовершенный. Будущее = budeme + pracovat." },
          { id: "qgf6", text: "'Zaplatím' означает:", options: ["Я заплачу (будущее).", "Я плачу (настоящее).", "Я заплатил (прошедшее).", "Я бы заплатил."], correctIndex: 0, explanation: "Zaplatit — совершенный. Zaplatím = будущее = я заплачу." },
          { id: "qgf7", text: "Как сказать 'Ты будешь читать'?", options: ["Budeš číst.", "Přečteš.", "Budeš přečíst.", "Čteš."], correctIndex: 0, explanation: "Číst — несовершенный. Будущее = budeš + číst." },
          { id: "qgf8", text: "'Udělám to hned' — udělám это:", options: ["будущее совершенного глагола", "настоящее время", "прошедшее время", "условное наклонение"], correctIndex: 0, explanation: "Udělat — совершенный. Udělám = я сделаю (будущее)." },
          { id: "qgf9", text: "Какое предложение НЕПРАВИЛЬНОЕ?", options: ["Budu přijít zítra.", "Přijdu zítra.", "Budu chodit do školy.", "Chodím do školy."], correctIndex: 0, explanation: "Přijít — совершенный. Нельзя: budu přijít. Правильно: přijdu." },
          { id: "qgf10", text: "'Naučím se to' означает:", options: ["Я это выучу.", "Я это учу.", "Я это учил.", "Я бы это выучил."], correctIndex: 0, explanation: "Naučit se — совершенный. Naučím se = будущее = я выучу." }
        ]
      }
    ]
  };

  // Export for browser
  if (typeof window !== 'undefined') {
    window.QUIZZES_DATA = QUIZZES_DATA;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = QUIZZES_DATA;
  }
})();
