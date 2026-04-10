// data/exercises-data.js — Упражнения на подстановку падежных форм
// Feature: czech-a2-exam-prep

(function () {
  var EXERCISES_DATA = {
    exercises: [
      {
        id: "ex_intro_1",
        title: "Подстановка: Представление и знакомство",
        topic: "introduction",
        items: [
          {
            id: "ei1",
            sentence: "Dobrý den, {___} se Pavel Novák.",
            answer: "jmenuji",
            acceptableAnswers: ["jmenuji"],
            explanation: "Jmenovat se, 1-е лицо ед.ч.: jmenuji se."
          },
          {
            id: "ei2",
            sentence: "Jsem {___} Ruska.",
            answer: "z",
            acceptableAnswers: ["z"],
            explanation: "Предлог z + genitiv для обозначения происхождения: z Ruska."
          },
          {
            id: "ei3",
            sentence: "Bydlím v {___}.",
            answer: "Praze",
            acceptableAnswers: ["Praze", "praze"],
            explanation: "V + lokál. Praha → v Praze (vzor žena, lokál)."
          },
          {
            id: "ei4",
            sentence: "Kolik je {___} let?",
            answer: "vám",
            acceptableAnswers: ["vám", "ti"],
            explanation: "Kolik je vám/ti let? Dativ местоимения vy → vám, ty → ti."
          },
          {
            id: "ei5",
            sentence: "My {___} studenti.",
            answer: "jsme",
            acceptableAnswers: ["jsme"],
            explanation: "Být, 1-е лицо мн.ч.: jsme."
          },
          {
            id: "ei6",
            sentence: "{___} jste?",
            answer: "Odkud",
            acceptableAnswers: ["Odkud", "odkud"],
            explanation: "Odkud jste? — Откуда вы? Вопросительное наречие odkud."
          },
          {
            id: "ei7",
            sentence: "Moje {___} je učitelka.",
            answer: "maminka",
            acceptableAnswers: ["maminka", "matka", "máma"],
            explanation: "Nominativ ж.р.: maminka/matka/máma (мама)."
          },
          {
            id: "ei8",
            sentence: "Je mi třicet {___}.",
            answer: "let",
            acceptableAnswers: ["let"],
            explanation: "Genitiv мн.ч. от rok: let (при числах от 5). Je mi třicet let."
          },
          {
            id: "ei9",
            sentence: "Oni {___} z Německa.",
            answer: "jsou",
            acceptableAnswers: ["jsou"],
            explanation: "Být, 3-е лицо мн.ч.: jsou."
          },
          {
            id: "ei10",
            sentence: "Pracuji {___} programátor.",
            answer: "jako",
            acceptableAnswers: ["jako"],
            explanation: "Pracovat jako + nominativ профессии: pracuji jako programátor."
          }
        ]
      },
      {
        id: "ex_family_1",
        title: "Подстановка: Семья и отношения",
        topic: "family",
        items: [
          {
            id: "ef1",
            sentence: "To je {___} bratr.",
            answer: "můj",
            acceptableAnswers: ["můj"],
            explanation: "Bratr — м.р. Притяжательное местоимение: můj (м.р. ед.ч. nominativ)."
          },
          {
            id: "ef2",
            sentence: "Mám dva {___}.",
            answer: "syny",
            acceptableAnswers: ["syny"],
            explanation: "Mám + akuzativ мн.ч. Syn — vzor pán: akuzativ мн.ч. = syny."
          },
          {
            id: "ef3",
            sentence: "Moje dcera je {___}.",
            answer: "hezká",
            acceptableAnswers: ["hezká", "krásná", "milá"],
            explanation: "Dcera — ж.р. Прилагательное в ж.р. ед.ч. nominativ: hezká."
          },
          {
            id: "ef4",
            sentence: "Bydlíme s {___} rodiči.",
            answer: "mými",
            acceptableAnswers: ["mými"],
            explanation: "S + instrumentál мн.ч. Притяжательное местоимение: s mými."
          },
          {
            id: "ef5",
            sentence: "Mám {___} děti.",
            answer: "dvě",
            acceptableAnswers: ["dvě"],
            explanation: "Děti — ж.р. мн.ч. Числительное для ж.р./ср.р.: dvě."
          },
          {
            id: "ef6",
            sentence: "{___} otec pracuje v bance.",
            answer: "Můj",
            acceptableAnswers: ["Můj", "můj"],
            explanation: "Otec — м.р. Притяжательное местоимение: můj (м.р. nominativ)."
          },
          {
            id: "ef7",
            sentence: "Moje sestra je {___}.",
            answer: "vdaná",
            acceptableAnswers: ["vdaná"],
            explanation: "Vdaná — замужняя (для женщин). Ж.р. ед.ч. nominativ."
          },
          {
            id: "ef8",
            sentence: "Máme velkou {___}.",
            answer: "rodinu",
            acceptableAnswers: ["rodinu"],
            explanation: "Mít + akuzativ. Rodina → rodinu (vzor žena, akuzativ)."
          },
          {
            id: "ef9",
            sentence: "To je {___} manželka.",
            answer: "jeho",
            acceptableAnswers: ["jeho"],
            explanation: "Jeho — его (притяжательное местоимение 3-го лица м.р., не склоняется)."
          },
          {
            id: "ef10",
            sentence: "Dědeček je už {___}.",
            answer: "starý",
            acceptableAnswers: ["starý"],
            explanation: "Dědeček — м.р. Прилагательное в м.р. ед.ч. nominativ: starý."
          }
        ]
      },
      {
        id: "ex_shopping_1",
        title: "Подстановка: Покупки и магазины",
        topic: "shopping",
        items: [
          {
            id: "es1",
            sentence: "Kolik {___} stojí?",
            answer: "to",
            acceptableAnswers: ["to"],
            explanation: "Kolik to stojí? — Сколько это стоит? To — указательное местоимение."
          },
          {
            id: "es2",
            sentence: "Chtěl bych kousek {___}.",
            answer: "chleba",
            acceptableAnswers: ["chleba"],
            explanation: "Kousek + genitiv. Chléb → chleba (vzor hrad, genitiv)."
          },
          {
            id: "es3",
            sentence: "Můžu platit {___}?",
            answer: "kartou",
            acceptableAnswers: ["kartou"],
            explanation: "Platit + instrumentál. Karta → kartou (vzor žena, instrumentál)."
          },
          {
            id: "es4",
            sentence: "Potřebuji {___} boty.",
            answer: "nové",
            acceptableAnswers: ["nové"],
            explanation: "Boty — ж.р. мн.ч. akuzativ. Прилагательное: nové."
          },
          {
            id: "es5",
            sentence: "Kde je nejbližší {___}?",
            answer: "lékárna",
            acceptableAnswers: ["lékárna", "obchod", "supermarket"],
            explanation: "Kde je + nominativ. Lékárna — nominativ ед.ч."
          },
          {
            id: "es6",
            sentence: "Dáte mi {___} mléka?",
            answer: "litr",
            acceptableAnswers: ["litr"],
            explanation: "Dáte mi + akuzativ. Litr — неодуш. м.р., akuzativ = litr."
          },
          {
            id: "es7",
            sentence: "Tato sukně je ve {___}.",
            answer: "slevě",
            acceptableAnswers: ["slevě"],
            explanation: "Ve + lokál. Sleva → ve slevě (vzor žena, lokál)."
          },
          {
            id: "es8",
            sentence: "Můžu dostat {___}?",
            answer: "účtenku",
            acceptableAnswers: ["účtenku"],
            explanation: "Dostat + akuzativ. Účtenka → účtenku (vzor žena, akuzativ)."
          },
          {
            id: "es9",
            sentence: "Zaplaťte u {___}.",
            answer: "pokladny",
            acceptableAnswers: ["pokladny"],
            explanation: "U + genitiv. Pokladna → pokladny (vzor žena, genitiv)."
          },
          {
            id: "es10",
            sentence: "Máte {___} velikost?",
            answer: "jinou",
            acceptableAnswers: ["jinou", "větší", "menší"],
            explanation: "Mít + akuzativ. Jiný в ж.р. akuzativ: jinou."
          }
        ]
      },
      {
        id: "ex_health_1",
        title: "Подстановка: Здоровье и врач",
        topic: "health",
        items: [
          {
            id: "eh1",
            sentence: "Bolí {___} hlava.",
            answer: "mě",
            acceptableAnswers: ["mě"],
            explanation: "Bolí mě + nominativ части тела. Mě — akuzativ местоимения já."
          },
          {
            id: "eh2",
            sentence: "Musím jít k {___}.",
            answer: "doktorovi",
            acceptableAnswers: ["doktorovi", "lékaři"],
            explanation: "K + dativ. Doktor → doktorovi (vzor pán, dativ). Lékař → lékaři."
          },
          {
            id: "eh3",
            sentence: "Cítím se {___}.",
            answer: "špatně",
            acceptableAnswers: ["špatně"],
            explanation: "Cítit se + наречие. Špatně — наречие (плохо)."
          },
          {
            id: "eh4",
            sentence: "Mám {___}.",
            answer: "teplotu",
            acceptableAnswers: ["teplotu", "horečku"],
            explanation: "Mám + akuzativ. Teplota → teplotu (vzor žena, akuzativ)."
          },
          {
            id: "eh5",
            sentence: "Bolí mě v {___}.",
            answer: "krku",
            acceptableAnswers: ["krku"],
            explanation: "V + lokál. Krk → v krku (vzor hrad, lokál)."
          },
          {
            id: "eh6",
            sentence: "Berte tento lék třikrát {___}.",
            answer: "denně",
            acceptableAnswers: ["denně"],
            explanation: "Denně — наречие (ежедневно). Třikrát denně — три раза в день."
          },
          {
            id: "eh7",
            sentence: "Potřebuji se objednat k {___}.",
            answer: "lékaři",
            acceptableAnswers: ["lékaři", "doktorovi"],
            explanation: "K + dativ. Lékař → lékaři (vzor muž, dativ)."
          },
          {
            id: "eh8",
            sentence: "Mám {___} na lék.",
            answer: "recept",
            acceptableAnswers: ["recept"],
            explanation: "Mám + akuzativ. Recept — неодуш. м.р., akuzativ = recept."
          },
          {
            id: "eh9",
            sentence: "Kde je nejbližší {___}?",
            answer: "nemocnice",
            acceptableAnswers: ["nemocnice", "lékárna"],
            explanation: "Kde je + nominativ. Nemocnice — nominativ ед.ч. (vzor růže)."
          },
          {
            id: "eh10",
            sentence: "Máte zdravotní {___}?",
            answer: "pojištění",
            acceptableAnswers: ["pojištění"],
            explanation: "Mít + akuzativ. Pojištění — ср.р. (vzor stavení), akuzativ = pojištění."
          }
        ]
      },
      {
        id: "ex_transport_1",
        title: "Подстановка: Транспорт и путешествия",
        topic: "transport",
        items: [
          {
            id: "et1",
            sentence: "Jedu {___} Brna.",
            answer: "do",
            acceptableAnswers: ["do"],
            explanation: "Do + genitiv — в направлении города. Jedu do Brna."
          },
          {
            id: "et2",
            sentence: "Pojedu tam {___}.",
            answer: "vlakem",
            acceptableAnswers: ["vlakem", "autobusem"],
            explanation: "Instrumentál для средства передвижения. Vlak → vlakem (vzor hrad)."
          },
          {
            id: "et3",
            sentence: "Jednu {___}, prosím.",
            answer: "jízdenku",
            acceptableAnswers: ["jízdenku"],
            explanation: "Akuzativ. Jízdenka → jízdenku (vzor žena, akuzativ)."
          },
          {
            id: "et4",
            sentence: "Kde je autobusová {___}?",
            answer: "zastávka",
            acceptableAnswers: ["zastávka"],
            explanation: "Kde je + nominativ. Zastávka — nominativ ед.ч."
          },
          {
            id: "et5",
            sentence: "Odbočte {___}.",
            answer: "doprava",
            acceptableAnswers: ["doprava", "doleva"],
            explanation: "Doprava — направо, doleva — налево. Наречие направления."
          },
          {
            id: "et6",
            sentence: "Vlak odjíždí v osm {___}.",
            answer: "hodin",
            acceptableAnswers: ["hodin"],
            explanation: "V + akuzativ для времени. Osm hodin — genitiv мн.ч. от hodina."
          },
          {
            id: "et7",
            sentence: "Tento vlak jede do {___}.",
            answer: "Ostravy",
            acceptableAnswers: ["Ostravy", "Prahy", "Brna"],
            explanation: "Do + genitiv. Ostrava → Ostravy (vzor žena, genitiv)."
          },
          {
            id: "et8",
            sentence: "Chtěl bych zpáteční {___}.",
            answer: "jízdenku",
            acceptableAnswers: ["jízdenku"],
            explanation: "Chtěl bych + akuzativ. Jízdenka → jízdenku (vzor žena, akuzativ)."
          },
          {
            id: "et9",
            sentence: "Musím {___} na metru.",
            answer: "přestoupit",
            acceptableAnswers: ["přestoupit"],
            explanation: "Musím + инфинитив. Přestoupit — сделать пересадку."
          },
          {
            id: "et10",
            sentence: "Jak se dostanu na {___}?",
            answer: "nádraží",
            acceptableAnswers: ["nádraží", "letiště"],
            explanation: "Na + akuzativ. Nádraží — ср.р. (vzor stavení), akuzativ = nádraží."
          }
        ]
      },
      {
        id: "ex_housing_1",
        title: "Подстановка: Жильё и дом",
        topic: "housing",
        items: [
          {
            id: "eho1",
            sentence: "Hledám {___}.",
            answer: "byt",
            acceptableAnswers: ["byt"],
            explanation: "Hledám + akuzativ. Byt — неодуш. м.р., akuzativ = byt."
          },
          {
            id: "eho2",
            sentence: "Bydlím v druhém {___}.",
            answer: "patře",
            acceptableAnswers: ["patře"],
            explanation: "V + lokál. Patro → patře (vzor město, lokál)."
          },
          {
            id: "eho3",
            sentence: "Byt s {___}.",
            answer: "balkónem",
            acceptableAnswers: ["balkónem", "balkonem"],
            explanation: "S + instrumentál. Balkón → balkónem (vzor hrad, instrumentál)."
          },
          {
            id: "eho4",
            sentence: "V kuchyni je {___}.",
            answer: "lednice",
            acceptableAnswers: ["lednice"],
            explanation: "Je + nominativ. Lednice — nominativ ед.ч. (vzor růže)."
          },
          {
            id: "eho5",
            sentence: "Byt má tři {___}.",
            answer: "pokoje",
            acceptableAnswers: ["pokoje"],
            explanation: "Mít + akuzativ мн.ч. Pokoj → pokoje (vzor hrad, akuzativ мн.ч.)."
          },
          {
            id: "eho6",
            sentence: "Potřebuji opravit {___}.",
            answer: "kohoutek",
            acceptableAnswers: ["kohoutek"],
            explanation: "Opravit + akuzativ. Kohoutek — неодуш. м.р., akuzativ = kohoutek."
          },
          {
            id: "eho7",
            sentence: "Na {___} je lampa.",
            answer: "stole",
            acceptableAnswers: ["stole"],
            explanation: "Na + lokál. Stůl → na stole (vzor hrad, lokál)."
          },
          {
            id: "eho8",
            sentence: "Platím {___} každý měsíc.",
            answer: "nájem",
            acceptableAnswers: ["nájem"],
            explanation: "Platit + akuzativ. Nájem — неодуш. м.р., akuzativ = nájem."
          },
          {
            id: "eho9",
            sentence: "Bydlím v {___}.",
            answer: "podnájmu",
            acceptableAnswers: ["podnájmu"],
            explanation: "V + lokál. Podnájem → v podnájmu (vzor hrad, lokál)."
          },
          {
            id: "eho10",
            sentence: "Nájem včetně {___}.",
            answer: "energií",
            acceptableAnswers: ["energií"],
            explanation: "Včetně + genitiv мн.ч. Energie → energií (vzor růže, genitiv мн.ч.)."
          }
        ]
      },
      {
        id: "ex_work_1",
        title: "Подстановка: Работа и профессии",
        topic: "work",
        items: [
          {
            id: "ew1",
            sentence: "Pracuji {___} programátor.",
            answer: "jako",
            acceptableAnswers: ["jako"],
            explanation: "Pracovat jako + nominativ профессии."
          },
          {
            id: "ew2",
            sentence: "Hledám novou {___}.",
            answer: "práci",
            acceptableAnswers: ["práci"],
            explanation: "Hledám + akuzativ. Práce → práci (vzor růže, akuzativ)."
          },
          {
            id: "ew3",
            sentence: "Dobrý den, pane {___}!",
            answer: "Nováku",
            acceptableAnswers: ["Nováku"],
            explanation: "Vokativ. Novák → Nováku (vzor hrad, vokativ)."
          },
          {
            id: "ew4",
            sentence: "Pracuji od osmi do {___}.",
            answer: "pěti",
            acceptableAnswers: ["pěti"],
            explanation: "Do + genitiv. Pět → pěti (genitiv числительного)."
          },
          {
            id: "ew5",
            sentence: "Mám pracovní {___}.",
            answer: "zkušenosti",
            acceptableAnswers: ["zkušenosti"],
            explanation: "Mám + akuzativ. Zkušenosti — ж.р. мн.ч., akuzativ = zkušenosti."
          },
          {
            id: "ew6",
            sentence: "Staráme se o {___}.",
            answer: "klienty",
            acceptableAnswers: ["klienty"],
            explanation: "Starat se o + akuzativ. Klient → klienty (vzor pán, akuzativ мн.ч.)."
          },
          {
            id: "ew7",
            sentence: "Mám nárok na {___}.",
            answer: "dovolenou",
            acceptableAnswers: ["dovolenou"],
            explanation: "Na + akuzativ. Dovolená → dovolenou (vzor žena, akuzativ)."
          },
          {
            id: "ew8",
            sentence: "Posílám vám svůj {___}.",
            answer: "životopis",
            acceptableAnswers: ["životopis"],
            explanation: "Posílat + akuzativ. Životopis — неодуш. м.р., akuzativ = životopis."
          },
          {
            id: "ew9",
            sentence: "Zítra mám pracovní {___}.",
            answer: "pohovor",
            acceptableAnswers: ["pohovor"],
            explanation: "Mám + akuzativ. Pohovor — неодуш. м.р., akuzativ = pohovor."
          },
          {
            id: "ew10",
            sentence: "{___} dostanu v pátek.",
            answer: "Výplatu",
            acceptableAnswers: ["Výplatu", "výplatu"],
            explanation: "Akuzativ. Výplata → výplatu (vzor žena, akuzativ)."
          }
        ]
      },
      {
        id: "ex_leisure_1",
        title: "Подстановка: Свободное время и хобби",
        topic: "leisure",
        items: [
          {
            id: "el1",
            sentence: "Rád {___} knihy.",
            answer: "čtu",
            acceptableAnswers: ["čtu"],
            explanation: "Číst — неправильный глагол, 1-е лицо ед.ч.: čtu."
          },
          {
            id: "el2",
            sentence: "Půjdeme do {___}.",
            answer: "kina",
            acceptableAnswers: ["kina"],
            explanation: "Do + genitiv. Kino → kina (vzor město, genitiv)."
          },
          {
            id: "el3",
            sentence: "V sobotu {___} na výlet.",
            answer: "pojedeme",
            acceptableAnswers: ["pojedeme"],
            explanation: "Будущее время совершенного вида: jet → pojedeme (1-е лицо мн.ч.)."
          },
          {
            id: "el4",
            sentence: "Zajímám se {___} hudbu.",
            answer: "o",
            acceptableAnswers: ["o"],
            explanation: "Zajímat se o + akuzativ — интересоваться чем-л."
          },
          {
            id: "el5",
            sentence: "O víkendu obvykle {___}.",
            answer: "odpočívám",
            acceptableAnswers: ["odpočívám"],
            explanation: "Odpočívat, 1-е лицо ед.ч.: odpočívám."
          },
          {
            id: "el6",
            sentence: "Budu {___} celý víkend.",
            answer: "odpočívat",
            acceptableAnswers: ["odpočívat"],
            explanation: "Budu + инфинитив — будущее время несовершенного вида."
          },
          {
            id: "el7",
            sentence: "Nechceš jít dnes {___} na pivo?",
            answer: "večer",
            acceptableAnswers: ["večer"],
            explanation: "Dnes večer — сегодня вечером. Наречие времени."
          },
          {
            id: "el8",
            sentence: "Hraji {___} každý týden.",
            answer: "fotbal",
            acceptableAnswers: ["fotbal", "tenis", "hokej"],
            explanation: "Hrát + akuzativ. Fotbal — неодуш. м.р., akuzativ = fotbal."
          },
          {
            id: "el9",
            sentence: "Jdeme na {___}.",
            answer: "procházku",
            acceptableAnswers: ["procházku"],
            explanation: "Na + akuzativ. Procházka → procházku (vzor žena, akuzativ)."
          },
          {
            id: "el10",
            sentence: "Jdeme dnes do {___}.",
            answer: "divadla",
            acceptableAnswers: ["divadla"],
            explanation: "Do + genitiv. Divadlo → divadla (vzor město, genitiv)."
          }
        ]
      },
      {
        id: "ex_appearance_1",
        title: "Подстановка: Внешность и характер",
        topic: "appearance",
        items: [
          {
            id: "eap1",
            sentence: "On je velmi {___}.",
            answer: "vysoký",
            acceptableAnswers: ["vysoký"],
            explanation: "On — м.р. Прилагательное vysoký в м.р. ед.ч. nominativ: vysoký."
          },
          {
            id: "eap2",
            sentence: "Moje kamarádka je {___}.",
            answer: "štíhlá",
            acceptableAnswers: ["štíhlá", "hubená"],
            explanation: "Kamarádka — ж.р. Прилагательное štíhlý в ж.р. ед.ч.: štíhlá."
          },
          {
            id: "eap3",
            sentence: "Má {___} vlasy.",
            answer: "dlouhé",
            acceptableAnswers: ["dlouhé", "krátké", "tmavé"],
            explanation: "Vlasy — м.р. мн.ч. Akuzativ мн.ч. прилагательного: dlouhé."
          },
          {
            id: "eap4",
            sentence: "Má {___} oči.",
            answer: "modré",
            acceptableAnswers: ["modré", "hnědé", "zelené"],
            explanation: "Oči — ж.р. мн.ч. Akuzativ мн.ч. прилагательного: modré."
          },
          {
            id: "eap5",
            sentence: "Dědeček je {___}.",
            answer: "plešatý",
            acceptableAnswers: ["plešatý", "šedivý"],
            explanation: "Dědeček — м.р. Прилагательное в м.р. ед.ч. nominativ: plešatý."
          },
          {
            id: "eap6",
            sentence: "Je to velmi {___} člověk.",
            answer: "spolehlivý",
            acceptableAnswers: ["spolehlivý", "hodný"],
            explanation: "Člověk — м.р. Прилагательное в м.р. ед.ч. nominativ: spolehlivý."
          },
          {
            id: "eap7",
            sentence: "Ona vypadá {___}.",
            answer: "mladě",
            acceptableAnswers: ["mladě"],
            explanation: "Vypadat + наречие. Mladě — наречие (молодо)."
          },
          {
            id: "eap8",
            sentence: "Můj bratr je {___}.",
            answer: "silný",
            acceptableAnswers: ["silný", "statný"],
            explanation: "Bratr — м.р. Прилагательное в м.р. ед.ч. nominativ: silný."
          },
          {
            id: "eap9",
            sentence: "Ta dívka je velmi {___}.",
            answer: "chytrá",
            acceptableAnswers: ["chytrá", "milá", "hezká"],
            explanation: "Dívka — ж.р. Прилагательное в ж.р. ед.ч. nominativ: chytrá."
          },
          {
            id: "eap10",
            sentence: "Nosí {___}.",
            answer: "brýle",
            acceptableAnswers: ["brýle", "vousy"],
            explanation: "Nosit + akuzativ. Brýle — ж.р. мн.ч., akuzativ = brýle."
          }
        ]
      },
      {
        id: "ex_clothing_1",
        title: "Подстановка: Одежда и электроника",
        topic: "clothing",
        items: [
          {
            id: "ecl1",
            sentence: "Potřebuji košili velikosti {___}.",
            answer: "L",
            acceptableAnswers: ["L", "M", "S", "XL"],
            explanation: "Velikost L/M/S — размер одежды. Velikosti + genitiv."
          },
          {
            id: "ecl2",
            sentence: "Obléknu si {___} bundu.",
            answer: "teplou",
            acceptableAnswers: ["teplou"],
            explanation: "Obléknout si + akuzativ. Bunda — ж.р., akuzativ: teplou bundu."
          },
          {
            id: "ecl3",
            sentence: "Toto tričko je mi {___}.",
            answer: "malé",
            acceptableAnswers: ["malé", "velké"],
            explanation: "Tričko — ср.р. Прилагательное в ср.р. ед.ч.: malé."
          },
          {
            id: "ecl4",
            sentence: "Kde si můžu {___} tyhle kalhoty?",
            answer: "vyzkoušet",
            acceptableAnswers: ["vyzkoušet"],
            explanation: "Vyzkoušet (si) — примерить. Kde si můžu vyzkoušet...?"
          },
          {
            id: "ecl5",
            sentence: "Tyto boty jsou moc {___}.",
            answer: "drahé",
            acceptableAnswers: ["drahé"],
            explanation: "Boty — ж.р. мн.ч. Прилагательное drahý в мн.ч.: drahé."
          },
          {
            id: "ecl6",
            sentence: "Sundej si {___}.",
            answer: "bundu",
            acceptableAnswers: ["bundu", "kabát"],
            explanation: "Sundat si + akuzativ. Bunda → bundu (vzor žena, akuzativ)."
          },
          {
            id: "ecl7",
            sentence: "Potřebuji nový {___}.",
            answer: "mobil",
            acceptableAnswers: ["mobil", "telefon"],
            explanation: "Potřebuji + akuzativ. Mobil — неодуш. м.р., akuzativ = mobil."
          },
          {
            id: "ecl8",
            sentence: "Zapomněl jsem doma {___}.",
            answer: "nabíječku",
            acceptableAnswers: ["nabíječku"],
            explanation: "Zapomenout + akuzativ. Nabíječka → nabíječku (vzor žena, akuzativ)."
          },
          {
            id: "ecl9",
            sentence: "Mám nová bezdrátová {___}.",
            answer: "sluchátka",
            acceptableAnswers: ["sluchátka"],
            explanation: "Sluchátka — ср.р. мн.ч. Akuzativ = sluchátka."
          },
          {
            id: "ecl10",
            sentence: "Vezmi si {___}, venku je zima.",
            answer: "rukavice",
            acceptableAnswers: ["rukavice", "čepici", "šálu"],
            explanation: "Vzít si + akuzativ. Rukavice — ж.р. мн.ч., akuzativ = rukavice."
          }
        ]
      },
      {
        id: "ex_kitchen_1",
        title: "Подстановка: Кухня и приготовление пищи",
        topic: "kitchen",
        items: [
          {
            id: "ek1",
            sentence: "Vařím {___}.",
            answer: "polévku",
            acceptableAnswers: ["polévku"],
            explanation: "Vařit + akuzativ. Polévka → polévku (vzor žena, akuzativ)."
          },
          {
            id: "ek2",
            sentence: "Podej mi {___}, prosím.",
            answer: "nůž",
            acceptableAnswers: ["nůž", "lžíci", "vidličku"],
            explanation: "Podat + akuzativ. Nůž — неодуш. м.р., akuzativ = nůž."
          },
          {
            id: "ek3",
            sentence: "Umyj si {___}.",
            answer: "ruce",
            acceptableAnswers: ["ruce"],
            explanation: "Umýt si + akuzativ. Ruka → ruce (akuzativ мн.ч.)."
          },
          {
            id: "ek4",
            sentence: "Dej to do {___}.",
            answer: "lednice",
            acceptableAnswers: ["lednice"],
            explanation: "Do + genitiv. Lednice → lednice (vzor růže, genitiv)."
          },
          {
            id: "ek5",
            sentence: "Musím umýt {___}.",
            answer: "nádobí",
            acceptableAnswers: ["nádobí"],
            explanation: "Umýt + akuzativ. Nádobí — ср.р. (vzor stavení), akuzativ = nádobí."
          },
          {
            id: "ek6",
            sentence: "Oloupej {___}.",
            answer: "brambory",
            acceptableAnswers: ["brambory"],
            explanation: "Oloupat + akuzativ мн.ч. Brambor → brambory (akuzativ мн.ч.)."
          },
          {
            id: "ek7",
            sentence: "Kráj to na {___}.",
            answer: "prkénku",
            acceptableAnswers: ["prkénku"],
            explanation: "Na + lokál. Prkénko → na prkénku (vzor město, lokál)."
          },
          {
            id: "ek8",
            sentence: "Voda v konvici se {___}.",
            answer: "vaří",
            acceptableAnswers: ["vaří"],
            explanation: "Vařit se — кипеть. 3-е лицо ед.ч.: vaří se."
          },
          {
            id: "ek9",
            sentence: "Utři stůl {___}.",
            answer: "utěrkou",
            acceptableAnswers: ["utěrkou"],
            explanation: "Utřít + instrumentál. Utěrka → utěrkou (vzor žena, instrumentál)."
          },
          {
            id: "ek10",
            sentence: "Nastrouháme sýr na {___}.",
            answer: "struhadle",
            acceptableAnswers: ["struhadle"],
            explanation: "Na + lokál. Struhadlo → na struhadle (vzor město, lokál)."
          }
        ]
      },
      {
        id: "ex_government_1",
        title: "Подстановка: Государственные услуги и документы",
        topic: "government",
        items: [
          {
            id: "eg1",
            sentence: "Potřebuji prodloužit {___}.",
            answer: "vízum",
            acceptableAnswers: ["vízum"],
            explanation: "Prodloužit + akuzativ. Vízum — ср.р., akuzativ = vízum."
          },
          {
            id: "eg2",
            sentence: "Vyplňte tento {___}.",
            answer: "formulář",
            acceptableAnswers: ["formulář"],
            explanation: "Vyplnit + akuzativ. Formulář — неодуш. м.р., akuzativ = formulář."
          },
          {
            id: "eg3",
            sentence: "Musím jít na cizineckou {___}.",
            answer: "policii",
            acceptableAnswers: ["policii"],
            explanation: "Na + akuzativ. Policie → policii (vzor růže, akuzativ)."
          },
          {
            id: "eg4",
            sentence: "Potřebuji {___} z rejstříku trestů.",
            answer: "výpis",
            acceptableAnswers: ["výpis"],
            explanation: "Potřebuji + akuzativ. Výpis — неодуш. м.р., akuzativ = výpis."
          },
          {
            id: "eg5",
            sentence: "Zaplaťte správní {___}.",
            answer: "poplatek",
            acceptableAnswers: ["poplatek"],
            explanation: "Zaplatit + akuzativ. Poplatek — неодуш. м.р., akuzativ = poplatek."
          },
          {
            id: "eg6",
            sentence: "Přihlásit se k trvalému {___}.",
            answer: "pobytu",
            acceptableAnswers: ["pobytu"],
            explanation: "K + dativ. Pobyt → pobytu (vzor hrad, dativ)."
          },
          {
            id: "eg7",
            sentence: "Ukažte mi svůj občanský {___}.",
            answer: "průkaz",
            acceptableAnswers: ["průkaz"],
            explanation: "Ukázat + akuzativ. Průkaz — неодуш. м.р., akuzativ = průkaz."
          },
          {
            id: "eg8",
            sentence: "Potřebuji ověřenou {___}.",
            answer: "kopii",
            acceptableAnswers: ["kopii"],
            explanation: "Potřebuji + akuzativ. Kopie → kopii (vzor růže, akuzativ)."
          },
          {
            id: "eg9",
            sentence: "Sňatek se uzavírá na {___}.",
            answer: "matrice",
            acceptableAnswers: ["matrice"],
            explanation: "Na + lokál. Matrika → na matrice (vzor žena, lokál)."
          },
          {
            id: "eg10",
            sentence: "Kde mohu dostat povolení k {___}?",
            answer: "pobytu",
            acceptableAnswers: ["pobytu"],
            explanation: "K + dativ. Pobyt → pobytu (vzor hrad, dativ)."
          }
        ]
      },
      {
        id: "ex_repairs_1",
        title: "Подстановка: Ремонт и мастера",
        topic: "repairs",
        items: [
          {
            id: "er1",
            sentence: "Potřebuji {___}.",
            answer: "instalatéra",
            acceptableAnswers: ["instalatéra"],
            explanation: "Potřebuji + akuzativ. Instalatér — одуш. м.р., akuzativ = instalatéra."
          },
          {
            id: "er2",
            sentence: "Rozbil se mi {___}.",
            answer: "kohoutek",
            acceptableAnswers: ["kohoutek"],
            explanation: "Rozbít se — сломаться. Kohoutek — nominativ (подлежащее)."
          },
          {
            id: "er3",
            sentence: "Potřebuji opravit {___}.",
            answer: "pračku",
            acceptableAnswers: ["pračku"],
            explanation: "Opravit + akuzativ. Pračka → pračku (vzor žena, akuzativ)."
          },
          {
            id: "er4",
            sentence: "Teče mi {___}.",
            answer: "trubka",
            acceptableAnswers: ["trubka"],
            explanation: "Téct — течь. Trubka — nominativ (подлежащее)."
          },
          {
            id: "er5",
            sentence: "Nefunguje {___}.",
            answer: "topení",
            acceptableAnswers: ["topení"],
            explanation: "Nefungovat — не работать. Topení — nominativ (подлежащее)."
          },
          {
            id: "er6",
            sentence: "Zavolejte {___}.",
            answer: "řemeslníka",
            acceptableAnswers: ["řemeslníka", "elektrikáře"],
            explanation: "Zavolat + akuzativ. Řemeslník — одуш. м.р., akuzativ = řemeslníka."
          },
          {
            id: "er7",
            sentence: "Musím vyměnit {___}.",
            answer: "žárovku",
            acceptableAnswers: ["žárovku"],
            explanation: "Vyměnit + akuzativ. Žárovka → žárovku (vzor žena, akuzativ)."
          },
          {
            id: "er8",
            sentence: "Odpad je {___}.",
            answer: "ucpaný",
            acceptableAnswers: ["ucpaný"],
            explanation: "Odpad — м.р. Прилагательное в м.р. ед.ч. nominativ: ucpaný."
          },
          {
            id: "er9",
            sentence: "Potřebuji nový {___} do dveří.",
            answer: "zámek",
            acceptableAnswers: ["zámek"],
            explanation: "Potřebuji + akuzativ. Zámek — неодуш. м.р., akuzativ = zámek."
          },
          {
            id: "er10",
            sentence: "Okno je {___}.",
            answer: "rozbité",
            acceptableAnswers: ["rozbité"],
            explanation: "Okno — ср.р. Прилагательное в ср.р. ед.ч. nominativ: rozbité."
          }
        ]
      },
      {
        id: "ex_driving_1",
        title: "Подстановка: Вождение и дорожное движение",
        topic: "driving",
        items: [
          {
            id: "edr1",
            sentence: "Musím natankovat {___}.",
            answer: "benzín",
            acceptableAnswers: ["benzín", "naftu"],
            explanation: "Natankovat + akuzativ. Benzín — неодуш. м.р., akuzativ = benzín."
          },
          {
            id: "edr2",
            sentence: "Zapněte si bezpečnostní {___}.",
            answer: "pás",
            acceptableAnswers: ["pás"],
            explanation: "Zapnout si + akuzativ. Pás — неодуш. м.р., akuzativ = pás."
          },
          {
            id: "edr3",
            sentence: "Tady je zákaz {___}.",
            answer: "parkování",
            acceptableAnswers: ["parkování"],
            explanation: "Zákaz + genitiv. Parkování — ср.р. (vzor stavení), genitiv = parkování."
          },
          {
            id: "edr4",
            sentence: "Ukažte mi řidičský {___}.",
            answer: "průkaz",
            acceptableAnswers: ["průkaz"],
            explanation: "Ukázat + akuzativ. Průkaz — неодуш. м.р., akuzativ = průkaz."
          },
          {
            id: "edr5",
            sentence: "Na {___} odbočte doleva.",
            answer: "křižovatce",
            acceptableAnswers: ["křižovatce"],
            explanation: "Na + lokál. Křižovatka → na křižovatce (vzor žena, lokál)."
          },
          {
            id: "edr6",
            sentence: "Mám píchlou {___}.",
            answer: "pneumatiku",
            acceptableAnswers: ["pneumatiku"],
            explanation: "Mám + akuzativ. Pneumatika → pneumatiku (vzor žena, akuzativ)."
          },
          {
            id: "edr7",
            sentence: "Omezení {___} je padesát km/h.",
            answer: "rychlosti",
            acceptableAnswers: ["rychlosti"],
            explanation: "Omezení + genitiv. Rychlost → rychlosti (vzor kost, genitiv)."
          },
          {
            id: "edr8",
            sentence: "Přední sklo je {___}.",
            answer: "prasklé",
            acceptableAnswers: ["prasklé"],
            explanation: "Sklo — ср.р. Прилагательное в ср.р. ед.ч. nominativ: prasklé."
          },
          {
            id: "edr9",
            sentence: "Kde je nejbližší čerpací {___}?",
            answer: "stanice",
            acceptableAnswers: ["stanice"],
            explanation: "Kde je + nominativ. Stanice — nominativ ед.ч. (vzor růže)."
          },
          {
            id: "edr10",
            sentence: "Na {___} potřebujete dálniční známku.",
            answer: "dálnici",
            acceptableAnswers: ["dálnici"],
            explanation: "Na + lokál. Dálnice → na dálnici (vzor růže, lokál)."
          }
        ]
      },
      {
        id: "ex_weather_1",
        title: "Подстановка: Погода и времена года",
        topic: "weather",
        items: [
          {
            id: "ewe1",
            sentence: "Dnes je {___}.",
            answer: "slunečno",
            acceptableAnswers: ["slunečno", "oblačno", "zataženo"],
            explanation: "Безличная форма для описания погоды: slunečno (солнечно)."
          },
          {
            id: "ewe2",
            sentence: "V {___} je hodně sněhu.",
            answer: "zimě",
            acceptableAnswers: ["zimě"],
            explanation: "V + lokál. Zima → v zimě (vzor žena, lokál)."
          },
          {
            id: "ewe3",
            sentence: "Venku {___}.",
            answer: "prší",
            acceptableAnswers: ["prší", "sněží"],
            explanation: "Pršet — идти (о дожде). Безличный глагол: prší."
          },
          {
            id: "ewe4",
            sentence: "Venku je mínus pět {___}.",
            answer: "stupňů",
            acceptableAnswers: ["stupňů"],
            explanation: "Genitiv мн.ч. Stupeň → stupňů (при числах от 5)."
          },
          {
            id: "ewe5",
            sentence: "Na jaře {___} květiny.",
            answer: "kvetou",
            acceptableAnswers: ["kvetou"],
            explanation: "Květiny (они) — 3-е лицо мн.ч. Kvést: kvetou."
          },
          {
            id: "ewe6",
            sentence: "Fouká silný {___}.",
            answer: "vítr",
            acceptableAnswers: ["vítr"],
            explanation: "Vítr — nominativ (подлежащее). Fouká silný vítr — дует сильный ветер."
          },
          {
            id: "ewe7",
            sentence: "Včera byla {___}.",
            answer: "bouřka",
            acceptableAnswers: ["bouřka"],
            explanation: "Bouřka — ж.р. nominativ. Byla bouřka — была гроза."
          },
          {
            id: "ewe8",
            sentence: "V létě je {___}.",
            answer: "horko",
            acceptableAnswers: ["horko", "teplo"],
            explanation: "Безличная форма: horko (жарко), teplo (тепло)."
          },
          {
            id: "ewe9",
            sentence: "Na {___} padá listí.",
            answer: "podzim",
            acceptableAnswers: ["podzim"],
            explanation: "Na podzim — осенью. Na + akuzativ для обозначения времени года."
          },
          {
            id: "ewe10",
            sentence: "Jaká je {___} počasí?",
            answer: "předpověď",
            acceptableAnswers: ["předpověď"],
            explanation: "Předpověď počasí — прогноз погоды. Předpověď — nominativ ж.р."
          }
        ]
      },
      {
        id: "ex_food_1",
        title: "Подстановка: Еда и ресторан",
        topic: "food",
        items: [
          {
            id: "efo1",
            sentence: "Chtěl bych si {___}.",
            answer: "objednat",
            acceptableAnswers: ["objednat"],
            explanation: "Chtěl bych + инфинитив. Objednat (si) — заказать."
          },
          {
            id: "efo2",
            sentence: "Dám si česnekovou {___}.",
            answer: "polévku",
            acceptableAnswers: ["polévku"],
            explanation: "Dát si + akuzativ. Polévka → polévku (vzor žena, akuzativ)."
          },
          {
            id: "efo3",
            sentence: "Přineste mi {___}, prosím.",
            answer: "účet",
            acceptableAnswers: ["účet", "jídelní lístek"],
            explanation: "Přinést + akuzativ. Účet — неодуш. м.р., akuzativ = účet."
          },
          {
            id: "efo4",
            sentence: "Máte vegetariánské {___}?",
            answer: "jídlo",
            acceptableAnswers: ["jídlo", "menu"],
            explanation: "Mít + akuzativ. Jídlo — ср.р., akuzativ = jídlo."
          },
          {
            id: "efo5",
            sentence: "Nejím {___}.",
            answer: "maso",
            acceptableAnswers: ["maso"],
            explanation: "Jíst + akuzativ. Maso — ср.р., akuzativ = maso."
          },
          {
            id: "efo6",
            sentence: "Dám si sklenici {___}.",
            answer: "vína",
            acceptableAnswers: ["vína", "vody", "piva"],
            explanation: "Sklenice + genitiv. Víno → vína (vzor město, genitiv)."
          },
          {
            id: "efo7",
            sentence: "Jako {___} si dám rýži.",
            answer: "přílohu",
            acceptableAnswers: ["přílohu"],
            explanation: "Jako + akuzativ. Příloha → přílohu (vzor žena, akuzativ)."
          },
          {
            id: "efo8",
            sentence: "Je to moc {___}.",
            answer: "pálivé",
            acceptableAnswers: ["pálivé", "slané", "sladké"],
            explanation: "To — ср.р. Прилагательное в ср.р. ед.ч.: pálivé."
          },
          {
            id: "efo9",
            sentence: "Nechám {___} na stole.",
            answer: "spropitné",
            acceptableAnswers: ["spropitné"],
            explanation: "Nechat + akuzativ. Spropitné — ср.р., akuzativ = spropitné."
          },
          {
            id: "efo10",
            sentence: "Dáme si dva {___} piva.",
            answer: "půllitry",
            acceptableAnswers: ["půllitry"],
            explanation: "Dát si + akuzativ. Půllitr → půllitry (akuzativ мн.ч.)."
          }
        ]
      },
      {
        id: "ex_grammar_cond",
        title: "Грамматика: Условное наклонение",
        topic: "grammar",
        items: [
          { id: "egc1", sentence: "Chtěl {___} kávu.", answer: "bych", acceptableAnswers: ["bych"], hint: "частица: já", explanation: "Já → bych. Chtěl bych = я бы хотел." },
          { id: "egc2", sentence: "Mohli {___} počkat?", answer: "byste", acceptableAnswers: ["byste"], hint: "частица: vy", explanation: "Vy → byste. Mohli byste = вы бы могли." },
          { id: "egc3", sentence: "Šli {___} do kina.", answer: "bychom", acceptableAnswers: ["bychom"], hint: "частица: my", explanation: "My → bychom. Šli bychom = мы бы пошли." },
          { id: "egc4", sentence: "{___} měl čas, šel bych na výlet.", answer: "Kdybych", acceptableAnswers: ["Kdybych", "kdybych"], hint: "если бы: já", explanation: "Kdyby + já = kdybych. Если бы я имел время..." },
          { id: "egc5", sentence: "Rád {___} zaplatil.", answer: "bych", acceptableAnswers: ["bych"], hint: "частица: já", explanation: "Já → bych. Rád bych zaplatil = я бы хотел заплатить." },
          { id: "egc6", sentence: "{___} pršelo, zůstali bychom doma.", answer: "Kdyby", acceptableAnswers: ["Kdyby", "kdyby"], hint: "если бы: ono", explanation: "Kdyby + 3-е лицо = kdyby. Если бы шёл дождь..." },
          { id: "egc7", sentence: "Mohl {___} mi pomoci?", answer: "bys", acceptableAnswers: ["bys"], hint: "частица: ty", explanation: "Ty → bys. Mohl bys = ты бы мог." },
          { id: "egc8", sentence: "Chtěla {___} si objednat.", answer: "bych", acceptableAnswers: ["bych"], hint: "частица: já", explanation: "Já (жен.) → bych. Chtěla bych = я бы хотела." },
          { id: "egc9", sentence: "Řekl {___}, že souhlasí.", answer: "by", acceptableAnswers: ["by"], hint: "частица: on", explanation: "On → by. Řekl by = он бы сказал." },
          { id: "egc10", sentence: "{___} chtěli, mohli byste přijít.", answer: "Kdybyste", acceptableAnswers: ["Kdybyste", "kdybyste"], hint: "если бы: vy", explanation: "Kdyby + vy = kdybyste. Если бы вы хотели..." }
        ]
      },
      {
        id: "ex_grammar_prep",
        title: "Грамматика: Предлоги и падежи",
        topic: "grammar",
        items: [
          { id: "egp1", sentence: "Myslím {___} tebe.", answer: "na", acceptableAnswers: ["na"], hint: "предлог", explanation: "Myslet NA + akuzativ. Думаю о тебе." },
          { id: "egp2", sentence: "Čekám {___} autobus.", answer: "na", acceptableAnswers: ["na"], hint: "предлог", explanation: "Čekat NA + akuzativ. Жду автобус." },
          { id: "egp3", sentence: "Starám se {___} děti.", answer: "o", acceptableAnswers: ["o"], hint: "предлог", explanation: "Starat se O + akuzativ. Забочусь о детях." },
          { id: "egp4", sentence: "Souhlasím {___} vámi.", answer: "s", acceptableAnswers: ["s"], hint: "предлог", explanation: "Souhlasit S + instrumentál. Согласен с вами." },
          { id: "egp5", sentence: "Pocházím {___} Ruska.", answer: "z", acceptableAnswers: ["z"], hint: "предлог", explanation: "Pocházet Z + genitiv. Родом из России." },
          { id: "egp6", sentence: "Těším se {___} dovolenou.", answer: "na", acceptableAnswers: ["na"], hint: "предлог", explanation: "Těšit se NA + akuzativ. Жду отпуск." },
          { id: "egp7", sentence: "Zajímám se {___} historii.", answer: "o", acceptableAnswers: ["o"], hint: "предлог", explanation: "Zajímat se O + akuzativ. Интересуюсь историей." },
          { id: "egp8", sentence: "Bojím se {___} děti.", answer: "o", acceptableAnswers: ["o"], hint: "предлог", explanation: "Bát se O + akuzativ (бояться за). Боюсь за детей." },
          { id: "egp9", sentence: "Seznámil jsem se {___} kolegy.", answer: "s", acceptableAnswers: ["s"], hint: "предлог", explanation: "Seznámit se S + instrumentál. Познакомился с коллегами." },
          { id: "egp10", sentence: "Vracím se {___} práce.", answer: "z", acceptableAnswers: ["z"], hint: "предлог", explanation: "Vracet se Z + genitiv. Возвращаюсь с работы." }
        ]
      },
      {
        id: "ex_grammar_future",
        title: "Грамматика: Будущее время",
        topic: "grammar",
        items: [
          { id: "egf1", sentence: "{___} ti e-mail.", answer: "Napíšu", acceptableAnswers: ["Napíšu", "napíšu"], hint: "napsat, já", explanation: "Napsat — совершенный. Будущее = napíšu (не budu napsat!)." },
          { id: "egf2", sentence: "{___} číst knihu.", answer: "Budu", acceptableAnswers: ["Budu", "budu"], hint: "číst, já", explanation: "Číst — несовершенный. Будущее = budu + číst." },
          { id: "egf3", sentence: "{___} nové auto.", answer: "Koupím", acceptableAnswers: ["Koupím", "koupím"], hint: "koupit, já", explanation: "Koupit — совершенный. Будущее = koupím." },
          { id: "egf4", sentence: "{___} pracovat celý den.", answer: "Budeme", acceptableAnswers: ["Budeme", "budeme"], hint: "pracovat, my", explanation: "Pracovat — несовершенный. Будущее = budeme + pracovat." },
          { id: "egf5", sentence: "{___} zítra v pět.", answer: "Přijdu", acceptableAnswers: ["Přijdu", "přijdu"], hint: "přijít, já", explanation: "Přijít — совершенный. Будущее = přijdu." },
          { id: "egf6", sentence: "{___} se česky.", answer: "Naučím", acceptableAnswers: ["Naučím", "naučím"], hint: "naučit se, já", explanation: "Naučit se — совершенный. Будущее = naučím se." },
          { id: "egf7", sentence: "{___} vařit večeři.", answer: "Budeš", acceptableAnswers: ["Budeš", "budeš"], hint: "vařit, ty", explanation: "Vařit — несовершенный. Будущее = budeš + vařit." },
          { id: "egf8", sentence: "{___} to hned.", answer: "Udělám", acceptableAnswers: ["Udělám", "udělám"], hint: "udělat, já", explanation: "Udělat — совершенный. Будущее = udělám." },
          { id: "egf9", sentence: "{___} ti zítra.", answer: "Zavolám", acceptableAnswers: ["Zavolám", "zavolám"], hint: "zavolat, já", explanation: "Zavolat — совершенный. Будущее = zavolám." },
          { id: "egf10", sentence: "{___} se učit česky.", answer: "Budou", acceptableAnswers: ["Budou", "budou"], hint: "učit se, oni", explanation: "Učit se — несовершенный. Будущее = budou + se učit." }
        ]
      }
    ]
  };

  // Export for browser
  if (typeof window !== 'undefined') {
    window.EXERCISES_DATA = EXERCISES_DATA;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = EXERCISES_DATA;
  }
})();
