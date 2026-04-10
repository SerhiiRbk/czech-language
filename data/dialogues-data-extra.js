// data/dialogues-data-extra.js — Дополнительные диалоги (weather, food, appearance, clothing, kitchen)
(function () {
  var D = {
    "weather": {
      title: "Погода и времена года",
      dialogues: [
        { id: "weather_d1", title: "Разговор о погоде на улице", lines: [
            { speaker: "A", czech: "Dnes je krásně, že?", russian: "Сегодня красиво, правда?", keywords: [{ word: "krásně", startIndex: 8, translation: "красиво", grammar: "наречие от krásný" }] },
            { speaker: "B", czech: "Ano, svítí slunce a je teplo.", russian: "Да, светит солнце и тепло.", keywords: [] },
            { speaker: "A", czech: "Jaká bude předpověď na zítra?", russian: "Какой прогноз на завтра?", keywords: [{ word: "předpověď", startIndex: 10, translation: "прогноз", grammar: "женский род, vzor píseň" }] },
            { speaker: "B", czech: "Prý bude pršet odpoledne.", russian: "Говорят, после обеда будет дождь.", keywords: [] },
            { speaker: "A", czech: "Tak si vezmu deštník.", russian: "Тогда возьму зонтик.", keywords: [{ word: "deštník", startIndex: 13, translation: "зонтик", grammar: "мужской род, vzor hrad" }] },
            { speaker: "B", czech: "Dobrý nápad. Ráno bylo ještě chladno.", russian: "Хорошая идея. Утром было ещё холодно.", keywords: [] } ] },
        { id: "weather_d2", title: "Планирование выходных", lines: [
            { speaker: "A", czech: "Co budeme dělat o víkendu?", russian: "Что будем делать на выходных?", keywords: [] },
            { speaker: "B", czech: "Záleží na počasí. Pokud bude hezky, pojedeme na výlet.", russian: "Зависит от погоды. Если будет хорошо, поедем на экскурсию.", keywords: [{ word: "počasí", startIndex: 10, translation: "погода", grammar: "средний род, vzor stavení" }] },
            { speaker: "A", czech: "A když bude pršet?", russian: "А если будет дождь?", keywords: [] },
            { speaker: "B", czech: "Tak půjdeme do kina nebo do muzea.", russian: "Тогда пойдём в кино или в музей.", keywords: [] },
            { speaker: "A", czech: "Podívám se na předpověď počasí.", russian: "Посмотрю прогноз погоды.", keywords: [] },
            { speaker: "B", czech: "V sobotu má být slunečno a kolem dvaceti stupňů.", russian: "В субботу должно быть солнечно и около двадцати градусов.", keywords: [] } ] },
        { id: "weather_d3", title: "Зимняя погода", lines: [
            { speaker: "A", czech: "Venku je hrozná zima! Kolik je stupňů?", russian: "На улице ужасный холод! Сколько градусов?", keywords: [{ word: "zima", startIndex: 17, translation: "холод, зима", grammar: "женский род, vzor žena" }] },
            { speaker: "B", czech: "Minus pět. A fouká silný vítr.", russian: "Минус пять. И дует сильный ветер.", keywords: [{ word: "fouká", startIndex: 14, translation: "дует", grammar: "foukat — 3-е лицо ед.ч." }] },
            { speaker: "A", czech: "Musím si vzít teplou bundu a čepici.", russian: "Мне нужно взять тёплую куртку и шапку.", keywords: [] },
            { speaker: "B", czech: "Nezapomeň na rukavice. Prý bude sněžit.", russian: "Не забудь перчатки. Говорят, будет снег.", keywords: [{ word: "sněžit", startIndex: 33, translation: "идти (о снеге)", grammar: "глагол, инфинитив" }] },
            { speaker: "A", czech: "Těším se na jaro. Mám dost zimy.", russian: "Жду весну. Мне хватит зимы.", keywords: [] },
            { speaker: "B", czech: "Já taky. Ale Vánoce na sněhu jsou krásné.", russian: "Я тоже. Но Рождество со снегом — красиво.", keywords: [] } ] },
        { id: "weather_d4", title: "Весенняя аллергия", lines: [
            { speaker: "A", czech: "Na jaře mám vždycky alergii.", russian: "Весной у меня всегда аллергия.", keywords: [{ word: "alergii", startIndex: 21, translation: "аллергию (akuzativ)", grammar: "alergie — женský род, vzor růže" }] },
            { speaker: "B", czech: "Na co jsi alergický?", russian: "На что у тебя аллергия?", keywords: [] },
            { speaker: "A", czech: "Na pyl. Kýchám a mám rýmu.", russian: "На пыльцу. Чихаю и у меня насморк.", keywords: [{ word: "pyl", startIndex: 3, translation: "пыльца", grammar: "мужský род, vzor hrad" }] },
            { speaker: "B", czech: "Bereš nějaké léky?", russian: "Принимаешь какие-нибудь лекарства?", keywords: [] },
            { speaker: "A", czech: "Ano, antihistaminika. Ale nepomáhají moc.", russian: "Да, антигистаминные. Но не очень помогают.", keywords: [] },
            { speaker: "B", czech: "Zkus jít k alergologovi. Mně pomohl.", russian: "Попробуй сходить к аллергологу. Мне помог.", keywords: [] } ] },
        { id: "weather_d5", title: "Летняя bouřka", lines: [
            { speaker: "A", czech: "Podívej, jaké mraky! Bude bouřka.", russian: "Посмотри, какие тучи! Будет гроза.", keywords: [{ word: "bouřka", startIndex: 26, translation: "гроза", grammar: "женský род, vzor žena" }] },
            { speaker: "B", czech: "Rychle domů! Už začíná pršet.", russian: "Быстро домой! Уже начинает идти дождь.", keywords: [] },
            { speaker: "A", czech: "Slyšíš ten hrom? A vidíš blesky?", russian: "Слышишь гром? И видишь молнии?", keywords: [{ word: "blesky", startIndex: 26, translation: "молнии", grammar: "blesk — мужský род, мн.ч." }] },
            { speaker: "B", czech: "Ano, je to blízko. Zavři okna.", russian: "Да, это близко. Закрой окна.", keywords: [] },
            { speaker: "A", czech: "Po bouřce bude zase hezky.", russian: "После грозы опять будет хорошо.", keywords: [] },
            { speaker: "B", czech: "Doufám. Zítra chci jít na kolo.", russian: "Надеюсь. Завтра хочу поехать на велосипеде.", keywords: [] } ] },
        { id: "weather_d6", title: "Осенняя погода", lines: [
            { speaker: "A", czech: "Podzim je tady. Listy padají ze stromů.", russian: "Осень пришла. Листья падают с деревьев.", keywords: [{ word: "Podzim", startIndex: 0, translation: "осень", grammar: "мужský род, vzor hrad" }] },
            { speaker: "B", czech: "Je to krásné, ale brzy bude zima.", russian: "Это красиво, но скоро будет холодно.", keywords: [] },
            { speaker: "A", czech: "Ráno je mlha a odpoledne svítí slunce.", russian: "Утром туман, а после обеда светит солнце.", keywords: [{ word: "mlha", startIndex: 8, translation: "туман", grammar: "женský род, vzor žena" }] },
            { speaker: "B", czech: "Typické podzimní počasí.", russian: "Типичная осенняя погода.", keywords: [] },
            { speaker: "A", czech: "Musím si koupit nový deštník. Starý se rozbil.", russian: "Мне нужно купить новый зонтик. Старый сломался.", keywords: [] },
            { speaker: "B", czech: "Já mám rád podzim. Rád chodím na houby.", russian: "Я люблю осень. Люблю ходить за грибами.", keywords: [{ word: "houby", startIndex: 33, translation: "грибы", grammar: "houba — женský род, мн.ч." }] } ] },
        { id: "weather_d7", title: "Прогноз на неделю", lines: [
            { speaker: "A", czech: "Díval ses na předpověď na tento týden?", russian: "Ты смотрел прогноз на эту неделю?", keywords: [] },
            { speaker: "B", czech: "Ano. V pondělí a úterý bude pršet.", russian: "Да. В понедельник и вторник будет дождь.", keywords: [] },
            { speaker: "A", czech: "A ve středu?", russian: "А в среду?", keywords: [] },
            { speaker: "B", czech: "Ve středu oblačno, ale bez deště. Kolem patnácti stupňů.", russian: "В среду облачно, но без дождя. Около пятнадцати градусов.", keywords: [] },
            { speaker: "A", czech: "A víkend?", russian: "А выходные?", keywords: [] },
            { speaker: "B", czech: "O víkendu slunečno a teplo. Až dvacet stupňů.", russian: "На выходных солнечно и тепло. До двадцати градусов.", keywords: [] } ] }
      ]
    },
    "food": {
      title: "Еда и напитки",
      dialogues: [
        { id: "food_d1", title: "В ресторане — заказ обеда", lines: [
            { speaker: "A", czech: "Dobrý den, máte volný stůl pro dva?", russian: "Добрый день, у вас есть свободный столик на двоих?", keywords: [] },
            { speaker: "B", czech: "Ano, prosím, posaďte se. Tady je jídelní lístek.", russian: "Да, пожалуйста, садитесь. Вот меню.", keywords: [{ word: "lístek", startIndex: 41, translation: "листок, меню", grammar: "мужský род, vzor hrad" }] },
            { speaker: "A", czech: "Dám si svíčkovou na smetaně s knedlíky.", russian: "Я возьму свичкову со сметаной и кнедликами.", keywords: [{ word: "svíčkovou", startIndex: 8, translation: "свичкову (akuzativ)", grammar: "svíčková — женský род" }] },
            { speaker: "B", czech: "A k pití?", russian: "А что будете пить?", keywords: [] },
            { speaker: "A", czech: "Pivo, prosím. Máte Plzeň?", russian: "Пиво, пожалуйста. У вас есть Пльзень?", keywords: [] },
            { speaker: "B", czech: "Ano, máme. Velké nebo malé?", russian: "Да, есть. Большое или маленькое?", keywords: [] } ] },
        { id: "food_d2", title: "В кафе — завтрак", lines: [
            { speaker: "A", czech: "Dobrý den, chtěla bych snídani.", russian: "Добрый день, я бы хотела завтрак.", keywords: [{ word: "snídani", startIndex: 24, translation: "завтрак (akuzativ)", grammar: "snídaně — женský род, akuzativ" }] },
            { speaker: "B", czech: "Máme anglickou snídani nebo palačinky.", russian: "У нас есть английский завтрак или блинчики.", keywords: [] },
            { speaker: "A", czech: "Dám si palačinky s ovocem a kávu s mlékem.", russian: "Я возьму блинчики с фруктами и кофе с молоком.", keywords: [] },
            { speaker: "B", czech: "Jakou kávu? Espresso, cappuccino nebo latte?", russian: "Какой кофе? Эспрессо, капучино или латте?", keywords: [] },
            { speaker: "A", czech: "Cappuccino, prosím. A sklenici vody.", russian: "Капучино, пожалуйста. И стакан воды.", keywords: [] },
            { speaker: "B", czech: "Hned to bude. Přeji dobrou chuť!", russian: "Сейчас будет. Приятного аппетита!", keywords: [] } ] },
        { id: "food_d3", title: "Заказ пиццы по телефону", lines: [
            { speaker: "A", czech: "Dobrý den, chtěl bych objednat pizzu.", russian: "Добрый день, я бы хотел заказать пиццу.", keywords: [] },
            { speaker: "B", czech: "Jakou pizzu si přejete?", russian: "Какую пиццу желаете?", keywords: [] },
            { speaker: "A", czech: "Jednu Margheritu a jednu se šunkou a žampiony.", russian: "Одну Маргариту и одну с ветчиной и шампиньонами.", keywords: [{ word: "šunkou", startIndex: 30, translation: "ветчиной (instrumentál)", grammar: "šunka — женský род, instrumentál" }] },
            { speaker: "B", czech: "Velkou nebo střední?", russian: "Большую или среднюю?", keywords: [] },
            { speaker: "A", czech: "Obě velké. Kolik to stojí?", russian: "Обе большие. Сколько это стоит?", keywords: [] },
            { speaker: "B", czech: "Tři sta padesát korun. Dovoz za třicet minut.", russian: "Триста пятьдесят крон. Доставка через тридцать минут.", keywords: [] } ] },
        { id: "food_d4", title: "Оплата в ресторане", lines: [
            { speaker: "A", czech: "Pane číšníku, účet, prosím.", russian: "Официант, счёт, пожалуйста.", keywords: [{ word: "účet", startIndex: 17, translation: "счёт", grammar: "мужský род, vzor hrad" }] },
            { speaker: "B", czech: "Samozřejmě. Dohromady to je tři sta dvacet korun.", russian: "Конечно. Всего триста двадцать крон.", keywords: [] },
            { speaker: "A", czech: "Mohu platit kartou?", russian: "Могу заплатить картой?", keywords: [] },
            { speaker: "B", czech: "Ano, přiložte kartu k terminálu.", russian: "Да, приложите карту к терминалу.", keywords: [] },
            { speaker: "A", czech: "Tady je spropitné. Bylo to výborné.", russian: "Вот чаевые. Было отлично.", keywords: [{ word: "spropitné", startIndex: 8, translation: "чаевые", grammar: "средний род, vzor stavení" }] },
            { speaker: "B", czech: "Děkuji! Přijďte zase.", russian: "Спасибо! Приходите ещё.", keywords: [] } ] },
        { id: "food_d5", title: "Диетические ограничения", lines: [
            { speaker: "A", czech: "Máte něco bez lepku?", russian: "У вас есть что-нибудь без глютена?", keywords: [{ word: "lepku", startIndex: 14, translation: "глютена (genitiv)", grammar: "lepek — мужský род, genitiv" }] },
            { speaker: "B", czech: "Ano, máme bezlepkové těstoviny a rizoto.", russian: "Да, у нас есть безглютеновые макароны и ризотто.", keywords: [] },
            { speaker: "A", czech: "A moje přítelkyně je vegetariánka.", russian: "А моя подруга вегетарианка.", keywords: [] },
            { speaker: "B", czech: "Pro ni doporučuji zeleninový salát nebo smažený sýr.", russian: "Для неё рекомендую овощной салат или жареный сыр.", keywords: [] },
            { speaker: "A", czech: "Dám si rizoto a ona salát.", russian: "Я возьму ризотто, а она салат.", keywords: [] },
            { speaker: "B", czech: "Výborná volba. A k pití?", russian: "Отличный выбор. А что будете пить?", keywords: [] } ] },
        { id: "food_d6", title: "На рынке — покупка продуктов", lines: [
            { speaker: "A", czech: "Kolik stojí kilo jablek?", russian: "Сколько стоит килограмм яблок?", keywords: [{ word: "jablek", startIndex: 18, translation: "яблок (genitiv мн.ч.)", grammar: "jablko — средний род, genitiv мн.ч." }] },
            { speaker: "B", czech: "Třicet korun za kilo.", russian: "Тридцать крон за килограмм.", keywords: [] },
            { speaker: "A", czech: "Dejte mi dvě kila. A máte čerstvé jahody?", russian: "Дайте мне два кило. А у вас есть свежая клубника?", keywords: [] },
            { speaker: "B", czech: "Ano, dnes ráno ze zahrady. Padesát korun za misku.", russian: "Да, сегодня утром из сада. Пятьдесят крон за мисочку.", keywords: [] },
            { speaker: "A", czech: "Vezmu si jednu misku. A ещё chleba.", russian: "Возьму одну мисочку. И ещё хлеб.", keywords: [] },
            { speaker: "B", czech: "Celkem sto deset korun.", russian: "Всего сто десять крон.", keywords: [] } ] },
        { id: "food_d7", title: "Рецепт от бабушки", lines: [
            { speaker: "A", czech: "Babičko, jak děláš ten výborný koláč?", russian: "Бабушка, как ты делаешь тот отличный пирог?", keywords: [{ word: "koláč", startIndex: 32, translation: "пирог", grammar: "мужský род, vzor muž" }] },
            { speaker: "B", czech: "Potřebuješ mouku, cukr, vejce, máslo a jablka.", russian: "Тебе нужна мука, сахар, яйца, масло и яблоки.", keywords: [] },
            { speaker: "A", czech: "Kolik vajec?", russian: "Сколько яиц?", keywords: [{ word: "vajec", startIndex: 6, translation: "яиц (genitiv мн.ч.)", grammar: "vejce — средний род, genitiv мн.ч." }] },
            { speaker: "B", czech: "Tři vejce. Smícháš mouku s cukrem a máslem.", russian: "Три яйца. Смешаешь муку с сахаром и маслом.", keywords: [] },
            { speaker: "A", czech: "A potom přidám jablka?", russian: "А потом добавлю яблоки?", keywords: [] },
            { speaker: "B", czech: "Ano. Pečeš třicet minut na sto osmdesát stupňů.", russian: "Да. Печёшь тридцать минут при ста восьмидесяти градусах.", keywords: [] } ] }
      ]
    },
    "appearance": {
      title: "Внешность и характер",
      dialogues: [
        { id: "app_d1", title: "Описание человека полиции", lines: [
            { speaker: "A", czech: "Můžete popsat toho muže?", russian: "Можете описать того мужчину?", keywords: [] },
            { speaker: "B", czech: "Byl vysoký, asi metr osmdesát. Měl krátké tmavé vlasy.", russian: "Он был высокий, примерно метр восемьдесят. Короткие тёмные волосы.", keywords: [] },
            { speaker: "A", czech: "Jakou měl barvu očí?", russian: "Какого цвета у него были глаза?", keywords: [] },
            { speaker: "B", czech: "Hnědé oči. Nosil brýle a měl vousy.", russian: "Карие глаза. Носил очки и у него была борода.", keywords: [{ word: "vousy", startIndex: 30, translation: "борода, усы", grammar: "vous — мужský род, мн.ч." }] },
            { speaker: "A", czech: "Co měl na sobě?", russian: "Во что он был одет?", keywords: [] },
            { speaker: "B", czech: "Černou bundu a modré džíny.", russian: "Чёрную куртку и синие джинсы.", keywords: [] } ] },
        { id: "app_d2", title: "Разговор о новом коллеге", lines: [
            { speaker: "A", czech: "Jaký je ten nový kolega?", russian: "Какой этот новый коллега?", keywords: [] },
            { speaker: "B", czech: "Je velmi příjemný a přátelský.", russian: "Он очень приятный и дружелюбный.", keywords: [{ word: "přátelský", startIndex: 20, translation: "дружелюбный", grammar: "прилагательное, tvrdý vzor" }] },
            { speaker: "A", czech: "Jak vypadá?", russian: "Как он выглядит?", keywords: [] },
            { speaker: "B", czech: "Je střední postavy, má blond vlasy a modré oči.", russian: "Среднего телосложения, светлые волосы и голубые глаза.", keywords: [] },
            { speaker: "A", czech: "Kolik mu je let?", russian: "Сколько ему лет?", keywords: [] },
            { speaker: "B", czech: "Asi třicet. Je sportovní a má smysl pro humor.", russian: "Примерно тридцать. Спортивный и с чувством юмора.", keywords: [] } ] },
        { id: "app_d3", title: "У парикмахера", lines: [
            { speaker: "A", czech: "Dobrý den, chtěla bych se objednat na střih.", russian: "Добрый день, я бы хотела записаться на стрижку.", keywords: [] },
            { speaker: "B", czech: "Jaký účes si přejete?", russian: "Какую причёску желаете?", keywords: [{ word: "účes", startIndex: 5, translation: "причёска", grammar: "мужský род, vzor hrad" }] },
            { speaker: "A", czech: "Kratší vlasy, asi po ramena.", russian: "Покороче, примерно до плеч.", keywords: [] },
            { speaker: "B", czech: "Chcete i barvení?", russian: "Хотите и покраску?", keywords: [] },
            { speaker: "A", czech: "Ano, chtěla bych světlejší barvu.", russian: "Да, я бы хотела более светлый цвет.", keywords: [] },
            { speaker: "B", czech: "Dobře. Střih a barvení bude stát osm set korun.", russian: "Хорошо. Стрижка и покраска будет стоить восемьсот крон.", keywords: [] } ] },
        { id: "app_d4", title: "Описание пропавшего ребёнка", lines: [
            { speaker: "A", czech: "Prosím, ztratil se mi syn!", russian: "Пожалуйста, у меня потерялся сын!", keywords: [] },
            { speaker: "B", czech: "Kolik mu je let? Jak vypadá?", russian: "Сколько ему лет? Как он выглядит?", keywords: [] },
            { speaker: "A", czech: "Je mu pět let. Je malý a hubený.", russian: "Ему пять лет. Он маленький и худенький.", keywords: [{ word: "hubený", startIndex: 25, translation: "худой", grammar: "прилагательное, tvrdý vzor" }] },
            { speaker: "B", czech: "Jaké má vlasy?", russian: "Какие у него волосы?", keywords: [] },
            { speaker: "A", czech: "Blond kudrnaté vlasy a modré oči.", russian: "Светлые кудрявые волосы и голубые глаза.", keywords: [{ word: "kudrnaté", startIndex: 6, translation: "кудрявые", grammar: "прилагательное, tvrdý vzor, мн.ч." }] },
            { speaker: "B", czech: "Co má na sobě?", russian: "Во что он одет?", keywords: [] } ] },
        { id: "app_d5", title: "Комплименты", lines: [
            { speaker: "A", czech: "Dnes vypadáš skvěle!", russian: "Сегодня ты выглядишь отлично!", keywords: [{ word: "skvěle", startIndex: 13, translation: "отлично", grammar: "наречие от skvělý" }] },
            { speaker: "B", czech: "Děkuji! Koupila jsem si nové šaty.", russian: "Спасибо! Я купила себе новое платье.", keywords: [{ word: "šaty", startIndex: 29, translation: "платье", grammar: "šaty — мн.ч., pomnožné" }] },
            { speaker: "A", czech: "Moc ti to sluší. A nový účes?", russian: "Тебе очень идёт. И новая причёска?", keywords: [] },
            { speaker: "B", czech: "Ano, byla jsem u kadeřníka.", russian: "Да, я была у парикмахера.", keywords: [] },
            { speaker: "A", czech: "Vypadáš mladší. Ta barva ti sluší.", russian: "Выглядишь моложе. Этот цвет тебе идёт.", keywords: [] },
            { speaker: "B", czech: "Ty jsi moc hodný. Děkuji.", russian: "Ты очень добрый. Спасибо.", keywords: [] } ] },
        { id: "app_d6", title: "Описание характера", lines: [
            { speaker: "A", czech: "Jaká je tvoje nová šéfová?", russian: "Какая твоя новая начальница?", keywords: [{ word: "šéfová", startIndex: 20, translation: "начальница", grammar: "женský род, vzor žena" }] },
            { speaker: "B", czech: "Je přísná, ale spravedlivá.", russian: "Она строгая, но справедливая.", keywords: [{ word: "spravedlivá", startIndex: 15, translation: "справедливая", grammar: "прилагательное, tvrdý vzor" }] },
            { speaker: "A", czech: "Je milá na lidi?", russian: "Она приветлива к людям?", keywords: [] },
            { speaker: "B", czech: "Ano, je vstřícná a trpělivá.", russian: "Да, она отзывчивая и терпеливая.", keywords: [] },
            { speaker: "A", czech: "To je dobře. Předchozí šéf byl nepříjemný.", russian: "Это хорошо. Предыдущий начальник был неприятный.", keywords: [] },
            { speaker: "B", czech: "Souhlasím. Nová šéfová je mnohem lepší.", russian: "Согласна. Новая начальница намного лучше.", keywords: [] } ] },
        { id: "app_d7", title: "Фото из отпуска", lines: [
            { speaker: "A", czech: "Podívej se na moje fotky z dovolené!", russian: "Посмотри на мои фотки из отпуска!", keywords: [] },
            { speaker: "B", czech: "Kdo je ta žena vedle tebe?", russian: "Кто эта женщина рядом с тобой?", keywords: [] },
            { speaker: "A", czech: "To je moje sestra. Je starší než já.", russian: "Это моя сестра. Она старше меня.", keywords: [] },
            { speaker: "B", czech: "Je moc hezká. Má krásné dlouhé vlasy.", russian: "Она очень красивая. У неё красивые длинные волосы.", keywords: [] },
            { speaker: "A", czech: "A tady je můj bratr. Ten vysoký s vousy.", russian: "А вот мой брат. Тот высокий с бородой.", keywords: [] },
            { speaker: "B", czech: "Vypadá sympaticky. Celá rodina je hezká.", russian: "Выглядит симпатично. Вся семья красивая.", keywords: [] } ] }
      ]
    },
    "clothing": {
      title: "Одежда, электроника и техника",
      dialogues: [
        { id: "cloth_d1", title: "Покупка зимней одежды", lines: [
            { speaker: "A", czech: "Dobrý den, hledám zimní bundu.", russian: "Добрый день, ищу зимнюю куртку.", keywords: [] },
            { speaker: "B", czech: "Jakou velikost nosíte?", russian: "Какой размер носите?", keywords: [{ word: "velikost", startIndex: 6, translation: "размер", grammar: "женský род, vzor kost" }] },
            { speaker: "A", czech: "Velikost L. Máte něco v černé barvě?", russian: "Размер L. У вас есть что-нибудь в чёрном цвете?", keywords: [] },
            { speaker: "B", czech: "Ano, tady máme tuto bundu. Je voděodolná a teplá.", russian: "Да, вот эта куртка. Она водонепроницаемая и тёплая.", keywords: [] },
            { speaker: "A", czech: "Mohu si ji vyzkoušet?", russian: "Могу я её примерить?", keywords: [] },
            { speaker: "B", czech: "Samozřejmě. Kabinky jsou vzadu.", russian: "Конечно. Примерочные сзади.", keywords: [] } ] },
        { id: "cloth_d2", title: "В магазине электроники", lines: [
            { speaker: "A", czech: "Dobrý den, potřebuji nový telefon.", russian: "Добрый день, мне нужен новый телефон.", keywords: [] },
            { speaker: "B", czech: "Jaký rozpočet máte?", russian: "Какой у вас бюджет?", keywords: [] },
            { speaker: "A", czech: "Asi deset tisíc korun. Chci dobrý fotoaparát.", russian: "Примерно десять тысяч крон. Хочу хорошую камеру.", keywords: [] },
            { speaker: "B", czech: "Doporučuji tento model. Má skvělý displej.", russian: "Рекомендую эту модель. У неё отличный дисплей.", keywords: [] },
            { speaker: "A", czech: "Jaká je výdrž baterie?", russian: "Какая ёмкость батареи?", keywords: [] },
            { speaker: "B", czech: "Vydrží celý den. Máte na něj dvouletou záruku.", russian: "Хватает на целый день. Двухлетняя гарантия.", keywords: [] } ] },
        { id: "cloth_d3", title: "Возврат бракованного товара", lines: [
            { speaker: "A", czech: "Dobrý den, chtěl bych reklamovat tuto pračku.", russian: "Добрый день, я бы хотел вернуть эту стиральную машину.", keywords: [] },
            { speaker: "B", czech: "Co je s ní za problém?", russian: "Какая с ней проблема?", keywords: [] },
            { speaker: "A", czech: "Nefunguje správně. Teče z ní voda.", russian: "Не работает правильно. Из неё течёт вода.", keywords: [] },
            { speaker: "B", czech: "Máte účtenku a záruční list?", russian: "У вас есть чек и гарантийный талон?", keywords: [] },
            { speaker: "A", czech: "Ano, tady je. Koupil jsem ji před měsícem.", russian: "Да, вот. Я купил её месяц назад.", keywords: [] },
            { speaker: "B", czech: "Pošleme ji na opravu. Bude to trvat asi dva týdny.", russian: "Отправим на ремонт. Это займёт примерно две недели.", keywords: [] } ] },
        { id: "cloth_d4", title: "Покупка обуви", lines: [
            { speaker: "A", czech: "Hledám zimní boty. Máte velikost čtyřicet tři?", russian: "Ищу зимние ботинки. У вас есть размер сорок три?", keywords: [{ word: "boty", startIndex: 13, translation: "ботинки", grammar: "bota — женský род, мн.ч." }] },
            { speaker: "B", czech: "Ano, tady máme tyto černé a tyto hnědé.", russian: "Да, вот эти чёрные и эти коричневые.", keywords: [] },
            { speaker: "A", czech: "Mohu si je vyzkoušet? Ty hnědé.", russian: "Могу примерить? Те коричневые.", keywords: [] },
            { speaker: "B", czech: "Samozřejmě. Posaďte se tady.", russian: "Конечно. Садитесь сюда.", keywords: [] },
            { speaker: "A", czech: "Jsou pohodlné, ale trochu velké.", russian: "Удобные, но немного большие.", keywords: [{ word: "pohodlné", startIndex: 5, translation: "удобные", grammar: "прилагательное, tvrdý vzor, мн.ч." }] },
            { speaker: "B", czech: "Zkuste o číslo menší. Tady jsou.", russian: "Попробуйте на размер меньше. Вот.", keywords: [] } ] },
        { id: "cloth_d5", title: "Покупка ноутбука", lines: [
            { speaker: "A", czech: "Potřebuji notebook na práci a studium.", russian: "Мне нужен ноутбук для работы и учёбы.", keywords: [] },
            { speaker: "B", czech: "Jaký typ práce? Kancelářská nebo grafika?", russian: "Какой тип работы? Офисная или графика?", keywords: [] },
            { speaker: "A", czech: "Hlavně kancelářská. E-maily, dokumenty, internet.", russian: "В основном офисная. Почта, документы, интернет.", keywords: [] },
            { speaker: "B", czech: "Pak stačí tento model za dvanáct tisíc.", russian: "Тогда достаточно этой модели за двенадцать тысяч.", keywords: [] },
            { speaker: "A", czech: "Kolik má paměti?", russian: "Сколько у него памяти?", keywords: [{ word: "paměti", startIndex: 10, translation: "памяти (genitiv)", grammar: "paměť — женský род, genitiv" }] },
            { speaker: "B", czech: "Osm gigabajtů RAM a dvě stě padesát SSD.", russian: "Восемь гигабайт RAM и двести пятьдесят SSD.", keywords: [] } ] },
        { id: "cloth_d6", title: "Примерка платья", lines: [
            { speaker: "A", czech: "Líbí se mi tyhle šaty. Mohu si je zkusit?", russian: "Мне нравится это платье. Могу примерить?", keywords: [{ word: "šaty", startIndex: 18, translation: "платье", grammar: "šaty — мн.ч., pomnožné" }] },
            { speaker: "B", czech: "Jakou máte velikost?", russian: "Какой у вас размер?", keywords: [] },
            { speaker: "A", czech: "Velikost M nebo S. Nejsem si jistá.", russian: "Размер M или S. Не уверена.", keywords: [] },
            { speaker: "B", czech: "Vezměte si obě velikosti do kabinky.", russian: "Возьмите оба размера в примерочную.", keywords: [] },
            { speaker: "A", czech: "Eska mi sedí lépe. Kolik stojí?", russian: "Эска мне сидит лучше. Сколько стоит?", keywords: [] },
            { speaker: "B", czech: "Tisíc dvě stě korun. Dnes máme slevu dvacet procent.", russian: "Тысяча двести крон. Сегодня скидка двадцать процентов.", keywords: [] } ] },
        { id: "cloth_d7", title: "Ремонт телефона", lines: [
            { speaker: "A", czech: "Dobrý den, rozbil se mi displej na telefonu.", russian: "Добрый день, у меня разбился дисплей на телефоне.", keywords: [{ word: "displej", startIndex: 22, translation: "дисплей", grammar: "мужský род, vzor hrad" }] },
            { speaker: "B", czech: "Jaký máte model?", russian: "Какая у вас модель?", keywords: [] },
            { speaker: "A", czech: "Samsung Galaxy. Dá se to opravit?", russian: "Samsung Galaxy. Это можно починить?", keywords: [] },
            { speaker: "B", czech: "Ano, výměna displeje stojí dva tisíce korun.", russian: "Да, замена дисплея стоит две тысячи крон.", keywords: [] },
            { speaker: "A", czech: "Jak dlouho to bude trvat?", russian: "Как долго это займёт?", keywords: [] },
            { speaker: "B", czech: "Asi hodinu. Můžete počkat nebo přijít později.", russian: "Примерно час. Можете подождать или прийти позже.", keywords: [] } ] }
      ]
    },
    "kitchen": {
      title: "Кухня, готовка и гигиена",
      dialogues: [
        { id: "kit_d1", title: "Совместная готовка", lines: [
            { speaker: "A", czech: "Co budeme dnes vařit?", russian: "Что будем сегодня готовить?", keywords: [] },
            { speaker: "B", czech: "Co takhle guláš? Mám recept od babičky.", russian: "Как насчёт гуляша? У меня рецепт от бабушки.", keywords: [{ word: "guláš", startIndex: 11, translation: "гуляш", grammar: "мужský род, vzor muž" }] },
            { speaker: "A", czech: "Skvělé! Co potřebujeme?", russian: "Отлично! Что нам нужно?", keywords: [] },
            { speaker: "B", czech: "Hovězí maso, cibuli, česnek, papriku a koření.", russian: "Говядину, лук, чеснок, перец и специи.", keywords: [] },
            { speaker: "A", czech: "Já nakrájím zeleninu. Kde je nůž?", russian: "Я нарежу овощи. Где нож?", keywords: [] },
            { speaker: "B", czech: "V šuplíku. A vezmi si prkénko z police.", russian: "В ящике. И возьми разделочную доску с полки.", keywords: [] } ] },
        { id: "kit_d2", title: "В drogerii — средства гигиены", lines: [
            { speaker: "A", czech: "Dobrý den, hledám zubní pastu a šampon.", russian: "Добрый день, ищу зубную пасту и шампунь.", keywords: [] },
            { speaker: "B", czech: "Zubní pasty jsou v třetí uličce. Šampony vedle.", russian: "Зубные пасты в третьем проходе. Шампуни рядом.", keywords: [] },
            { speaker: "A", czech: "Potřebuji ještě mýdlo a sprchový gel.", russian: "Мне ещё нужно мыло и гель для душа.", keywords: [] },
            { speaker: "B", czech: "Máme akci na sprchové gely — dva za cenu jednoho.", russian: "У нас акция на гели для душа — два по цене одного.", keywords: [] },
            { speaker: "A", czech: "Výborně, vezmu si dva. A kde jsou ručníky?", russian: "Отлично, возьму два. А где полотенца?", keywords: [] },
            { speaker: "B", czech: "Ručníky jsou v zadní části obchodu.", russian: "Полотенца в задней части магазина.", keywords: [] } ] },
        { id: "kit_d3", title: "Рецепт блюда", lines: [
            { speaker: "A", czech: "Jak se dělá svíčková?", russian: "Как готовится свичкова?", keywords: [{ word: "svíčková", startIndex: 13, translation: "свичкова", grammar: "женský род, vzor žena" }] },
            { speaker: "B", czech: "Nejdřív osmažíš maso na pánvi.", russian: "Сначала обжаришь мясо на сковороде.", keywords: [] },
            { speaker: "A", czech: "A potom?", russian: "А потом?", keywords: [] },
            { speaker: "B", czech: "Přidáš zeleninu — mrkev, celer a petržel. Zaliješ vodou.", russian: "Добавишь овощи — морковь, сельдерей и петрушку. Зальёшь водой.", keywords: [] },
            { speaker: "A", czech: "Jak dlouho se to vaří?", russian: "Как долго это варится?", keywords: [] },
            { speaker: "B", czech: "Asi dvě hodiny na mírném ohni. Pak přidáš smetanu.", russian: "Примерно два часа на медленном огне. Потом добавишь сметану.", keywords: [] } ] },
        { id: "kit_d4", title: "Покупка кухонной техники", lines: [
            { speaker: "A", czech: "Potřebuji novou mikrovlnku. Co doporučujete?", russian: "Мне нужна новая микроволновка. Что порекомендуете?", keywords: [{ word: "mikrovlnku", startIndex: 17, translation: "микроволновку (akuzativ)", grammar: "mikrovlnka — женský род, akuzativ" }] },
            { speaker: "B", czech: "Tato má gril a horký vzduch. Stojí tři tisíce.", russian: "Эта с грилем и горячим воздухом. Стоит три тысячи.", keywords: [] },
            { speaker: "A", czech: "A ta levnější?", russian: "А та подешевле?", keywords: [] },
            { speaker: "B", czech: "Ta stojí tisíc pět set. Ale nemá gril.", russian: "Та стоит тысячу пятьсот. Но без гриля.", keywords: [] },
            { speaker: "A", czech: "Vezmu tu dražší. Často griluju.", russian: "Возьму ту подороже. Часто готовлю на гриле.", keywords: [] },
            { speaker: "B", czech: "Dobrá volba. Máte na ni dvouletou záruku.", russian: "Хороший выбор. На неё двухлетняя гарантия.", keywords: [] } ] },
        { id: "kit_d5", title: "Уборка кухни", lines: [
            { speaker: "A", czech: "Musíme uklidit kuchyň. Je tu nepořádek.", russian: "Нам нужно убрать кухню. Тут беспорядок.", keywords: [{ word: "nepořádek", startIndex: 29, translation: "беспорядок", grammar: "мужský род, vzor hrad" }] },
            { speaker: "B", czech: "Já umyju nádobí. Ty utři stůl.", russian: "Я помою посуду. Ты вытри стол.", keywords: [{ word: "nádobí", startIndex: 9, translation: "посуда", grammar: "средний род, vzor stavení" }] },
            { speaker: "A", czech: "Kde je houba a čisticí prostředek?", russian: "Где губка и чистящее средство?", keywords: [] },
            { speaker: "B", czech: "Pod dřezem. A vysaj podlahu, prosím.", russian: "Под раковиной. И пропылесось пол, пожалуйста.", keywords: [] },
            { speaker: "A", czech: "Dobře. A potom vynesu odpadky.", russian: "Хорошо. А потом вынесу мусор.", keywords: [{ word: "odpadky", startIndex: 22, translation: "мусор", grammar: "мужský род, мн.ч." }] },
            { speaker: "B", czech: "Skvělé. Za hodinu bude kuchyň čistá.", russian: "Отлично. Через час кухня будет чистая.", keywords: [] } ] },
        { id: "kit_d6", title: "Приглашение на ужин", lines: [
            { speaker: "A", czech: "Chceš přijít v sobotu na večeři?", russian: "Хочешь прийти в субботу на ужин?", keywords: [] },
            { speaker: "B", czech: "Rád! Co budeš vařit?", russian: "С удовольствием! Что будешь готовить?", keywords: [] },
            { speaker: "A", czech: "Kuřecí prsa s rýží a salátem.", russian: "Куриную грудку с рисом и салатом.", keywords: [] },
            { speaker: "B", czech: "Zní to skvěle. Mám přinést víno?", russian: "Звучит отлично. Мне принести вино?", keywords: [] },
            { speaker: "A", czech: "Ano, bílé víno by bylo super. Přijď v šest.", russian: "Да, белое вино было бы супер. Приходи в шесть.", keywords: [] },
            { speaker: "B", czech: "Domluveno. Těším se!", russian: "Договорились. Жду с нетерпением!", keywords: [] } ] },
        { id: "kit_d7", title: "Проблема с плитой", lines: [
            { speaker: "A", czech: "Nefunguje mi sporák. Nejde zapálit.", russian: "У меня не работает плита. Не зажигается.", keywords: [{ word: "sporák", startIndex: 14, translation: "плита", grammar: "мужský род, vzor hrad" }] },
            { speaker: "B", czech: "Je to plynový nebo elektrický?", russian: "Она газовая или электрическая?", keywords: [] },
            { speaker: "A", czech: "Plynový. Plyn jde, ale nezapaluje se.", russian: "Газовая. Газ идёт, но не зажигается.", keywords: [] },
            { speaker: "B", czech: "Možná je problém se zapalovačem. Zavolej opraváře.", russian: "Возможно, проблема с зажигалкой. Позвони мастеру.", keywords: [{ word: "opraváře", startIndex: 41, translation: "мастера (akuzativ)", grammar: "opravář — мужský род, akuzativ" }] },
            { speaker: "A", czech: "Máš číslo na nějakého?", russian: "У тебя есть номер какого-нибудь?", keywords: [] },
            { speaker: "B", czech: "Ano, pošlu ti kontakt. Je spolehlivý a levný.", russian: "Да, пришлю тебе контакт. Он надёжный и недорогой.", keywords: [] } ] }
      ]
    }
  };
  if (typeof window !== 'undefined' && window.DIALOGUES_DATA && window.DIALOGUES_DATA.topics) {
    var keys = Object.keys(D);
    for (var i = 0; i < keys.length; i++) { window.DIALOGUES_DATA.topics[keys[i]] = D[keys[i]]; }
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = D; }
})();
