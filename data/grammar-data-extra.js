// data/grammar-data-extra.js — Дополнительные грамматические разделы
// Условное наклонение, приставочные глаголы, порядок слов, управление глаголов,
// чередование гласных, аудирование, ошибки русскоговорящих, клише, бланки

(function () {
  var GRAMMAR_DATA_EXTRA = [
    {
      id: "conditional",
      title: "Условное наклонение (podminovaci zpusob)",
      description: "Условное наклонение используется для выражения желания, вежливой просьбы, нереального условия. Образуется с помощью l-причастия + частицы bych/bys/by/bychom/byste/by.",
      sections: [
        {
          subtitle: "Формы вспомогательной частицы",
          explanation: "Частица условного наклонения изменяется по лицам. Она занимает вторую позицию в предложении (как энклитика).",
          conjugation: {
            "ja": "bych",
            "ty": "bys",
            "on/ona/ono": "by",
            "my": "bychom",
            "vy": "byste",
            "oni/ony/ona": "by"
          }
        },
        {
          subtitle: "Образование: l-причастие + частица",
          explanation: "Берём l-причастие глагола (как в прошедшем времени) и добавляем частицу условного наклонения. Род причастия согласуется с подлежащим.",
          examples: [
            { czech: "Chtěl bych kávu.", russian: "Я бы хотел кофе. (муж.)" },
            { czech: "Chtěla bych čaj.", russian: "Я бы хотела чай. (жен.)" },
            { czech: "Mohl bys mi pomoci?", russian: "Ты бы мог мне помочь?" },
            { czech: "Šli bychom do kina.", russian: "Мы бы пошли в кино." },
            { czech: "Mohli byste počkat?", russian: "Вы бы могли подождать?" },
            { czech: "Řekl by, že souhlasí.", russian: "Он бы сказал, что согласен." }
          ]
        },
        {
          subtitle: "Условные предложения с kdyby",
          explanation: "Kdyby = если бы. Частица by сливается с kdy-: kdybych, kdybys, kdyby, kdybychom, kdybyste, kdyby. В главном предложении тоже используется условное наклонение.",
          examples: [
            { czech: "Kdybych měl čas, šel bych na výlet.", russian: "Если бы у меня было время, я бы пошёл на экскурсию." },
            { czech: "Kdybys přišel dříve, viděl bys ho.", russian: "Если бы ты пришёл раньше, ты бы его увидел." },
            { czech: "Kdyby pršelo, zůstali bychom doma.", russian: "Если бы шёл дождь, мы бы остались дома." },
            { czech: "Kdybyste chtěli, mohli byste přijít.", russian: "Если бы вы хотели, вы бы могли прийти." },
            { czech: "Kdyby to věděla, řekla by nám.", russian: "Если бы она это знала, она бы нам сказала." }
          ]
        },
        {
          subtitle: "Вежливые просьбы и пожелания",
          explanation: "Условное наклонение часто используется для вежливости. Это одна из самых частых конструкций на экзамене A2.",
          examples: [
            { czech: "Chtěl bych si objednat.", russian: "Я бы хотел заказать." },
            { czech: "Mohl byste mi říct, kde je pošta?", russian: "Вы бы могли мне сказать, где почта?" },
            { czech: "Bylo by možné dostat slevu?", russian: "Было бы возможно получить скидку?" },
            { czech: "Rád bych zaplatil.", russian: "Я бы хотел заплатить." },
            { czech: "Mohla bych dostat účtenku?", russian: "Могла бы я получить чек?" },
            { czech: "Chtěli bychom rezervovat stůl.", russian: "Мы бы хотели забронировать столик." }
          ]
        }
      ]
    },
    {
      id: "prefixes",
      title: "Приставочные глаголы",
      description: "Приставки кардинально меняют значение глагола. Зная базовый глагол и значение приставки, можно понять десятки новых слов. Это один из самых эффективных способов расширить словарный запас.",
      sections: [
        {
          subtitle: "Приставка pri- (при-, приближение)",
          explanation: "Обозначает приближение, прибытие, присоединение. Часто меняет вид глагола на совершенный.",
          examples: [
            { czech: "jit -> prijit (прийти)", russian: "Prijdu zitra v pet. — Я приду завтра в пять." },
            { czech: "jet -> prijet (приехать)", russian: "Vlak prijede ve tri. — Поезд приедет в три." },
            { czech: "nest -> prinest (принести)", russian: "Prinesu ti kavu. — Я принесу тебе кофе." },
            { czech: "dat -> pridat (добавить)", russian: "Pridejte sul. — Добавьте соль." },
            { czech: "psat -> pripsat (приписать)", russian: "Pripiste svou adresu. — Припишите свой адрес." }
          ]
        },
        {
          subtitle: "Приставка od- (от-, удаление)",
          explanation: "Обозначает удаление, отделение, уход от чего-то.",
          examples: [
            { czech: "jit -> odejit (уйти)", russian: "Odesel v sest. — Он ушёл в шесть." },
            { czech: "jet -> odjet (уехать)", russian: "Autobus odjizdi za pet minut. — Автобус уезжает через пять минут." },
            { czech: "nest -> odnest (унести)", russian: "Odnesl jsem to domu. — Я унёс это домой." },
            { czech: "lozit -> odlozit (отложить)", russian: "Odlozte si kabat. — Снимите пальто." }
          ]
        },
        {
          subtitle: "Приставка vy- (вы-, наружу, завершение)",
          explanation: "Обозначает движение наружу, извлечение, а также завершённость действия.",
          examples: [
            { czech: "jit -> vyjit (выйти)", russian: "Vysel jsem z domu. — Я вышел из дома." },
            { czech: "brat -> vybrat (выбрать)", russian: "Vyberte si jidlo. — Выберите еду." },
            { czech: "plnit -> vyplnit (заполнить)", russian: "Vyplnte formular. — Заполните формуляр." },
            { czech: "menit -> vymenit (обменять)", russian: "Chci vymenit penize. — Хочу обменять деньги." },
            { czech: "ridit -> vyridit (уладить)", russian: "Musim to vyridit na uradu. — Мне нужно это уладить в учреждении." }
          ]
        },
        {
          subtitle: "Приставка na- (на-, накопление, начало)",
          explanation: "Обозначает направление на поверхность, накопление, а также совершённость действия.",
          examples: [
            { czech: "psat -> napsat (написать)", russian: "Napiste mi email. — Напишите мне email." },
            { czech: "ucit se -> naucit se (научиться)", russian: "Naucil jsem se cesky. — Я научился чешскому." },
            { czech: "kupovat -> nakoupit (накупить)", russian: "Nakoupil jsem jidlo. — Я накупил еды." },
            { czech: "varit -> navarit (наварить)", russian: "Navarila polevku. — Она наварила суп." }
          ]
        },
        {
          subtitle: "Приставка za- (за-, начало, завершение)",
          explanation: "Обозначает начало действия, заход за что-то, а также завершённость.",
          examples: [
            { czech: "volat -> zavolat (позвонить)", russian: "Zavolejte mi zitra. — Позвоните мне завтра." },
            { czech: "platit -> zaplatit (заплатить)", russian: "Chci zaplatit. — Хочу заплатить." },
            { czech: "pomenout -> zapomenout (забыть)", russian: "Zapomnel jsem heslo. — Я забыл пароль." },
            { czech: "stavit se -> zastavit se (остановиться)", russian: "Zastavte se u nas. — Заходите к нам." },
            { czech: "cit -> zacit (начать)", russian: "Zacneme v osm. — Начнём в восемь." }
          ]
        },
        {
          subtitle: "Приставки pre-/pro- (пере-/про-)",
          explanation: "pre- = через, пере- (перемещение). pro- = про-, сквозь (проникновение, для кого-то).",
          examples: [
            { czech: "jit -> prejit (перейти)", russian: "Prejdete ulici. — Перейдите улицу." },
            { czech: "stehovati se -> prestehovat se (переехать)", russian: "Prestehovali jsme se do Prahy. — Мы переехали в Прагу." },
            { czech: "cist -> precist (прочитать)", russian: "Precetl jsem tu knihu. — Я прочитал эту книгу." },
            { czech: "jit -> projit (пройти)", russian: "Prosli jsme parkem. — Мы прошли через парк." },
            { czech: "mluvit -> promluvit (поговорить)", russian: "Musime si promluvit. — Нам нужно поговорить." }
          ]
        },
        {
          subtitle: "Приставки roz-/s- (раз-/с-)",
          explanation: "roz- = раз- (разделение, распространение). s- = с- (соединение, движение вниз).",
          examples: [
            { czech: "umet -> rozumet (понимать)", russian: "Rozumite cesky? — Вы понимаете по-чешски?" },
            { czech: "delit -> rozdelit (разделить)", russian: "Rozdelime to na dve casti. — Разделим это на две части." },
            { czech: "hodit se -> rozhodnout se (решиться)", russian: "Rozhodl jsem se zustat. — Я решил остаться." },
            { czech: "jit -> sejit se (встретиться)", russian: "Sejdeme se v pet. — Встретимся в пять." },
            { czech: "balit -> sbalit (собрать)", russian: "Sbalte si veci. — Соберите вещи." }
          ]
        }
      ]
    },
    {
      id: "word_order",
      title: "Порядок слов в предложении",
      description: "Чешский язык имеет относительно свободный порядок слов, но энклитики (безударные слова) должны стоять на второй позиции. Это правило критически важно для правильной речи.",
      sections: [
        {
          subtitle: "Правило второй позиции",
          explanation: "Энклитики (jsem, jsi, jsme, jste, bych, bys, by, bychom, byste, se, si, mi, ti, mu, ho) всегда стоят на второй позиции в предложении. Первая позиция — любое ударное слово.",
          examples: [
            { czech: "Vcera jsem byl v Praze.", russian: "Вчера я был в Праге. (jsem на 2-й позиции)" },
            { czech: "V Praze jsem byl vcera.", russian: "В Праге я был вчера. (jsem на 2-й позиции)" },
            { czech: "Ja jsem student.", russian: "Я студент. (jsem на 2-й позиции)" },
            { czech: "Rano se sprchuju.", russian: "Утром я принимаю душ. (se на 2-й позиции)" },
            { czech: "Knihu jsem si koupil vcera.", russian: "Книгу я купил вчера. (jsem si на 2-й позиции)" }
          ]
        },
        {
          subtitle: "Порядок энклитик между собой",
          explanation: "Когда несколько энклитик стоят рядом, их порядок фиксирован: 1) вспомогательный глагол (jsem, bych), 2) возвратная частица (se, si), 3) краткие местоимения (mi, ti, mu, ho, ji, nam, vam, jim).",
          examples: [
            { czech: "Vcera jsem se s nim sesел.", russian: "Вчера я с ним встретился. (jsem → se)" },
            { czech: "Chtěl bych se zeptat.", russian: "Я бы хотел спросить. (bych → se)" },
            { czech: "Rekl jsem mu to.", russian: "Я ему это сказал. (jsem → mu)" },
            { czech: "Koupil jsem si novy telefon.", russian: "Я купил себе новый телефон. (jsem → si)" },
            { czech: "Vcera jsem se mu omлuvil.", russian: "Вчера я перед ним извинился. (jsem → se → mu)" }
          ]
        },
        {
          subtitle: "Вопросительные предложения",
          explanation: "В вопросах без вопросительного слова глагол стоит на первом месте. В вопросах с вопросительным словом — вопросительное слово первое, затем энклитики.",
          examples: [
            { czech: "Mluvite cesky?", russian: "Вы говорите по-чешски? (глагол на 1-м месте)" },
            { czech: "Kde jste byl vcera?", russian: "Где вы были вчера? (kde → jste)" },
            { czech: "Jak se jmenujete?", russian: "Как вас зовут? (jak → se)" },
            { czech: "Co jsi delal o vikendu?", russian: "Что ты делал на выходных? (co → jsi)" },
            { czech: "Proc jste se rozhodli odjet?", russian: "Почему вы решили уехать? (proc → jste → se)" }
          ]
        },
        {
          subtitle: "Типичные ошибки в порядке слов",
          explanation: "Русскоговорящие часто ставят энклитики не на то место. Запомните: энклитика НИКОГДА не стоит на первом месте и НИКОГДА в конце предложения.",
          examples: [
            { czech: "НЕПРАВИЛЬНО: Se jmenuji Pavel.", russian: "ПРАВИЛЬНО: Jmenuji se Pavel. (se не может быть первым)" },
            { czech: "НЕПРАВИЛЬНО: Vcera v Praze jsem byl.", russian: "ПРАВИЛЬНО: Vcera jsem byl v Praze. (jsem на 2-й позиции)" },
            { czech: "НЕПРАВИЛЬНО: Koupil novy telefon jsem si.", russian: "ПРАВИЛЬНО: Koupil jsem si novy telefon." },
            { czech: "НЕПРАВИЛЬНО: Kde byl jste?", russian: "ПРАВИЛЬНО: Kde jste byl? (jste сразу после kde)" }
          ]
        }
      ]
    },
    {
      id: "verb_governance",
      title: "Управление глаголов (предлог + падеж)",
      description: "Каждый чешский глагол требует определённого предлога и падежа. Это одна из самых сложных тем для русскоговорящих, потому что управление часто не совпадает с русским.",
      sections: [
        {
          subtitle: "Глаголы с предлогом NA + akuzativ",
          explanation: "Направление внимания, мысли, ожидания НА что-то. Akuzativ отвечает на вопрос koho? co?",
          examples: [
            { czech: "myslet na + akuz. (думать о)", russian: "Myslim na tebe. — Я думаю о тебе." },
            { czech: "cekat na + akuz. (ждать)", russian: "Cekam na autobus. — Я жду автобус." },
            { czech: "divat se na + akuz. (смотреть на)", russian: "Divam se na televizi. — Я смотрю телевизор." },
            { czech: "ptat se na + akuz. (спрашивать о)", russian: "Zeptejte se na cenu. — Спросите о цене." },
            { czech: "tesit se na + akuz. (радоваться)", russian: "Tesim se na dovolenou. — Я жду отпуск с нетерпением." },
            { czech: "zvykat si na + akuz. (привыкать к)", russian: "Zvykam si na novou praci. — Я привыкаю к новой работе." }
          ]
        },
        {
          subtitle: "Глаголы с предлогом NA + lokal",
          explanation: "Состояние, зависимость, участие. Lokal отвечает на вопрос o kom? o cem?",
          examples: [
            { czech: "zalezet na + lok. (зависеть от)", russian: "Zalezi na pocasi. — Зависит от погоды." },
            { czech: "podílet se na + lok. (участвовать в)", russian: "Podilim se na projektu. — Я участвую в проекте." }
          ]
        },
        {
          subtitle: "Глаголы с предлогом O + akuzativ",
          explanation: "Забота, интерес, просьба О что-то/кого-то.",
          examples: [
            { czech: "starat se o + akuz. (заботиться о)", russian: "Staram se o deti. — Я забочусь о детях." },
            { czech: "zajimat se o + akuz. (интересоваться)", russian: "Zajimam se o historii. — Я интересуюсь историей." },
            { czech: "prosit o + akuz. (просить о)", russian: "Prosim vas o pomoc. — Прошу вас о помощи." },
            { czech: "bat se o + akuz. (бояться за)", russian: "Bojim se o deti. — Я боюсь за детей." }
          ]
        },
        {
          subtitle: "Глаголы с предлогом S + instrumental",
          explanation: "Совместное действие, согласие/несогласие С кем-то/чем-то.",
          examples: [
            { czech: "souhlasit s + instr. (соглашаться с)", russian: "Souhlasim s vami. — Я согласен с вами." },
            { czech: "seznamit se s + instr. (познакомиться с)", russian: "Seznamil jsem se s kolegy. — Я познакомился с коллегами." },
            { czech: "bavit se s + instr. (разговаривать с)", russian: "Bavim se s kamaradem. — Я разговариваю с другом." },
            { czech: "pocitat s + instr. (рассчитывать на)", russian: "Pocitam s vasi pomoci. — Рассчитываю на вашу помощь." }
          ]
        },
        {
          subtitle: "Глаголы с предлогом Z + genitiv",
          explanation: "Происхождение, причина, радость/страх ИЗ чего-то.",
          examples: [
            { czech: "pochazet z + gen. (происходить из)", russian: "Pochazim z Ruska. — Я родом из России." },
            { czech: "bat se z + gen. (бояться чего-то)", russian: "Bojim se z vysky. — Я боюсь высоты." },
            { czech: "radovat se z + gen. (радоваться чему-то)", russian: "Raduji se z uspechu. — Я радуюсь успеху." },
            { czech: "vracet se z + gen. (возвращаться из)", russian: "Vracim se z prace. — Я возвращаюсь с работы." }
          ]
        },
        {
          subtitle: "Глаголы без предлога (прямое управление)",
          explanation: "Некоторые глаголы управляют падежом напрямую, без предлога. Это часто отличается от русского.",
          examples: [
            { czech: "pomáhat + dativ (помогать кому)", russian: "Pomahám mamince. — Я помогаю маме." },
            { czech: "rozumět + dativ (понимать что)", russian: "Rozumim cesky. — Я понимаю по-чешски." },
            { czech: "věřit + dativ (верить кому)", russian: "Verim ti. — Я тебе верю." },
            { czech: "učit se + akuzativ (учить что)", russian: "Ucim se cestinu. — Я учу чешский." },
            { czech: "potřebovat + akuzativ (нуждаться в)", russian: "Potrebuji pomoc. — Мне нужна помощь." },
            { czech: "hledat + akuzativ (искать что)", russian: "Hledam praci. — Я ищу работу." }
          ]
        }
      ]
    },
    {
      id: "vowel_changes",
      title: "Чередование гласных и согласных",
      description: "При склонении и спряжении в чешском языке происходят регулярные чередования гласных и согласных. Знание этих правил помогает избежать ошибок в формах слов.",
      sections: [
        {
          subtitle: "Чередование u/ou → o при склонении",
          explanation: "Долгие гласные u (dum, kun, sul) часто сокращаются до o в косвенных падежах. Это одно из самых частых чередований.",
          examples: [
            { czech: "dum → v dome (не v dume!)", russian: "дом → в доме" },
            { czech: "kun → na koni (не na kuni!)", russian: "конь → на коне" },
            { czech: "sul → bez soli", russian: "соль → без соли" },
            { czech: "stul → na stole", russian: "стол → на столе" },
            { czech: "dvur → na dvore", russian: "двор → на дворе" },
            { czech: "vuz → ve voze", russian: "воз/вагон → в вагоне" }
          ]
        },
        {
          subtitle: "Чередование e → ∅ (беглое e)",
          explanation: "В некоторых словах гласная e выпадает при склонении. Это похоже на русское беглое о/е (день → дня).",
          examples: [
            { czech: "den → dne (genitiv)", russian: "день → дня" },
            { czech: "pes → psa (genitiv)", russian: "пёс → пса" },
            { czech: "sen → snu (genitiv)", russian: "сон → сна" },
            { czech: "ohen → ohne (genitiv)", russian: "огонь → огня" },
            { czech: "chlapec → chlapce (genitiv)", russian: "мальчик → мальчика" },
            { czech: "otec → otce (genitiv)", russian: "отец → отца" }
          ]
        },
        {
          subtitle: "Чередование согласных перед -e/-i",
          explanation: "Перед окончаниями -e и -i твёрдые согласные смягчаются: k→c, h→z, ch→s, r→r, d→d/de, t→t/te, n→n/ne.",
          examples: [
            { czech: "ruka → v ruce (k → c)", russian: "рука → в руке" },
            { czech: "noha → na noze (h → z)", russian: "нога → на ноге" },
            { czech: "mucha → o muse (ch → s)", russian: "муха → о мухе" },
            { czech: "Praha → v Praze (h → z)", russian: "Прага → в Праге" },
            { czech: "matka → matce (k → c, dativ)", russian: "мать → матери" },
            { czech: "holka → o holce (k → c)", russian: "девушка → о девушке" }
          ]
        },
        {
          subtitle: "Неправильные формы множественного числа",
          explanation: "Некоторые существительные имеют нерегулярные формы множественного числа. Их нужно запоминать отдельно.",
          examples: [
            { czech: "dite → deti", russian: "ребёнок → дети" },
            { czech: "clovek → lide", russian: "человек → люди" },
            { czech: "rok → roky/leta", russian: "год → годы/лета" },
            { czech: "pritel → pratele", russian: "друг → друзья" },
            { czech: "bratr → bratri", russian: "брат → братья" },
            { czech: "oko → oci", russian: "глаз → глаза" },
            { czech: "ucho → usi", russian: "ухо → уши" },
            { czech: "ruka → ruce", russian: "рука → руки" },
            { czech: "noha → nohy", russian: "нога → ноги" }
          ]
        },
        {
          subtitle: "Мнемоника: v/na с городами и странами",
          explanation: "V + lokal для большинства мест: v Praze, v Cesku, v Nemecku. NA + lokal для островов, полуостровов, регионов: na Morave, na Slovensku, na Krete. Запомните: NA = наверху (острова, горы, площади).",
          examples: [
            { czech: "v Praze, v Brne, v Ostrave", russian: "в Праге, в Брно, в Остраве (города)" },
            { czech: "v Cesku, v Nemecku, v Rusku", russian: "в Чехии, в Германии, в России (страны)" },
            { czech: "na Morave, na Slovensku", russian: "на Моравии, на Словакии (регионы)" },
            { czech: "na Krete, na Kypru, na Malte", russian: "на Крите, на Кипре, на Мальте (острова)" },
            { czech: "na namesti, na nadrazi, na poste", russian: "на площади, на вокзале, на почте" },
            { czech: "na Ukrajine (но: v Polsku)", russian: "на Украине (но: в Польше) — исторически сложилось" }
          ]
        }
      ]
    },
    {
      id: "listening_prep",
      title: "Подготовка к аудированию (poslech)",
      description: "На экзамене A2 для ПМЖ есть часть на аудирование. Здесь собраны типичные задания с текстами и вопросами для самопроверки. Читайте текст, закрывайте его и отвечайте на вопросы.",
      sections: [
        {
          subtitle: "Объявление на вокзале",
          explanation: "Текст: 'Pozor, prosim! Vlak cislo 354 smer Brno odjizdi z koleje cislo tri za pet minut. Vlak stavi v Pardubicich a v Blansku. Prosime cestujici, aby nastoupili do vlaku. Dekujeme.' Вопросы для самопроверки:",
          examples: [
            { czech: "1. Kam jede vlak?", russian: "Ответ: Do Brna. (В Брно)" },
            { czech: "2. Z ktere koleje odjizdi?", russian: "Ответ: Z koleje cislo tri. (С третьего пути)" },
            { czech: "3. Za kolik minut odjizdi?", russian: "Ответ: Za pet minut. (Через пять минут)" },
            { czech: "4. Kde vlak stavi?", russian: "Ответ: V Pardubicich a v Blansku." }
          ]
        },
        {
          subtitle: "Разговор в магазине",
          explanation: "Текст: 'A: Dobry den, hledam zimni bundu. B: Jakou velikost nosite? A: Velikost L. B: Mame tuto cernou a tuto modrou. A: Kolik stoji ta cerna? B: Dva tisice korun. Dnes mame slevu dvacet procent. A: Tak si vezmu tu cernou. Mohu platit kartou? B: Ano, samozrejme.' Вопросы:",
          examples: [
            { czech: "1. Co zakaznik hleda?", russian: "Ответ: Zimni bundu. (Зимнюю куртку)" },
            { czech: "2. Jakou ma velikost?", russian: "Ответ: Velikost L." },
            { czech: "3. Kolik stoji cerna bunda?", russian: "Ответ: Dva tisice korun (со скидкой 20% = 1600 Kc)." },
            { czech: "4. Jak chce zaplatit?", russian: "Ответ: Kartou. (Картой)" }
          ]
        },
        {
          subtitle: "Сообщение на автоответчике",
          explanation: "Текст: 'Dobry den, tady ordinace doktora Novaka. Dnes je ordinace zavrena. Ordinacni hodiny jsou pondeli az patek od osmi do dvanacti a od trinacti do sestnacti hodin. V pripade naleheveho pripadu volejte cislo 155. Dekujeme.' Вопросы:",
          examples: [
            { czech: "1. Ci je to ordinace?", russian: "Ответ: Doktora Novaka. (Доктора Новака)" },
            { czech: "2. Kdy je ordinace otevrena?", russian: "Ответ: Pondeli az patek, 8-12 a 13-16." },
            { czech: "3. Jake cislo volat v nalehenem pripade?", russian: "Ответ: 155." }
          ]
        },
        {
          subtitle: "Прогноз погоды",
          explanation: "Текст: 'Dnes bude oblacno az zatazeno. Rano teploty kolem peti stupnu. Odpoledne az deset stupnu. Vecer se ocekava dest. Zitra bude slunecno s teplotami kolem patnacti stupnu. Vitr slaby az mirny.' Вопросы:",
          examples: [
            { czech: "1. Jake bude dnes pocasi?", russian: "Ответ: Oblacno az zatazeno, vecer dest." },
            { czech: "2. Kolik stupnu bude rano?", russian: "Ответ: Kolem peti stupnu. (Около пяти градусов)" },
            { czech: "3. Jake bude pocasi zitra?", russian: "Ответ: Slunecno, kolem patnacti stupnu." }
          ]
        },
        {
          subtitle: "Объявление в аэропорту",
          explanation: "Текст: 'Pozor, prosim. Let cislo OK 456 do Londyna je zpozdeny o jednu hodinu. Novy cas odletu je sedmnact tricet. Cestujici se mohou obratit na informacni prepazku v hale B. Omlouvame se za komplikace.' Вопросы:",
          examples: [
            { czech: "1. Kam leti letadlo?", russian: "Ответ: Do Londyna. (В Лондон)" },
            { czech: "2. O kolik je let zpozdeny?", russian: "Ответ: O jednu hodinu. (На один час)" },
            { czech: "3. Jaky je novy cas odletu?", russian: "Ответ: 17:30." },
            { czech: "4. Kde dostanou informace?", russian: "Ответ: Na informacni prepazce v hale B." }
          ]
        }
      ]
    },
    {
      id: "russian_mistakes",
      title: "Типичные ошибки русскоговорящих",
      description: "Русский и чешский — родственные языки, но именно это сходство порождает ошибки. Здесь собраны самые частые ловушки для русскоговорящих студентов.",
      sections: [
        {
          subtitle: "Глагол-связка: не говорите 'я есть'",
          explanation: "В русском 'Я студент' — без глагола. В чешском глагол-связка jsem обязателен: Jsem student. Но НЕ переводите дословно 'я есть' — просто используйте jsem.",
          examples: [
            { czech: "Jsem student. (не: Ja jsem jest student)", russian: "Я студент." },
            { czech: "Jsem z Ruska.", russian: "Я из России." },
            { czech: "Je to daleko.", russian: "Это далеко." },
            { czech: "Jsou tady tri lide.", russian: "Здесь три человека." },
            { czech: "To je muj bratr.", russian: "Это мой брат." }
          ]
        },
        {
          subtitle: "Mam vs. Jsem: иметь vs. быть",
          explanation: "Русское 'У меня есть' = чешское Mam (иметь), НЕ Jsem. Это одна из самых частых ошибок.",
          examples: [
            { czech: "Mam auto. (не: Jsem auto)", russian: "У меня есть машина." },
            { czech: "Mam hlad. (не: Jsem hlad)", russian: "Я голоден. (дословно: имею голод)" },
            { czech: "Mam zizen.", russian: "Я хочу пить. (дословно: имею жажду)" },
            { czech: "Mam cas.", russian: "У меня есть время." },
            { czech: "Mam pravdu.", russian: "Я прав. (дословно: имею правду)" },
            { czech: "Mam rad/rada cesko.", russian: "Мне нравится Чехия. (дословно: имею рад)" }
          ]
        },
        {
          subtitle: "Свой/своя/своё → svuj/sva/sve",
          explanation: "В чешском svuj используется ТОЛЬКО когда подлежащее и притяжательное местоимение относятся к одному лицу. Иначе — muj, tvuj, jeho, jeji.",
          examples: [
            { czech: "Vidim sveho bratra. (я вижу СВОЕГО брата)", russian: "Подлежащее = я, брат = мой → svuj" },
            { czech: "Vidim jeho bratra. (я вижу ЕГО брата)", russian: "Подлежащее = я, брат = его → jeho (не svuj!)" },
            { czech: "Petr miluje svou zenu.", russian: "Петр любит свою жену. (свою = Петрову)" },
            { czech: "Petr miluje jeho zenu.", russian: "Петр любит его жену. (его = чужую)" },
            { czech: "Vzal jsem si svou tasku.", russian: "Я взял свою сумку." }
          ]
        },
        {
          subtitle: "Ложные параллели в управлении",
          explanation: "Многие глаголы в чешском требуют другого падежа или предлога, чем в русском. Нельзя переводить дословно.",
          examples: [
            { czech: "Ptam se NA cestu. (не: o cestu)", russian: "Я спрашиваю О дороге. (рус. О + предл., чеш. NA + вин.)" },
            { czech: "Zavolam TI. (не: k tobe)", russian: "Я позвоню ТЕБЕ. (рус. кому, чеш. дат. без предлога)" },
            { czech: "Cekam NA autobus. (не: autobus)", russian: "Я жду автобус. (рус. вин. без предлога, чеш. NA + вин.)" },
            { czech: "Bojim se PSU. (не: od psu)", russian: "Я боюсь собак. (рус. род. без предлога, чеш. род. без предлога — совпадает)" },
            { czech: "Smеji se JEMU. (не: nad nim)", russian: "Я смеюсь над ним. (рус. над + тв., чеш. дат.)" }
          ]
        },
        {
          subtitle: "Путаница похожих слов",
          explanation: "Слова, которые звучат по-русски, но означают другое в чешском. Дополнение к разделу 'Ложные друзья'.",
          examples: [
            { czech: "rod = род/семья, rok = год", russian: "Не путайте! Kolik vam je roku? — Сколько вам лет?" },
            { czech: "zivot = жизнь, zivot (рус.) = живот = bricho", russian: "Mam krasny zivot. = У меня красивая жизнь (не живот!)" },
            { czech: "pozor = внимание, pozor (рус.) = позор = hanba", russian: "Pozor! = Внимание! (не Позор!)" },
            { czech: "cerstvý = свежий, cerstvý (рус.) = чёрствый = tvrdý", russian: "Cerstvý chleba = свежий хлеб (не чёрствый!)" },
            { czech: "ovoce = фрукты, ovce = овца", russian: "Не путайте ovoce (фрукты) и ovce (овца)!" },
            { czech: "chytrý = умный, хитрый = lstivý", russian: "Chytrý student = умный студент (не хитрый!)" }
          ]
        }
      ]
    },
    {
      id: "exam_cliches",
      title: "Разговорные клише для экзамена",
      description: "Универсальные фразы-связки для структурирования монолога и диалога на устной части экзамена A2. Выучите их наизусть — они помогут в любой теме.",
      sections: [
        {
          subtitle: "Начало монолога",
          explanation: "Как начать рассказ на любую тему. Используйте эти фразы, чтобы выиграть время и показать уверенность.",
          examples: [
            { czech: "Chtel/Chtela bych mluvit o...", russian: "Я бы хотел(а) рассказать о..." },
            { czech: "Rad/Rada bych rekl/rekla neco o...", russian: "Я бы с удовольствием сказал(а) кое-что о..." },
            { czech: "Toto tema je pro me zajimave, protoze...", russian: "Эта тема для меня интересна, потому что..." },
            { czech: "Zacnu tim, ze...", russian: "Начну с того, что..." },
            { czech: "Nejdriv bych chtel/chtela rict, ze...", russian: "Сначала я бы хотел(а) сказать, что..." }
          ]
        },
        {
          subtitle: "Структурирование речи",
          explanation: "Фразы для логического построения монолога. Экзаменатор оценивает связность речи.",
          examples: [
            { czech: "Za prve... za druhe... za treti...", russian: "Во-первых... во-вторых... в-третьих..." },
            { czech: "Na jedne strane... na druhe strane...", russian: "С одной стороны... с другой стороны..." },
            { czech: "Krome toho...", russian: "Кроме того..." },
            { czech: "Napriklad...", russian: "Например..." },
            { czech: "Take bych chtel/chtela dodat, ze...", russian: "Также я бы хотел(а) добавить, что..." },
            { czech: "Co se tyce... (+ genitiv)", russian: "Что касается..." },
            { czech: "Pokud jde o... (+ akuzativ)", russian: "Если речь идёт о..." }
          ]
        },
        {
          subtitle: "Выражение мнения",
          explanation: "На экзамене часто просят высказать своё мнение. Эти фразы покажут, что вы умеете аргументировать.",
          examples: [
            { czech: "Myslim si, ze...", russian: "Я думаю, что..." },
            { czech: "Podle meho nazoru...", russian: "По моему мнению..." },
            { czech: "Jsem presvedcen/presvedcena, ze...", russian: "Я убеждён(а), что..." },
            { czech: "Souhlasim s tim, ze...", russian: "Я согласен с тем, что..." },
            { czech: "Nesouhlasim, protoze...", russian: "Я не согласен, потому что..." },
            { czech: "Mam pocit, ze...", russian: "У меня ощущение, что..." },
            { czech: "Rikam si, ze...", russian: "Я себе говорю, что..." }
          ]
        },
        {
          subtitle: "Сравнение и противопоставление",
          explanation: "Фразы для сравнения двух вещей, ситуаций, мнений.",
          examples: [
            { czech: "Ve srovnani s... (+ instrumental)", russian: "По сравнению с..." },
            { czech: "Na rozdil od... (+ genitiv)", russian: "В отличие от..." },
            { czech: "Stejne jako...", russian: "Так же, как..." },
            { czech: "Naopak...", russian: "Наоборот..." },
            { czech: "Zatimco... (+ vedlejsi veta)", russian: "В то время как..." },
            { czech: "Ale na druhou stranu...", russian: "Но с другой стороны..." }
          ]
        },
        {
          subtitle: "Завершение монолога",
          explanation: "Как красиво закончить рассказ. Не обрывайте речь — подведите итог.",
          examples: [
            { czech: "Shrnuto a podtrzeno...", russian: "Подводя итог..." },
            { czech: "Celkove si myslim, ze...", russian: "В целом я думаю, что..." },
            { czech: "Na zaver bych chtel/chtela rict...", russian: "В заключение я бы хотел(а) сказать..." },
            { czech: "To je vse, co jsem chtel/chtela rict.", russian: "Это всё, что я хотел(а) сказать." },
            { czech: "Dekuji za pozornost.", russian: "Спасибо за внимание." }
          ]
        },
        {
          subtitle: "Когда не понимаете или не знаете",
          explanation: "На экзамене можно переспросить. Лучше переспросить, чем молчать.",
          examples: [
            { czech: "Promiňte, nerozumel/nerozumela jsem. Muzete to zopakovat?", russian: "Извините, я не понял(а). Можете повторить?" },
            { czech: "Muzete mluvit pomaleji, prosim?", russian: "Можете говорить медленнее, пожалуйста?" },
            { czech: "Co znamena slovo '...'?", russian: "Что означает слово '...'?" },
            { czech: "Jak se rekne '...' cesky?", russian: "Как сказать '...' по-чешски?" },
            { czech: "Nevim presne, ale myslim, ze...", russian: "Я не знаю точно, но думаю, что..." },
            { czech: "Omlouvam se, ale nerozumim otazce.", russian: "Извините, но я не понимаю вопрос." }
          ]
        }
      ]
    },
    {
      id: "forms_blanks",
      title: "Заполнение бланков и формуляров",
      description: "На экзамене A2 часто дают заполнить формуляр. Здесь собраны типичные поля бланков с переводом и примерами заполнения.",
      sections: [
        {
          subtitle: "Основные поля формуляра",
          explanation: "Эти слова встречаются почти в каждом бланке. Выучите их наизусть.",
          examples: [
            { czech: "Jmeno = имя", russian: "Пример: Pavel" },
            { czech: "Prijmeni = фамилия", russian: "Пример: Novak" },
            { czech: "Datum narozeni = дата рождения", russian: "Пример: 15. 3. 1990" },
            { czech: "Misto narozeni = место рождения", russian: "Пример: Moskva, Rusko" },
            { czech: "Statni prislusnost = гражданство", russian: "Пример: ruska" },
            { czech: "Rodne cislo = личный номер", russian: "Пример: 900315/1234" },
            { czech: "Adresa trvaleho bydliste = адрес постоянного проживания", russian: "Пример: Vinohradska 12, Praha 2, 120 00" },
            { czech: "Telefon / Kontaktni telefon = телефон", russian: "Пример: +420 123 456 789" },
            { czech: "E-mail / Elektronicka adresa = электронная почта", russian: "Пример: [email]" }
          ]
        },
        {
          subtitle: "Поля для регистрации у врача",
          explanation: "При первом визите к врачу нужно заполнить registracni formular.",
          examples: [
            { czech: "Zdravotni pojistovna = медицинская страховая компания", russian: "Пример: VZP (Vseobecna zdravotni pojistovna)" },
            { czech: "Cislo pojistence = номер страхового полиса", russian: "Пример: 1234567890" },
            { czech: "Alergie = аллергии", russian: "Пример: penicilin, pyl (пенициллин, пыльца)" },
            { czech: "Uzivane leky = принимаемые лекарства", russian: "Пример: zadne / Ibuprofen" },
            { czech: "Krevni skupina = группа крови", russian: "Пример: A+ / 0- / B+" },
            { czech: "Prakticky lekar = терапевт", russian: "Пример: MUDr. Jan Novak" },
            { czech: "Podpis pacienta = подпись пациента", russian: "Подпишитесь от руки" }
          ]
        },
        {
          subtitle: "Поля договора аренды",
          explanation: "При аренде квартиры подписывается najemni smlouva (договор аренды).",
          examples: [
            { czech: "Pronajimatel = арендодатель", russian: "Тот, кто сдаёт квартиру" },
            { czech: "Najemce = арендатор", russian: "Тот, кто снимает квартиру" },
            { czech: "Predmet najmu = предмет аренды", russian: "Пример: byt 2+1, Vinohradska 12, Praha 2" },
            { czech: "Vyse najemneho = размер арендной платы", russian: "Пример: 15 000 Kc mesicne" },
            { czech: "Zaloha na sluzby = залог за услуги", russian: "Пример: 3 000 Kc mesicne" },
            { czech: "Kauce / Jistota = залог", russian: "Пример: 30 000 Kc (обычно 2 месяца)" },
            { czech: "Doba najmu = срок аренды", russian: "Пример: na dobu neurcitou (бессрочно)" },
            { czech: "Datum a podpis = дата и подпись", russian: "Пример: V Praze dne 1. 4. 2026" }
          ]
        },
        {
          subtitle: "Заявление на ПМЖ (zadost o trvaly pobyt)",
          explanation: "Основные поля заявления на постоянное место жительства.",
          examples: [
            { czech: "Ucel pobytu = цель пребывания", russian: "Пример: trvaly pobyt (постоянное проживание)" },
            { czech: "Datum vstupu na uzemi CR = дата въезда в ЧР", russian: "Пример: 15. 6. 2021" },
            { czech: "Typ povoleni k pobytu = тип разрешения на проживание", russian: "Пример: dlouhodoby pobyt (долгосрочное проживание)" },
            { czech: "Zamestnavatel = работодатель", russian: "Пример: ABC s.r.o., Praha" },
            { czech: "Prilohy = приложения (документы)", russian: "Пример: pas, potvrzeni o ubytovani, vypisz rejstriku trestu" },
            { czech: "Prohlaseni zadatele = заявление заявителя", russian: "Prohlаsuji, ze vsechny udaje jsou pravdive." },
            { czech: "Misto a datum podani = место и дата подачи", russian: "Пример: Praha, 10. 4. 2026" }
          ]
        },
        {
          subtitle: "Почтовый бланк и банковский перевод",
          explanation: "Поля для отправки посылки или банковского перевода.",
          examples: [
            { czech: "Odesilatel = отправитель", russian: "Тот, кто отправляет" },
            { czech: "Prijemce = получатель", russian: "Тот, кто получает" },
            { czech: "PSC = почтовый индекс", russian: "Пример: 120 00" },
            { czech: "Cislo uctu = номер счёта", russian: "Пример: 1234567890/0800" },
            { czech: "Castka = сумма", russian: "Пример: 5 000 Kc" },
            { czech: "Variabilni symbol = переменный символ", russian: "Пример: 2026041001 (номер платежа)" },
            { czech: "Zprava pro prijemce = сообщение получателю", russian: "Пример: platba za najem duben 2026" }
          ]
        }
      ]
    }
  ];

  // Merge with existing GRAMMAR_DATA
  if (typeof window !== 'undefined' && window.GRAMMAR_DATA && window.GRAMMAR_DATA.grammarNotes) {
    for (var i = 0; i < GRAMMAR_DATA_EXTRA.length; i++) {
      window.GRAMMAR_DATA.grammarNotes.push(GRAMMAR_DATA_EXTRA[i]);
    }
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GRAMMAR_DATA_EXTRA;
  }
})();
