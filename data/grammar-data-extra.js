// data/grammar-data-extra.js — Дополнительные грамматические разделы
// Условное наклонение, приставочные глаголы, порядок слов, управление глаголов,
// чередование гласных, аудирование, ошибки русскоговорящих, клише, бланки,
// будущее время совершенных глаголов, относительные предложения

(function () {
  var GRAMMAR_DATA_EXTRA = [
    {
      id: "conditional",
      title: "Условное наклонение (podmiňovací způsob)",
      description: "Условное наклонение используется для выражения желания, вежливой просьбы, нереального условия. Образуется с помощью l-причастия + частицы bych/bys/by/bychom/byste/by.",
      sections: [
        {
          subtitle: "Формы вспомогательной частицы",
          explanation: "Частица условного наклонения изменяется по лицам. Она занимает вторую позицию в предложении (как энклитика).",
          conjugation: {
            "já": "bych",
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
      description: "Приставки кардинально меняют значение глагола. Зная базовый глагол и значение приставки, можно понять десятки новых слов.",
      sections: [
        {
          subtitle: "Приставка při- (при-, приближение)",
          explanation: "Обозначает приближение, прибытие, присоединение. Часто меняет вид глагола на совершенный.",
          examples: [
            { czech: "jít → přijít (прийти)", russian: "Přijdu zítra v pět. — Я приду завтра в пять." },
            { czech: "jet → přijet (приехать)", russian: "Vlak přijede ve tři. — Поезд приедет в три." },
            { czech: "nést → přinést (принести)", russian: "Přinesu ti kávu. — Я принесу тебе кофе." },
            { czech: "dát → přidat (добавить)", russian: "Přidejte sůl. — Добавьте соль." },
            { czech: "psát → připsat (приписать)", russian: "Připište svou adresu. — Припишите свой адрес." }
          ]
        },
        {
          subtitle: "Приставка od- (от-, удаление)",
          explanation: "Обозначает удаление, отделение, уход от чего-то.",
          examples: [
            { czech: "jít → odejít (уйти)", russian: "Odešel v šest. — Он ушёл в шесть." },
            { czech: "jet → odjet (уехать)", russian: "Autobus odjíždí za pět minut. — Автобус уезжает через пять минут." },
            { czech: "nést → odnést (унести)", russian: "Odnesl jsem to domů. — Я унёс это домой." },
            { czech: "ložit → odložit (отложить)", russian: "Odložte si kabát. — Снимите пальто." }
          ]
        },
        {
          subtitle: "Приставка vy- (вы-, наружу, завершение)",
          explanation: "Обозначает движение наружу, извлечение, а также завершённость действия.",
          examples: [
            { czech: "jít → vyjít (выйти)", russian: "Vyšel jsem z domu. — Я вышел из дома." },
            { czech: "brát → vybrat (выбрать)", russian: "Vyberte si jídlo. — Выберите еду." },
            { czech: "plnit → vyplnit (заполнить)", russian: "Vyplňte formulář. — Заполните формуляр." },
            { czech: "měnit → vyměnit (обменять)", russian: "Chci vyměnit peníze. — Хочу обменять деньги." },
            { czech: "řídit → vyřídit (уладить)", russian: "Musím to vyřídit na úřadě. — Мне нужно это уладить в учреждении." }
          ]
        },
        {
          subtitle: "Приставка na- (на-, накопление, начало)",
          explanation: "Обозначает направление на поверхность, накопление, а также совершённость действия.",
          examples: [
            { czech: "psát → napsat (написать)", russian: "Napište mi e-mail. — Напишите мне e-mail." },
            { czech: "učit se → naučit se (научиться)", russian: "Naučil jsem se česky. — Я научился чешскому." },
            { czech: "kupovat → nakoupit (накупить)", russian: "Nakoupil jsem jídlo. — Я накупил еды." },
            { czech: "vařit → navařit (наварить)", russian: "Navařila polévku. — Она наварила суп." }
          ]
        },
        {
          subtitle: "Приставка za- (за-, начало, завершение)",
          explanation: "Обозначает начало действия, заход за что-то, а также завершённость.",
          examples: [
            { czech: "volat → zavolat (позвонить)", russian: "Zavolejte mi zítra. — Позвоните мне завтра." },
            { czech: "platit → zaplatit (заплатить)", russian: "Chci zaplatit. — Хочу заплатить." },
            { czech: "pomínat → zapomenout (забыть)", russian: "Zapomněl jsem heslo. — Я забыл пароль." },
            { czech: "stavit se → zastavit se (остановиться)", russian: "Zastavte se u nás. — Заходите к нам." },
            { czech: "čít → začít (начать)", russian: "Začneme v osm. — Начнём в восемь." }
          ]
        },
        {
          subtitle: "Приставки pře-/pro- (пере-/про-)",
          explanation: "pře- = через, пере- (перемещение). pro- = про-, сквозь (проникновение, для кого-то).",
          examples: [
            { czech: "jít → přejít (перейти)", russian: "Přejděte ulici. — Перейдите улицу." },
            { czech: "stěhovat se → přestěhovat se (переехать)", russian: "Přestěhovali jsme se do Prahy. — Мы переехали в Прагу." },
            { czech: "číst → přečíst (прочитать)", russian: "Přečetl jsem tu knihu. — Я прочитал эту книгу." },
            { czech: "jít → projít (пройти)", russian: "Prošli jsme parkem. — Мы прошли через парк." },
            { czech: "mluvit → promluvit (поговорить)", russian: "Musíme si promluvit. — Нам нужно поговорить." }
          ]
        },
        {
          subtitle: "Приставки roz-/s- (раз-/с-)",
          explanation: "roz- = раз- (разделение, распространение). s- = с- (соединение, движение вниз).",
          examples: [
            { czech: "umět → rozumět (понимать)", russian: "Rozumíte česky? — Вы понимаете по-чешски?" },
            { czech: "dělit → rozdělit (разделить)", russian: "Rozdělíme to na dvě části. — Разделим это на две части." },
            { czech: "hodit se → rozhodnout se (решиться)", russian: "Rozhodl jsem se zůstat. — Я решил остаться." },
            { czech: "jít → sejít se (встретиться)", russian: "Sejdeme se v pět. — Встретимся в пять." },
            { czech: "balit → sbalit (собрать)", russian: "Sbalte si věci. — Соберите вещи." }
          ]
        }
      ]
    },
    {
      id: "word_order",
      title: "Порядок слов в předложении",
      description: "Чешский язык имеет относительно свободный порядок слов, но энклитики (безударные слова) должны стоять на второй позиции. Это правило критически важно для правильной речи.",
      sections: [
        {
          subtitle: "Правило второй позиции",
          explanation: "Энклитики (jsem, jsi, jsme, jste, bych, bys, by, bychom, byste, se, si, mi, ti, mu, ho) всегда стоят на второй позиции в предложении. Первая позиция — любое ударное слово.",
          examples: [
            { czech: "Včera jsem byl v Praze.", russian: "Вчера я был в Праге. (jsem на 2-й позиции)" },
            { czech: "V Praze jsem byl včera.", russian: "В Праге я был вчера. (jsem на 2-й позиции)" },
            { czech: "Já jsem student.", russian: "Я студент. (jsem на 2-й позиции)" },
            { czech: "Ráno se sprchuju.", russian: "Утром я принимаю душ. (se на 2-й позиции)" },
            { czech: "Knihu jsem si koupil včera.", russian: "Книгу я купил вчера. (jsem si на 2-й позиции)" }
          ]
        },
        {
          subtitle: "Порядок энклитик между собой",
          explanation: "Когда несколько энклитик стоят рядом, их порядок фиксирован: 1) вспомогательный глагол (jsem, bych), 2) возвратная частица (se, si), 3) краткие местоимения (mi, ti, mu, ho, jí, nám, vám, jim).",
          examples: [
            { czech: "Včera jsem se s ním sešel.", russian: "Вчера я с ним встретился. (jsem → se)" },
            { czech: "Chtěl bych se zeptat.", russian: "Я бы хотел спросить. (bych → se)" },
            { czech: "Řekl jsem mu to.", russian: "Я ему это сказал. (jsem → mu)" },
            { czech: "Koupil jsem si nový telefon.", russian: "Я купил себе новый телефон. (jsem → si)" },
            { czech: "Včera jsem se mu omluvil.", russian: "Вчера я перед ним извинился. (jsem → se → mu)" }
          ]
        },
        {
          subtitle: "Вопросительные предложения",
          explanation: "В вопросах без вопросительного слова глагол стоит на первом месте. В вопросах с вопросительным словом — вопросительное слово первое, затем энклитики.",
          examples: [
            { czech: "Mluvíte česky?", russian: "Вы говорите по-чешски? (глагол на 1-м месте)" },
            { czech: "Kde jste byl včera?", russian: "Где вы были вчера? (kde → jste)" },
            { czech: "Jak se jmenujete?", russian: "Как вас зовут? (jak → se)" },
            { czech: "Co jsi dělal o víkendu?", russian: "Что ты делал на выходных? (co → jsi)" },
            { czech: "Proč jste se rozhodli odjet?", russian: "Почему вы решили уехать? (proč → jste → se)" }
          ]
        },
        {
          subtitle: "Типичные ошибки в порядке слов",
          explanation: "Русскоговорящие часто ставят энклитики не на то место. Запомните: энклитика НИКОГДА не стоит на первом месте и НИКОГДА в конце предложения.",
          examples: [
            { czech: "ŠPATNĚ: Se jmenuji Pavel.", russian: "SPRÁVNĚ: Jmenuji se Pavel. (se не может быть первым)" },
            { czech: "ŠPATNĚ: Včera v Praze jsem byl.", russian: "SPRÁVNĚ: Včera jsem byl v Praze. (jsem на 2-й позиции)" },
            { czech: "ŠPATNĚ: Koupil nový telefon jsem si.", russian: "SPRÁVNĚ: Koupil jsem si nový telefon." },
            { czech: "ŠPATNĚ: Kde byl jste?", russian: "SPRÁVNĚ: Kde jste byl? (jste сразу после kde)" }
          ]
        }
      ]
    },
    {
      id: "verb_governance",
      title: "Управление глаголов (předložka + pád)",
      description: "Каждый чешский глагол требует определённого предлога и падежа. Это одна из самых сложных тем для русскоговорящих, потому что управление часто не совпадает с русским.",
      sections: [
        {
          subtitle: "Глаголы с предлогом NA + akuzativ",
          explanation: "Направление внимания, мысли, ожидания НА что-то. Akuzativ отвечает на вопрос koho? co?",
          examples: [
            { czech: "myslet na + akuz. (думать о)", russian: "Myslím na tebe. — Я думаю о тебе." },
            { czech: "čekat na + akuz. (ждать)", russian: "Čekám na autobus. — Я жду автобус." },
            { czech: "dívat se na + akuz. (смотреть на)", russian: "Dívám se na televizi. — Я смотрю телевизор." },
            { czech: "ptát se na + akuz. (спрашивать о)", russian: "Zeptejte se na cenu. — Спросите о цене." },
            { czech: "těšit se na + akuz. (радоваться)", russian: "Těším se na dovolenou. — Жду отпуск с нетерпением." },
            { czech: "zvykat si na + akuz. (привыкать к)", russian: "Zvykám si na novou práci. — Привыкаю к новой работе." }
          ]
        },
        {
          subtitle: "Глаголы с предлогом O + akuzativ",
          explanation: "Забота, интерес, просьба О что-то/кого-то.",
          examples: [
            { czech: "starat se o + akuz. (заботиться о)", russian: "Starám se o děti. — Я забочусь о детях." },
            { czech: "zajímat se o + akuz. (интересоваться)", russian: "Zajímám se o historii. — Я интересуюсь историей." },
            { czech: "prosit o + akuz. (просить о)", russian: "Prosím vás o pomoc. — Прошу вас о помощи." },
            { czech: "bát se o + akuz. (бояться за)", russian: "Bojím se o děti. — Я боюсь за детей." }
          ]
        },
        {
          subtitle: "Глаголы с предлогом S + instrumentál",
          explanation: "Совместное действие, согласие/несогласие С кем-то/чем-то.",
          examples: [
            { czech: "souhlasit s + instr. (соглашаться с)", russian: "Souhlasím s vámi. — Я согласен с вами." },
            { czech: "seznámit se s + instr. (познакомиться с)", russian: "Seznámil jsem se s kolegy. — Я познакомился с коллегами." },
            { czech: "bavit se s + instr. (разговаривать с)", russian: "Bavím se s kamarádem. — Я разговариваю с другом." },
            { czech: "počítat s + instr. (рассчитывать на)", russian: "Počítám s vaší pomocí. — Рассчитываю на вашу помощь." }
          ]
        },
        {
          subtitle: "Глаголы с предлогом Z + genitiv",
          explanation: "Происхождение, причина, радость/страх ИЗ чего-то.",
          examples: [
            { czech: "pocházet z + gen. (происходить из)", russian: "Pocházím z Ruska. — Я родом из России." },
            { czech: "bát se + gen. (бояться чего-то)", russian: "Bojím se výšky. — Я боюсь высоты." },
            { czech: "radovat se z + gen. (радоваться чему-то)", russian: "Raduji se z úspěchu. — Я радуюсь успеху." },
            { czech: "vracet se z + gen. (возвращаться из)", russian: "Vracím se z práce. — Я возвращаюсь с работы." }
          ]
        },
        {
          subtitle: "Глаголы без предлога (прямое управление)",
          explanation: "Некоторые глаголы управляют падежом напрямую, без предлога. Это часто отличается от русского.",
          examples: [
            { czech: "pomáhat + dativ (помогать кому)", russian: "Pomáhám mamince. — Я помогаю маме." },
            { czech: "rozumět + dativ (понимать что)", russian: "Rozumím česky. — Я понимаю по-чешски." },
            { czech: "věřit + dativ (верить кому)", russian: "Věřím ti. — Я тебе верю." },
            { czech: "učit se + akuzativ (учить что)", russian: "Učím se češtinu. — Я учу чешский." },
            { czech: "potřebovat + akuzativ (нуждаться в)", russian: "Potřebuji pomoc. — Мне нужна помощь." },
            { czech: "hledat + akuzativ (искать что)", russian: "Hledám práci. — Я ищу работу." }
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
          subtitle: "Чередование ů/ú → o при склонении",
          explanation: "Долгие гласные ů (dům, kůň, sůl) часто сокращаются до o в косвенных падежах.",
          examples: [
            { czech: "dům → v domě (не v důmě!)", russian: "дом → в доме" },
            { czech: "kůň → na koni (не na kůni!)", russian: "конь → на коне" },
            { czech: "sůl → bez soli", russian: "соль → без соли" },
            { czech: "stůl → na stole", russian: "стол → на столе" },
            { czech: "dvůr → na dvoře", russian: "двор → на дворе" },
            { czech: "vůz → ve voze", russian: "воз/вагон → в вагоне" }
          ]
        },
        {
          subtitle: "Чередование e → ∅ (беглое e)",
          explanation: "В некоторых словах гласная e выпадает при склонении. Это похоже на русское беглое о/е (день → дня).",
          examples: [
            { czech: "den → dne (genitiv)", russian: "день → дня" },
            { czech: "pes → psa (genitiv)", russian: "пёс → пса" },
            { czech: "sen → snu (genitiv)", russian: "сон → сна" },
            { czech: "oheň → ohně (genitiv)", russian: "огонь → огня" },
            { czech: "chlapec → chlapce (genitiv)", russian: "мальчик → мальчика" },
            { czech: "otec → otce (genitiv)", russian: "отец → отца" }
          ]
        },
        {
          subtitle: "Чередование согласных перед -ě/-i",
          explanation: "Перед окончаниями -ě и -i твёрдые согласные смягчаются: k→c, h→z, ch→š, r→ř, d→ď, t→ť, n→ň.",
          examples: [
            { czech: "ruka → v ruce (k → c)", russian: "рука → в руке" },
            { czech: "noha → na noze (h → z)", russian: "нога → на ноге" },
            { czech: "moucha → o mouše (ch → š)", russian: "муха → о мухе" },
            { czech: "Praha → v Praze (h → z)", russian: "Прага → в Праге" },
            { czech: "matka → matce (k → c, dativ)", russian: "мать → матери" },
            { czech: "holka → o holce (k → c)", russian: "девушка → о девушке" }
          ]
        },
        {
          subtitle: "Неправильные формы множественного числа",
          explanation: "Некоторые существительные имеют нерегулярные формы множественного числа. Их нужно запоминать отдельно.",
          examples: [
            { czech: "dítě → děti", russian: "ребёнок → дети" },
            { czech: "člověk → lidé", russian: "человек → люди" },
            { czech: "rok → roky/léta", russian: "год → годы/лета" },
            { czech: "přítel → přátelé", russian: "друг → друзья" },
            { czech: "bratr → bratři", russian: "брат → братья" },
            { czech: "oko → oči", russian: "глаз → глаза" },
            { czech: "ucho → uši", russian: "ухо → уши" }
          ]
        },
        {
          subtitle: "Мнемоника: v/na с городами и странами",
          explanation: "V + lokál для большинства мест: v Praze, v Česku, v Německu. NA + lokál для островов, полуостровов, регионов: na Moravě, na Slovensku, na Krétě. Запомните: NA = наверху (острова, горы, площади).",
          examples: [
            { czech: "v Praze, v Brně, v Ostravě", russian: "в Праге, в Брно, в Остраве (города)" },
            { czech: "v Česku, v Německu, v Rusku", russian: "в Чехии, в Германии, в России (страны)" },
            { czech: "na Moravě, na Slovensku", russian: "на Моравии, на Словакии (регионы)" },
            { czech: "na Krétě, na Kypru, na Maltě", russian: "на Крите, на Кипре, на Мальте (острова)" },
            { czech: "na náměstí, na nádraží, na poště", russian: "на площади, на вокзале, на почте" }
          ]
        }
      ]
    },
    {
      id: "future_perfective",
      title: "Будущее время совершенных глаголов",
      description: "В чешском языке будущее время образуется по-разному для совершенных и несовершенных глаголов. Это одно из ключевых отличий, которое нужно понять.",
      sections: [
        {
          subtitle: "Несовершенные глаголы: budu + инфинитив",
          explanation: "Для несовершенных глаголов будущее время образуется аналитически: budu/budeš/bude/budeme/budete/budou + инфинитив. Это единственный способ.",
          examples: [
            { czech: "Budu číst knihu.", russian: "Я буду читать книгу. (číst = несов.)" },
            { czech: "Budeš vařit večeři?", russian: "Ты будешь готовить ужин? (vařit = несов.)" },
            { czech: "Budeme pracovat celý den.", russian: "Мы будем работать целый день. (pracovat = несов.)" },
            { czech: "Budou se učit česky.", russian: "Они будут учить чешский. (učit se = несов.)" }
          ]
        },
        {
          subtitle: "Совершенные глаголы: настоящее время = будущее",
          explanation: "Совершенные глаголы НЕ используют budu! Их формы настоящего времени автоматически означают будущее. Это потому что совершенное действие не может происходить прямо сейчас — оно всегда завершится в будущем.",
          examples: [
            { czech: "Přečtu tu knihu. (не: Budu přečíst!)", russian: "Я прочитаю эту книгу. (přečíst = сов.)" },
            { czech: "Napíšu ti e-mail.", russian: "Я напишу тебе e-mail. (napsat = сов.)" },
            { czech: "Koupím nové auto.", russian: "Я куплю новую машину. (koupit = сов.)" },
            { czech: "Zavoláme ti zítra.", russian: "Мы позвоним тебе завтра. (zavolat = сов.)" },
            { czech: "Přijdete na večeři?", russian: "Вы придёте на ужин? (přijít = сов.)" },
            { czech: "Udělám to hned.", russian: "Я сделаю это сразу. (udělat = сов.)" }
          ]
        },
        {
          subtitle: "Сравнение: несовершенный vs. совершенный",
          explanation: "Сравните пары глаголов. Несовершенный = budu + инф. Совершенный = форма настоящего времени.",
          examples: [
            { czech: "Budu psát dopis. / Napíšu dopis.", russian: "Буду писать письмо. / Напишу письмо." },
            { czech: "Budu číst. / Přečtu to.", russian: "Буду читать. / Прочитаю это." },
            { czech: "Budu vařit. / Uvařím oběd.", russian: "Буду готовить. / Приготовлю обед." },
            { czech: "Budu se učit. / Naučím se to.", russian: "Буду учить. / Выучу это." },
            { czech: "Budu kupovat. / Koupím to.", russian: "Буду покупать. / Куплю это." },
            { czech: "Budu platit. / Zaplatím.", russian: "Буду платить. / Заплачу." }
          ]
        },
        {
          subtitle: "Типичная ошибка: budu + совершенный глагол",
          explanation: "НИКОГДА не говорите 'budu napsat', 'budu koupit', 'budu přijít'. Это грубая ошибка. Совершенный глагол сам выражает будущее.",
          examples: [
            { czech: "ŠPATNĚ: Budu napsat dopis.", russian: "SPRÁVNĚ: Napíšu dopis. (Я напишу письмо.)" },
            { czech: "ŠPATNĚ: Budu koupit auto.", russian: "SPRÁVNĚ: Koupím auto. (Я куплю машину.)" },
            { czech: "ŠPATNĚ: Budu přijít zítra.", russian: "SPRÁVNĚ: Přijdu zítra. (Я приду завтра.)" },
            { czech: "ŠPATNĚ: Budu zaplatit.", russian: "SPRÁVNĚ: Zaplatím. (Я заплачу.)" }
          ]
        }
      ]
    },
    {
      id: "relative_clauses",
      title: "Относительные предложения с který",
      description: "На уровне A2 нужно уметь строить сложные предложения с 'который/которая/которое'. Местоимение který склоняется по роду, числу и падежу.",
      sections: [
        {
          subtitle: "Склонение který по родам (nominativ)",
          explanation: "Který согласуется с существительным, к которому относится, по роду и числу. В nominativ: který (муж.), která (жен.), které (ср.), kteří/které/která (мн.ч.).",
          examples: [
            { czech: "Muž, který tam stojí, je můj bratr.", russian: "Мужчина, который там стоит, — мой брат." },
            { czech: "Žena, která vaří, je moje matka.", russian: "Женщина, которая готовит, — моя мать." },
            { czech: "Dítě, které si hraje, je můj syn.", russian: "Ребёнок, который играет, — мой сын." },
            { czech: "Lidé, kteří tu bydlí, jsou milí.", russian: "Люди, которые тут живут, милые." }
          ]
        },
        {
          subtitle: "Který в разных падежах",
          explanation: "Падеж který определяется его ролью в придаточном предложении, а не в главном. Склоняется как прилагательное tvrdý.",
          examples: [
            { czech: "Kniha, kterou čtu, je zajímavá. (akuz.)", russian: "Книга, которую я читаю, интересная." },
            { czech: "Kamarád, kterému jsem volal, nepřišel. (dat.)", russian: "Друг, которому я звонил, не пришёл." },
            { czech: "Dům, ve kterém bydlím, je starý. (lok.)", russian: "Дом, в котором я живу, старый." },
            { czech: "Kolega, se kterým pracuji, je z Brna. (instr.)", russian: "Коллега, с которым я работаю, из Брно." },
            { czech: "Město, ze kterého pocházím, je malé. (gen.)", russian: "Город, из которого я родом, маленький." }
          ]
        },
        {
          subtitle: "Таблица склонения který",
          explanation: "Муж.ед.: který/kterého/kterému/kterého(který)/kterém/kterým. Жен.ед.: která/které/které/kterou/které/kterou. Ср.ед.: které/kterého/kterému/které/kterém/kterým.",
          conjugation: {
            "nominativ": "který / která / které / kteří",
            "genitiv": "kterého / které / kterého / kterých",
            "dativ": "kterému / které / kterému / kterým",
            "akuzativ": "kterého(který) / kterou / které / které",
            "lokál": "kterém / které / kterém / kterých",
            "instrumentál": "kterým / kterou / kterým / kterými"
          }
        },
        {
          subtitle: "Практические примеры для экзамена",
          explanation: "На экзамене A2 достаточно уметь использовать který в nominativ и akuzativ. Остальные падежи — бонус.",
          examples: [
            { czech: "Mám kamaráda, který mluví česky.", russian: "У меня есть друг, который говорит по-чешски." },
            { czech: "To je restaurace, kterou doporučuji.", russian: "Это ресторан, который я рекомендую." },
            { czech: "Hledám obchod, který prodává elektroniku.", russian: "Ищу магазин, который продаёт электронику." },
            { czech: "Bydlím v bytě, který má dva pokoje.", russian: "Я живу в квартире, в которой две комнаты." },
            { czech: "Čtu knihu, která je velmi zajímavá.", russian: "Я читаю книгу, которая очень интересная." }
          ]
        }
      ]
    },
    {
      id: "listening_prep",
      title: "Подготовка к аудированию (poslech)",
      description: "На экзамене A2 для ПМЖ есть часть на аудирование. Здесь собраны типичные задания с текстами и вопросами для самопроверки.",
      sections: [
        {
          subtitle: "Объявление на вокзале",
          explanation: "Текст: 'Pozor, prosím! Vlak číslo 354 směr Brno odjíždí z koleje číslo tři za pět minut. Vlak staví v Pardubicích a v Blansku. Prosíme cestující, aby nastoupili do vlaku. Děkujeme.' Вопросы:",
          examples: [
            { czech: "1. Kam jede vlak?", russian: "Ответ: Do Brna. (В Брно)" },
            { czech: "2. Z které koleje odjíždí?", russian: "Ответ: Z koleje číslo tři. (С третьего пути)" },
            { czech: "3. Za kolik minut odjíždí?", russian: "Ответ: Za pět minut. (Через пять минут)" },
            { czech: "4. Kde vlak staví?", russian: "Ответ: V Pardubicích a v Blansku." }
          ]
        },
        {
          subtitle: "Разговор в магазине",
          explanation: "Текст: 'A: Dobrý den, hledám zimní bundu. B: Jakou velikost nosíte? A: Velikost L. B: Máme tuto černou a tuto modrou. A: Kolik stojí ta černá? B: Dva tisíce korun. Dnes máme slevu dvacet procent. A: Tak si vezmu tu černou. Mohu platit kartou? B: Ano, samozřejmě.' Вопросы:",
          examples: [
            { czech: "1. Co zákazník hledá?", russian: "Ответ: Zimní bundu. (Зимнюю куртку)" },
            { czech: "2. Jakou má velikost?", russian: "Ответ: Velikost L." },
            { czech: "3. Kolik stojí černá bunda?", russian: "Ответ: Dva tisíce korun (со скидкой 20% = 1600 Kč)." },
            { czech: "4. Jak chce zaplatit?", russian: "Ответ: Kartou. (Картой)" }
          ]
        },
        {
          subtitle: "Сообщение на автоответчике",
          explanation: "Текст: 'Dobrý den, tady ordinace doktora Nováka. Dnes je ordinace zavřena. Ordinační hodiny jsou pondělí až pátek od osmi do dvanácti a od třinácti do šestnácti hodin. V případě naléhavého případu volejte číslo 155. Děkujeme.' Вопросы:",
          examples: [
            { czech: "1. Čí je to ordinace?", russian: "Ответ: Doktora Nováka. (Доктора Новака)" },
            { czech: "2. Kdy je ordinace otevřena?", russian: "Ответ: Pondělí až pátek, 8–12 a 13–16." },
            { czech: "3. Jaké číslo volat v naléhavém případě?", russian: "Ответ: 155." }
          ]
        },
        {
          subtitle: "Прогноз погоды",
          explanation: "Текст: 'Dnes bude oblačno až zataženo. Ráno teploty kolem pěti stupňů. Odpoledne až deset stupňů. Večer se očekává déšť. Zítra bude slunečno s teplotami kolem patnácti stupňů. Vítr slabý až mírný.' Вопросы:",
          examples: [
            { czech: "1. Jaké bude dnes počasí?", russian: "Ответ: Oblačno až zataženo, večer déšť." },
            { czech: "2. Kolik stupňů bude ráno?", russian: "Ответ: Kolem pěti stupňů. (Около пяти градусов)" },
            { czech: "3. Jaké bude počasí zítra?", russian: "Ответ: Slunečno, kolem patnácti stupňů." }
          ]
        },
        {
          subtitle: "Объявление в аэропорту",
          explanation: "Текст: 'Pozor, prosím. Let číslo OK 456 do Londýna je zpožděný o jednu hodinu. Nový čas odletu je sedmnáct třicet. Cestující se mohou obrátit na informační přepážku v hale B. Omlouváme se za komplikace.' Вопросы:",
          examples: [
            { czech: "1. Kam letí letadlo?", russian: "Ответ: Do Londýna. (В Лондон)" },
            { czech: "2. O kolik je let zpožděný?", russian: "Ответ: O jednu hodinu. (На один час)" },
            { czech: "3. Jaký je nový čas odletu?", russian: "Ответ: 17:30." },
            { czech: "4. Kde dostanou informace?", russian: "Ответ: Na informační přepážce v hale B." }
          ]
        }
      ]
    },
    {
      id: "russian_mistakes",
      title: "Типичные ошибки русскоговорящих",
      description: "Русский и чешский — родственные языки, но именно это сходство порождает ошибки. Здесь собраны самые частые ловушки.",
      sections: [
        {
          subtitle: "Глагол-связка jsem обязателен",
          explanation: "В русском 'Я студент' — без глагола. В чешском глагол-связка jsem обязателен: Jsem student.",
          examples: [
            { czech: "Jsem student.", russian: "Я студент." },
            { czech: "Jsem z Ruska.", russian: "Я из России." },
            { czech: "Je to daleko.", russian: "Это далеко." },
            { czech: "Jsou tady tři lidé.", russian: "Здесь три человека." },
            { czech: "To je můj bratr.", russian: "Это мой брат." }
          ]
        },
        {
          subtitle: "Mám vs. Jsem: иметь vs. быть",
          explanation: "Русское 'У меня есть' = чешское Mám (иметь), НЕ Jsem.",
          examples: [
            { czech: "Mám auto. (не: Jsem auto)", russian: "У меня есть машина." },
            { czech: "Mám hlad.", russian: "Я голоден. (дословно: имею голод)" },
            { czech: "Mám žízeň.", russian: "Я хочу пить. (дословно: имею жажду)" },
            { czech: "Mám čas.", russian: "У меня есть время." },
            { czech: "Mám pravdu.", russian: "Я прав. (дословно: имею правду)" },
            { czech: "Mám rád/ráda Česko.", russian: "Мне нравится Чехия." }
          ]
        },
        {
          subtitle: "Свой → svůj/svá/své",
          explanation: "В чешском svůj используется ТОЛЬКО когда подлежащее и притяжательное местоимение относятся к одному лицу.",
          examples: [
            { czech: "Vidím svého bratra. (я вижу СВОЕГО)", russian: "Подлежащее = я, брат = мой → svůj" },
            { czech: "Vidím jeho bratra. (я вижу ЕГО)", russian: "Подлежащее = я, брат = его → jeho (не svůj!)" },
            { czech: "Petr miluje svou ženu.", russian: "Петр любит свою жену. (свою = Петрову)" },
            { czech: "Petr miluje jeho ženu.", russian: "Петр любит его жену. (его = чужую)" }
          ]
        },
        {
          subtitle: "Ложные параллели в управлении",
          explanation: "Многие глаголы в чешском требуют другого падежа или предлога, чем в русском.",
          examples: [
            { czech: "Ptám se NA cestu. (не: o cestu)", russian: "Я спрашиваю О дороге. (рус. О + предл., чеш. NA + вин.)" },
            { czech: "Zavolám TI. (не: k tobě)", russian: "Я позвоню ТЕБЕ. (чеш. дат. без предлога)" },
            { czech: "Čekám NA autobus.", russian: "Я жду автобус. (рус. вин. без предлога, чеш. NA + вин.)" },
            { czech: "Směji se JEMU. (не: nad ním)", russian: "Я смеюсь над ним. (рус. над + тв., чеш. дат.)" }
          ]
        },
        {
          subtitle: "Путаница похожих слов",
          explanation: "Слова, которые звучат по-русски, но означают другое в чешском.",
          examples: [
            { czech: "rod = род/семья, rok = год", russian: "Не путайте! Kolik je vám let? — Сколько вам лет?" },
            { czech: "život = жизнь (не живот!), břicho = живот", russian: "Mám krásný život. = У меня красивая жизнь." },
            { czech: "pozor = внимание (не позор!), hanba = позор", russian: "Pozor! = Внимание!" },
            { czech: "čerstvý = свежий (не чёрствый!), tvrdý = чёрствый", russian: "Čerstvý chléb = свежий хлеб." },
            { czech: "ovoce = фрукты, ovce = овца", russian: "Не путайте ovoce (фрукты) и ovce (овца)!" },
            { czech: "chytrý = умный (не хитрый!), lstivý = хитрый", russian: "Chytrý student = умный студент." }
          ]
        }
      ]
    },
    {
      id: "exam_cliches",
      title: "Разговорные клише для экзамена",
      description: "Универсальные фразы-связки для структурирования монолога и диалога на устной части экзамена A2.",
      sections: [
        {
          subtitle: "Начало монолога",
          explanation: "Как начать рассказ на любую тему.",
          examples: [
            { czech: "Chtěl/Chtěla bych mluvit o...", russian: "Я бы хотел(а) рассказать о..." },
            { czech: "Rád/Ráda bych řekl/řekla něco o...", russian: "Я бы с удовольствием сказал(а) кое-что о..." },
            { czech: "Toto téma je pro mě zajímavé, protože...", russian: "Эта тема для меня интересна, потому что..." },
            { czech: "Začnu tím, že...", russian: "Начну с того, что..." },
            { czech: "Nejdřív bych chtěl/chtěla říct, že...", russian: "Сначала я бы хотел(а) сказать, что..." }
          ]
        },
        {
          subtitle: "Структурирование речи",
          explanation: "Фразы для логического построения монолога. Экзаменатор оценивает связность речи.",
          examples: [
            { czech: "Za prvé... za druhé... za třetí...", russian: "Во-первых... во-вторых... в-третьих..." },
            { czech: "Na jedné straně... na druhé straně...", russian: "С одной стороны... с другой стороны..." },
            { czech: "Kromě toho...", russian: "Кроме того..." },
            { czech: "Například...", russian: "Например..." },
            { czech: "Také bych chtěl/chtěla dodat, že...", russian: "Также я бы хотел(а) добавить, что..." },
            { czech: "Co se týče... (+ genitiv)", russian: "Что касается..." },
            { czech: "Pokud jde o... (+ akuzativ)", russian: "Если речь идёт о..." }
          ]
        },
        {
          subtitle: "Выражение мнения",
          explanation: "На экзамене часто просят высказать своё мнение.",
          examples: [
            { czech: "Myslím si, že...", russian: "Я думаю, что..." },
            { czech: "Podle mého názoru...", russian: "По моему мнению..." },
            { czech: "Jsem přesvědčen/přesvědčena, že...", russian: "Я убеждён(а), что..." },
            { czech: "Souhlasím s tím, že...", russian: "Я согласен с тем, что..." },
            { czech: "Nesouhlasím, protože...", russian: "Я не согласен, потому что..." },
            { czech: "Mám pocit, že...", russian: "У меня ощущение, что..." }
          ]
        },
        {
          subtitle: "Завершение монолога",
          explanation: "Как красиво закончить рассказ.",
          examples: [
            { czech: "Shrnuto a podtrženo...", russian: "Подводя итог..." },
            { czech: "Celkově si myslím, že...", russian: "В целом я думаю, что..." },
            { czech: "Na závěr bych chtěl/chtěla říct...", russian: "В заключение я бы хотел(а) сказать..." },
            { czech: "To je vše, co jsem chtěl/chtěla říct.", russian: "Это всё, что я хотел(а) сказать." },
            { czech: "Děkuji za pozornost.", russian: "Спасибо за внимание." }
          ]
        },
        {
          subtitle: "Когда не понимаете или не знаете",
          explanation: "На экзамене можно переспросить. Лучше переспросить, чем молчать.",
          examples: [
            { czech: "Promiňte, nerozuměl/nerozuměla jsem. Můžete to zopakovat?", russian: "Извините, я не понял(а). Можете повторить?" },
            { czech: "Můžete mluvit pomaleji, prosím?", russian: "Можете говорить медленнее, пожалуйста?" },
            { czech: "Co znamená slovo '...'?", russian: "Что означает слово '...'?" },
            { czech: "Jak se řekne '...' česky?", russian: "Как сказать '...' по-чешски?" },
            { czech: "Nevím přesně, ale myslím, že...", russian: "Я не знаю точно, но думаю, что..." },
            { czech: "Omlouvám se, ale nerozumím otázce.", russian: "Извините, но я не понимаю вопрос." }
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
            { czech: "Jméno = имя", russian: "Пример: Pavel" },
            { czech: "Příjmení = фамилия", russian: "Пример: Novák" },
            { czech: "Datum narození = дата рождения", russian: "Пример: 15. 3. 1990" },
            { czech: "Místo narození = место рождения", russian: "Пример: Moskva, Rusko" },
            { czech: "Státní příslušnost = гражданство", russian: "Пример: ruská" },
            { czech: "Rodné číslo = личный номер", russian: "Пример: 900315/1234" },
            { czech: "Adresa trvalého bydliště = адрес постоянного проживания", russian: "Пример: Vinohradská 12, Praha 2, 120 00" },
            { czech: "Telefon / Kontaktní telefon = телефон", russian: "Пример: +420 123 456 789" }
          ]
        },
        {
          subtitle: "Поля для регистрации у врача",
          explanation: "При первом визите к врачу нужно заполнить registrační formulář.",
          examples: [
            { czech: "Zdravotní pojišťovna = мед. страховая компания", russian: "Пример: VZP (Všeobecná zdravotní pojišťovna)" },
            { czech: "Číslo pojištěnce = номер страхового полиса", russian: "Пример: 1234567890" },
            { czech: "Alergie = аллергии", russian: "Пример: penicilin, pyl (пенициллин, пыльца)" },
            { czech: "Užívané léky = принимаемые лекарства", russian: "Пример: žádné / Ibuprofen" },
            { czech: "Krevní skupina = группа крови", russian: "Пример: A+ / 0- / B+" },
            { czech: "Praktický lékař = терапевт", russian: "Пример: MUDr. Jan Novák" },
            { czech: "Podpis pacienta = подпись пациента", russian: "Подпишитесь от руки" }
          ]
        },
        {
          subtitle: "Поля договора аренды (nájemní smlouva)",
          explanation: "При аренде квартиры подписывается nájemní smlouva (договор аренды).",
          examples: [
            { czech: "Pronajímatel = арендодатель", russian: "Тот, кто сдаёт квартиру" },
            { czech: "Nájemce = арендатор", russian: "Тот, кто снимает квартиру" },
            { czech: "Předmět nájmu = предмет аренды", russian: "Пример: byt 2+1, Vinohradská 12, Praha 2" },
            { czech: "Výše nájemného = размер арендной платы", russian: "Пример: 15 000 Kč měsíčně" },
            { czech: "Záloha na služby = залог за услуги", russian: "Пример: 3 000 Kč měsíčně" },
            { czech: "Kauce / Jistota = залог", russian: "Пример: 30 000 Kč (обычно 2 месяца)" },
            { czech: "Doba nájmu = срок аренды", russian: "Пример: na dobu neurčitou (бессрочно)" },
            { czech: "Datum a podpis = дата и подпись", russian: "Пример: V Praze dne 1. 4. 2026" }
          ]
        },
        {
          subtitle: "Заявление на ПМЖ (žádost o trvalý pobyt)",
          explanation: "Основные поля заявления на постоянное место жительства.",
          examples: [
            { czech: "Účel pobytu = цель пребывания", russian: "Пример: trvalý pobyt (постоянное проживание)" },
            { czech: "Datum vstupu na území ČR = дата въезда в ЧР", russian: "Пример: 15. 6. 2021" },
            { czech: "Typ povolení k pobytu = тип разрешения", russian: "Пример: dlouhodobý pobyt (долгосрочное)" },
            { czech: "Zaměstnavatel = работодатель", russian: "Пример: ABC s.r.o., Praha" },
            { czech: "Přílohy = приложения (документы)", russian: "Пример: pas, potvrzení o ubytování, výpis z rejstříku trestů" },
            { czech: "Místo a datum podání = место и дата подачи", russian: "Пример: Praha, 10. 4. 2026" }
          ]
        }
      ]
    },
    {
      id: "adjective_formation",
      title: "Образование прилагательных от существительных",
      description: "Зная существительное, можно образовать прилагательное по регулярным суффиксам. Это расширяет словарный запас и помогает описывать предметы на экзамене.",
      sections: [
        {
          subtitle: "Суффикс -ový/-ová/-ové (материал, принадлежность)",
          explanation: "Самый частый суффикс. Используется для обозначения материала, из которого сделан предмет, или принадлежности к чему-то.",
          examples: [
            { czech: "kov → kovový (металлический)", russian: "kovový stůl — металлический стол" },
            { czech: "sklo → skleněný (стеклянный)", russian: "skleněná váza — стеклянная ваза" },
            { czech: "bavlna → bavlněný (хлопковый)", russian: "bavlněné tričko — хлопковая футболка" },
            { czech: "kůže → kožený (кожаный)", russian: "kožená bunda — кожаная куртка" },
            { czech: "papír → papírový (бумажный)", russian: "papírový sáček — бумажный пакет" },
            { czech: "plast → plastový (пластиковый)", russian: "plastová láhev — пластиковая бутылка" }
          ]
        },
        {
          subtitle: "Суффикс -ný/-ná/-né (свойство, качество)",
          explanation: "Используется для обозначения свойства или качества, связанного с существительным.",
          examples: [
            { czech: "slunce → slunečný (солнечный)", russian: "slunečný den — солнечный день" },
            { czech: "oblak → oblačný (облачный)", russian: "oblačné počasí — облачная погода" },
            { czech: "voda → vodní (водный)", russian: "vodní sport — водный спорт" },
            { czech: "zima → zimní (зимний)", russian: "zimní bunda — зимняя куртка" },
            { czech: "léto → letní (летний)", russian: "letní dovolená — летний отпуск" },
            { czech: "jaro → jarní (весенний)", russian: "jarní květiny — весенние цветы" }
          ]
        },
        {
          subtitle: "Суффикс -ský/-ská/-ské (происхождение, стиль)",
          explanation: "Используется для обозначения происхождения (страна, город) или стиля/направления.",
          examples: [
            { czech: "Česko → český (чешский)", russian: "český jazyk — чешский язык" },
            { czech: "Rusko → ruský (русский)", russian: "ruská kuchyně — русская кухня" },
            { czech: "Praha → pražský (пражский)", russian: "pražský hrad — Пражский Град" },
            { czech: "město → městský (городской)", russian: "městská doprava — городской транспорт" },
            { czech: "dětství → dětský (детский)", russian: "dětský pokoj — детская комната" },
            { czech: "student → studentský (студенческий)", russian: "studentský průkaz — студенческий билет" }
          ]
        },
        {
          subtitle: "Суффикс -ní (отглагольные и тематические)",
          explanation: "Мягкие прилагательные на -ní часто образуются от глаголов или обозначают тематическую принадлежность. Склоняются по мягкому типу (jarní).",
          examples: [
            { czech: "ráno → ranní (утренний)", russian: "ranní káva — утренний кофе" },
            { czech: "večer → večerní (вечерний)", russian: "večerní procházka — вечерняя прогулка" },
            { czech: "den → denní (дневной)", russian: "denní menu — дневное меню" },
            { czech: "domov → domácí (домашний)", russian: "domácí jídlo — домашняя еда" },
            { czech: "zdraví → zdravotní (медицинский)", russian: "zdravotní pojištění — медицинская страховка" },
            { czech: "práce → pracovní (рабочий)", russian: "pracovní doba — рабочее время" }
          ]
        }
      ]
    },
    {
      id: "adverbs",
      title: "Образование наречий",
      description: "Наречия образуются от прилагательных по регулярным правилам. Зная прилагательное, можно легко образовать наречие.",
      sections: [
        {
          subtitle: "Твёрдые прилагательные: -ý → -ě/-e",
          explanation: "Прилагательные с окончанием -ý образуют наречия заменой на -ě или -e. После k, h, ch, r используется -e.",
          examples: [
            { czech: "dobrý → dobře (хорошо)", russian: "To je dobře. — Это хорошо." },
            { czech: "špatný → špatně (плохо)", russian: "Cítím se špatně. — Я чувствую себя плохо." },
            { czech: "rychlý → rychle (быстро)", russian: "Mluví rychle. — Он говорит быстро." },
            { czech: "pomalý → pomalu (медленно)", russian: "Mluvte pomalu. — Говорите медленно." },
            { czech: "krásný → krásně (красиво)", russian: "Dnes je krásně. — Сегодня красиво." },
            { czech: "tichý → tiše (тихо)", russian: "Mluvte tiše. — Говорите тихо." },
            { czech: "hlasitý → hlasitě (громко)", russian: "Mluví hlasitě. — Он говорит громко." }
          ]
        },
        {
          subtitle: "Мягкие прилагательные: -í → -ě/-e",
          explanation: "Прилагательные с окончанием -í (мягкий тип) образуют наречия на -ě или -e.",
          examples: [
            { czech: "jarní → jarně (по-весеннему)", russian: "Используется редко, чаще описательно." },
            { czech: "denní → denně (ежедневно)", russian: "Cvičím denně. — Я занимаюсь ежедневно." },
            { czech: "osobní → osobně (лично)", russian: "Přijďte osobně. — Приходите лично." }
          ]
        },
        {
          subtitle: "Неправильные наречия",
          explanation: "Некоторые наречия образуются нерегулярно. Их нужно запоминать отдельно.",
          examples: [
            { czech: "dobrý → dobře (но: dobrý → dobře)", russian: "хороший → хорошо" },
            { czech: "dlouhý → dlouho (долго)", russian: "Čekal jsem dlouho. — Я ждал долго." },
            { czech: "daleký → daleko (далеко)", russian: "Je to daleko. — Это далеко." },
            { czech: "blízký → blízko (близко)", russian: "Bydlím blízko. — Я живу близко." },
            { czech: "vysoký → vysoko (высоко)", russian: "Letadlo letí vysoko. — Самолёт летит высоко." },
            { czech: "hluboký → hluboko (глубоко)", russian: "Řeka je hluboko. — Река глубокая." },
            { czech: "rád → rád/ráda (охотно, с удовольствием)", russian: "Rád čtu. — Я люблю читать." }
          ]
        },
        {
          subtitle: "Степени сравнения наречий",
          explanation: "Наречия, как и прилагательные, имеют сравнительную и превосходную степень.",
          examples: [
            { czech: "rychle → rychleji → nejrychleji", russian: "быстро → быстрее → быстрее всего" },
            { czech: "pomalu → pomaleji → nejpomaleji", russian: "медленно → медленнее → медленнее всего" },
            { czech: "dobře → lépe → nejlépe", russian: "хорошо → лучше → лучше всего (неправ.)" },
            { czech: "špatně → hůře → nejhůře", russian: "плохо → хуже → хуже всего (неправ.)" },
            { czech: "daleko → dále/dál → nejdále/nejdál", russian: "далеко → дальше → дальше всего" },
            { czech: "blízko → blíže/blíž → nejblíže/nejblíž", russian: "близко → ближе → ближе всего" }
          ]
        }
      ]
    },
    {
      id: "ten_ta_to",
      title: "Склонение ten/ta/to (тот/та/то)",
      description: "Указательное местоимение ten/ta/to — одно из самых частых слов в чешском. Его формы используются как артикль, указательное слово и для ссылки на уже упомянутое.",
      sections: [
        {
          subtitle: "Таблица склонения: мужской род (ten)",
          explanation: "Мужской род, одушевлённый и неодушевлённый. Akuzativ различается: одуш. = toho, неодуш. = ten.",
          conjugation: {
            "nominativ": "ten",
            "genitiv": "toho",
            "dativ": "tomu",
            "akuzativ (одуш.)": "toho",
            "akuzativ (неодуш.)": "ten",
            "lokál": "tom",
            "instrumentál": "tím"
          }
        },
        {
          subtitle: "Таблица склонения: женский род (ta)",
          explanation: "Женский род. Обратите внимание на формы tu (akuzativ) и tou (instrumentál).",
          conjugation: {
            "nominativ": "ta",
            "genitiv": "té",
            "dativ": "té",
            "akuzativ": "tu",
            "lokál": "té",
            "instrumentál": "tou"
          }
        },
        {
          subtitle: "Таблица склонения: средний род (to)",
          explanation: "Средний род. Формы совпадают с мужским родом во всех падежах, кроме nominativ и akuzativ.",
          conjugation: {
            "nominativ": "to",
            "genitiv": "toho",
            "dativ": "tomu",
            "akuzativ": "to",
            "lokál": "tom",
            "instrumentál": "tím"
          }
        },
        {
          subtitle: "Множественное число (ti/ty/ta)",
          explanation: "Во множественном числе: ti (муж. одуш.), ty (муж. неодуш. + жен.), ta (средний). Остальные формы одинаковы.",
          conjugation: {
            "nominativ": "ti / ty / ta",
            "genitiv": "těch",
            "dativ": "těm",
            "akuzativ": "ty / ty / ta",
            "lokál": "těch",
            "instrumentál": "těmi"
          }
        },
        {
          subtitle: "Примеры использования",
          explanation: "Ten/ta/to используется как указательное местоимение ('тот'), как определённый артикль и для ссылки на уже упомянутое.",
          examples: [
            { czech: "Ten muž je můj soused.", russian: "Тот мужчина — мой сосед." },
            { czech: "Znáš tu ženu?", russian: "Ты знаешь ту женщину? (tu = akuz. жен.)" },
            { czech: "Dej mi to.", russian: "Дай мне это. (to = akuz. ср.)" },
            { czech: "Mluvil jsem s tím mužem.", russian: "Я говорил с тем мужчиной. (tím = instr.)" },
            { czech: "Bydlím v tom domě.", russian: "Я живу в том доме. (tom = lokál)" },
            { czech: "Šel jsem k té ženě.", russian: "Я подошёл к той женщине. (té = dativ)" },
            { czech: "Bez toho to nejde.", russian: "Без этого не получится. (toho = genitiv)" }
          ]
        }
      ]
    },
    {
      id: "exam_criteria",
      title: "Критерии оценки и структура экзамена",
      description: "Информация о структуре экзамена A2 для ПМЖ, критериях оценки и минимальных требованиях для сдачи. Знание этого поможет правильно распределить время и усилия.",
      sections: [
        {
          subtitle: "Структура экзамена A2 для ПМЖ",
          explanation: "Экзамен состоит из 4 частей: чтение (čtení), письмо (psaní), аудирование (poslech) и говорение (mluvení). Каждая часть оценивается отдельно.",
          examples: [
            { czech: "1. Čtení (чтение) — 30 minut", russian: "Чтение текстов и ответы на вопросы. 4 задания." },
            { czech: "2. Psaní (письмо) — 30 minut", russian: "Написание короткого текста (70–80 слов). 1 задание." },
            { czech: "3. Poslech (аудирование) — 25 minut", russian: "Прослушивание записей и ответы. 4 задания." },
            { czech: "4. Mluvení (говорение) — 10–15 minut", russian: "Монолог + диалог с экзаменатором. 3 задания." }
          ]
        },
        {
          subtitle: "Минимум для сдачи",
          explanation: "Для получения сертификата нужно набрать минимум 60% по КАЖДОЙ части. Если хотя бы одна часть ниже 60% — экзамен не сдан.",
          examples: [
            { czech: "Čtení: минимум 60% (обычно 15 из 25 баллов)", russian: "Нужно правильно ответить на большинство вопросов по текстам." },
            { czech: "Psaní: минимум 60% (обычно 9 из 15 баллов)", russian: "Оценивается содержание, грамматика, лексика, структура." },
            { czech: "Poslech: минимум 60% (обычно 15 из 25 баллов)", russian: "Нужно понять основную информацию из записей." },
            { czech: "Mluvení: минимум 60% (обычно 9 из 15 баллов)", russian: "Оценивается беглость, грамматика, лексика, произношение." }
          ]
        },
        {
          subtitle: "Что оценивают в письменной части",
          explanation: "Экзаменатор оценивает 4 критерия: содержание (раскрыта ли тема), грамматика (правильность форм), лексика (разнообразие слов), структура (логичность, связность).",
          examples: [
            { czech: "Obsah (содержание): раскрыты ли все пункты задания?", russian: "Если задание просит написать о 3 вещах — напишите о всех трёх." },
            { czech: "Gramatika (грамматика): правильные формы слов?", russian: "Падежи, времена, согласование — основные критерии." },
            { czech: "Slovní zásoba (лексика): разнообразие слов?", russian: "Не повторяйте одни и те же слова. Используйте синонимы." },
            { czech: "Struktura (структура): логичный текст?", russian: "Вступление → основная часть → заключение. Используйте связки." }
          ]
        },
        {
          subtitle: "Что оценивают в устной части",
          explanation: "Экзаменатор оценивает: беглость речи, грамматическую правильность, словарный запас, произношение и интонацию, умение реагировать на вопросы.",
          examples: [
            { czech: "Plynulost (беглость): говорите без длинных пауз", russian: "Лучше говорить с ошибками, чем молчать. Паузы снижают оценку." },
            { czech: "Gramatika: используйте разные времена", russian: "Покажите, что умеете: настоящее, прошедшее, будущее, условное." },
            { czech: "Slovní zásoba: разнообразие слов", russian: "Не говорите только 'dobrý' — используйте 'výborný, skvělý, příjemný'." },
            { czech: "Výslovnost (произношение): ř, ž, š, č, ď, ť, ň", russian: "Произношение ř не обязательно идеальное, но háčky важны." },
            { czech: "Reakce (реакция): отвечайте на вопросы", russian: "Если не поняли — переспросите. Это лучше, чем молчать." }
          ]
        },
        {
          subtitle: "Шаблон структуры письма",
          explanation: "Каждое письмо на экзамене должно иметь чёткую структуру: обращение, вступление, основная часть, заключение, подпись.",
          examples: [
            { czech: "1. Обращение: Vážený pane / Vážená paní / Dobrý den", russian: "Формальное: Vážený pane Nováku, Неформальное: Ahoj Petře," },
            { czech: "2. Вступление: Píšu vám, protože... / Chtěl bych...", russian: "Объясните цель письма в первом предложении." },
            { czech: "3. Основная часть: раскройте все пункты задания", russian: "Каждый пункт — 1–2 предложения. Используйте связки." },
            { czech: "4. Заключение: Děkuji za odpověď. / Těším se na...", russian: "Поблагодарите или выразите ожидание ответа." },
            { czech: "5. Подпись: S pozdravem, [jméno] / S přátelským pozdravem", russian: "Формальное: S pozdravem, Неформальное: Měj se, Tvůj/Tvá..." }
          ]
        },
        {
          subtitle: "Алгоритм описания картинки (устная часть)",
          explanation: "На устной части часто просят описать картинку. Следуйте этому алгоритму из 5 шагов:",
          examples: [
            { czech: "1. Na obrázku vidím... (Что я вижу)", russian: "Опишите, что изображено: люди, место, предметы." },
            { czech: "2. Je to v/na... (Где это происходит)", russian: "Определите место: в парке, на улице, дома, в магазине." },
            { czech: "3. Jsou tam... lidé. (Кто эти люди)", russian: "Опишите людей: возраст, внешность, одежда." },
            { czech: "4. Dělají... / Asi... (Что они делают)", russian: "Опишите действия. Используйте 'asi' (наверное) если не уверены." },
            { czech: "5. Myslím, že... / Připomíná mi to... (Моё мнение)", russian: "Выскажите мнение или расскажите о похожем опыте." }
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
