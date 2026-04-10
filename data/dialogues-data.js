// data/dialogues-data.js — Диалоги по темам экзамена A2
// Feature: czech-a2-exam-prep

(function () {
  var DIALOGUES_DATA = {
    topics: {
      "introduction": {
        title: "Представление и знакомство",
        dialogues: [
          {
            id: "intro_d1",
            title: "В языковой школе",
            lines: [
              { speaker: "A", czech: "Dobrý den, jak se jmenujete?", russian: "Добрый день, как вас зовут?", keywords: [{ word: "jmenujete", startIndex: 18, translation: "зовут (2-е лицо мн.ч.)", grammar: "jmenovat se — возвратный глагол, формальная форма" }] },
              { speaker: "B", czech: "Dobrý den, jmenuji se Anna Nováková.", russian: "Добрый день, меня зовут Анна Новакова.", keywords: [{ word: "jmenuji", startIndex: 11, translation: "зовут (1-е лицо ед.ч.)", grammar: "jmenovat se — возвратный глагол, 1-е лицо" }] },
              { speaker: "A", czech: "Odkud pocházíte?", russian: "Откуда вы родом?", keywords: [{ word: "pocházíte", startIndex: 6, translation: "происходите, родом", grammar: "pocházet — глагол, 2-е лицо мн.ч." }] },
              { speaker: "B", czech: "Pocházím z Ruska. A vy?", russian: "Я родом из России. А вы?", keywords: [] },
              { speaker: "A", czech: "Já jsem z Ukrajiny. Těší mě.", russian: "Я с Украины. Приятно познакомиться.", keywords: [{ word: "Těší mě", startIndex: 20, translation: "приятно познакомиться", grammar: "těšit — глагол, устойчивое выражение" }] },
              { speaker: "B", czech: "Mě taky. Jaké je vaše povolání?", russian: "Меня тоже. Какая у вас профессия?", keywords: [{ word: "povolání", startIndex: 22, translation: "профессия", grammar: "povolání — средний род, vzor stavení" }] }
            ]
          },
          {
            id: "intro_d2",
            title: "На вечеринке",
            lines: [
              { speaker: "A", czech: "Ahoj, já jsem Petr. Jak se jmenuješ?", russian: "Привет, я Петр. Как тебя зовут?", keywords: [{ word: "jmenuješ", startIndex: 27, translation: "зовут (2-е лицо ед.ч.)", grammar: "jmenovat se — неформальная форма, tykání" }] },
              { speaker: "B", czech: "Ahoj, já jsem Katka. Bydlíš tady v Praze?", russian: "Привет, я Катка. Ты живёшь тут в Праге?", keywords: [{ word: "Bydlíš", startIndex: 21, translation: "живёшь", grammar: "bydlet — глагол, 2-е лицо ед.ч." }] },
              { speaker: "A", czech: "Ano, bydlím na Žižkově. A ty?", russian: "Да, живу на Жижкове. А ты?", keywords: [] },
              { speaker: "B", czech: "Já bydlím v Brně. Jsem tady na návštěvě.", russian: "Я живу в Брно. Я тут в гостях.", keywords: [{ word: "návštěvě", startIndex: 31, translation: "визит, посещение (lokál)", grammar: "návštěva — женский род, vzor žena, lokál" }] },
              { speaker: "A", czech: "Co děláš? Studuješ nebo pracuješ?", russian: "Чем занимаешься? Учишься или работаешь?", keywords: [{ word: "Studuješ", startIndex: 10, translation: "учишься", grammar: "studovat — глагол, 2-е лицо ед.ч." }] }
            ]
          },
          {
            id: "intro_d3",
            title: "В банке",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych si otevřít účet.", russian: "Добрый день, я бы хотел открыть счёт.", keywords: [{ word: "účet", startIndex: 33, translation: "счёт", grammar: "účet — мужской род, vzor hrad" }] },
              { speaker: "B", czech: "Máte u nás občanský průkaz nebo pas?", russian: "У вас есть удостоверение личности или паспорт?", keywords: [{ word: "průkaz", startIndex: 20, translation: "удостоверение", grammar: "průkaz — мужской род, vzor hrad" }] },
              { speaker: "A", czech: "Mám pas a povolení k pobytu.", russian: "У меня паспорт и разрешение на проживание.", keywords: [{ word: "povolení", startIndex: 10, translation: "разрешение", grammar: "povolení — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Výborně. Vyplňte prosím tento formulář.", russian: "Отлично. Заполните, пожалуйста, этот бланк.", keywords: [{ word: "formulář", startIndex: 30, translation: "бланк, формуляр", grammar: "formulář — мужской род, vzor stroj" }] },
              { speaker: "A", czech: "Mohu si zřídit i internetové bankovnictví?", russian: "Могу я оформить и интернет-банкинг?", keywords: [{ word: "bankovnictví", startIndex: 29, translation: "банковское обслуживание", grammar: "bankovnictví — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Samozřejmě. Dostanete přihlašovací údaje poštou.", russian: "Конечно. Вы получите данные для входа по почте.", keywords: [] }
            ]
          },
          {
            id: "intro_d4",
            title: "На почте",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych poslat balík do Ruska.", russian: "Добрый день, я бы хотел отправить посылку в Россию.", keywords: [{ word: "balík", startIndex: 29, translation: "посылку", grammar: "balík — мужской род, vzor hrad" }] },
              { speaker: "B", czech: "Kolik váží ten balík?", russian: "Сколько весит эта посылка?", keywords: [{ word: "váží", startIndex: 6, translation: "весит", grammar: "vážit — глагол, 3-е лицо ед.ч." }] },
              { speaker: "A", czech: "Asi dva kilogramy. Kolik to bude stát?", russian: "Примерно два килограмма. Сколько это будет стоить?", keywords: [] },
              { speaker: "B", czech: "Tři sta padesát korun. Chcete pojištění zásilky?", russian: "Триста пятьдесят крон. Хотите застраховать отправление?", keywords: [{ word: "zásilky", startIndex: 40, translation: "отправления (genitiv)", grammar: "zásilka — женский род, vzor žena, genitiv" }] },
              { speaker: "A", czech: "Ano, prosím. Kdy balík dorazí?", russian: "Да, пожалуйста. Когда посылка дойдёт?", keywords: [{ word: "dorazí", startIndex: 23, translation: "дойдёт, прибудет", grammar: "dorazit — глагол совершенного вида, 3-е лицо" }] },
              { speaker: "B", czech: "Přibližně za deset dní. Tady je podací lístek.", russian: "Примерно через десять дней. Вот квитанция.", keywords: [{ word: "lístek", startIndex: 39, translation: "квитанция, листок", grammar: "lístek — мужской род, vzor hrad" }] }
            ]
          },
          {
            id: "intro_d5",
            title: "В отеле — регистрация",
            lines: [
              { speaker: "A", czech: "Dobrý den, mám rezervaci na jméno Petrov.", russian: "Добрый день, у меня бронь на имя Петров.", keywords: [{ word: "rezervaci", startIndex: 15, translation: "бронь (akuzativ)", grammar: "rezervace — женский род, vzor růže, akuzativ" }] },
              { speaker: "B", czech: "Ano, vidím. Pokoj číslo dvě stě pět na tři noci.", russian: "Да, вижу. Номер двести пять на три ночи.", keywords: [{ word: "Pokoj", startIndex: 12, translation: "номер, комната", grammar: "pokoj — мужской род, vzor hrad" }] },
              { speaker: "A", czech: "Je v ceně snídaně?", russian: "Завтрак включён в стоимость?", keywords: [{ word: "snídaně", startIndex: 10, translation: "завтрак", grammar: "snídaně — женский род, vzor růže" }] },
              { speaker: "B", czech: "Ano, snídaně je od sedmi do desíti hodin.", russian: "Да, завтрак с семи до десяти часов.", keywords: [] },
              { speaker: "A", czech: "Kde mohu zaparkovat auto?", russian: "Где я могу припарковать машину?", keywords: [{ word: "zaparkovat", startIndex: 9, translation: "припарковать", grammar: "zaparkovat — глагол совершенного вида" }] },
              { speaker: "B", czech: "Máme podzemní garáž. Tady je klíč od pokoje.", russian: "У нас есть подземный гараж. Вот ключ от номера.", keywords: [{ word: "klíč", startIndex: 29, translation: "ключ", grammar: "klíč — мужской род, vzor stroj" }] }
            ]
          },
          {
            id: "intro_d6",
            title: "У соседей",
            lines: [
              { speaker: "A", czech: "Dobrý den, jsem váš nový soused. Jmenuji se Igor.", russian: "Добрый день, я ваш новый сосед. Меня зовут Игорь.", keywords: [{ word: "soused", startIndex: 25, translation: "сосед", grammar: "soused — мужской род, vzor pán" }] },
              { speaker: "B", czech: "Těší mě. Já jsem paní Dvořáková. Odkud jste?", russian: "Приятно познакомиться. Я пани Дворжакова. Откуда вы?", keywords: [] },
              { speaker: "A", czech: "Jsem z Ukrajiny. Přistěhoval jsem se minulý týden.", russian: "Я с Украины. Переехал на прошлой неделе.", keywords: [{ word: "Přistěhoval", startIndex: 17, translation: "переехал", grammar: "přistěhovat se — возвратный глагол, прошедшее время" }] },
              { speaker: "B", czech: "Vítejte! Kdybyste něco potřeboval, klidně zaklepejte.", russian: "Добро пожаловать! Если что-то понадобится, смело стучите.", keywords: [{ word: "zaklepejte", startIndex: 42, translation: "постучите (императив)", grammar: "zaklepat — глагол, императив" }] },
              { speaker: "A", czech: "Děkuji, jste velmi laskavá. Kde je nejbližší obchod?", russian: "Спасибо, вы очень любезны. Где ближайший магазин?", keywords: [{ word: "laskavá", startIndex: 19, translation: "любезная", grammar: "laskavý — прилагательное, tvrdý vzor, женский род" }] },
              { speaker: "B", czech: "Hned za rohem je potraviny. A lékárna je naproti.", russian: "Сразу за углом продуктовый. А аптека напротив.", keywords: [{ word: "naproti", startIndex: 41, translation: "напротив", grammar: "naproti — предлог/наречие" }] }
            ]
          },
          {
            id: "intro_d7",
            title: "В языковом курсе",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěla bych se přihlásit na kurz češtiny.", russian: "Добрый день, я бы хотела записаться на курс чешского.", keywords: [{ word: "přihlásit", startIndex: 26, translation: "записаться", grammar: "přihlásit se — возвратный глагол совершенного вида" }] },
              { speaker: "B", czech: "Jakou máte úroveň? Začátečník nebo pokročilý?", russian: "Какой у вас уровень? Начинающий или продвинутый?", keywords: [{ word: "úroveň", startIndex: 11, translation: "уровень", grammar: "úroveň — женский род, vzor píseň" }] },
              { speaker: "A", czech: "Jsem začátečník. Bydlím v Česku teprve měsíc.", russian: "Я начинающий. Живу в Чехии только месяц.", keywords: [{ word: "teprve", startIndex: 32, translation: "только, лишь", grammar: "teprve — наречие" }] },
              { speaker: "B", czech: "Kurz pro začátečníky je v úterý a ve čtvrtek.", russian: "Курс для начинающих во вторник и в четверг.", keywords: [{ word: "začátečníky", startIndex: 9, translation: "начинающих (akuzativ мн.ч.)", grammar: "začátečník — мужской род, vzor pán, akuzativ мн.ч." }] },
              { speaker: "A", czech: "Kolik stojí jeden semestr?", russian: "Сколько стоит один семестр?", keywords: [] },
              { speaker: "B", czech: "Tři tisíce korun. Učebnice je v ceně.", russian: "Три тысячи крон. Учебник включён в стоимость.", keywords: [{ word: "Učebnice", startIndex: 18, translation: "учебник", grammar: "učebnice — женский род, vzor růže" }] }
            ]
          }
        ]
      },
      "family": {
        title: "Семья и отношения",
        dialogues: [
          {
            id: "family_d1",
            title: "Рассказ о семье",
            lines: [
              { speaker: "A", czech: "Máš velkou rodinu?", russian: "У тебя большая семья?", keywords: [{ word: "rodinu", startIndex: 11, translation: "семью (akuzativ)", grammar: "rodina — женский род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Ano, mám rodiče, bratra a sestru.", russian: "Да, у меня есть родители, брат и сестра.", keywords: [{ word: "bratra", startIndex: 17, translation: "брата (akuzativ)", grammar: "bratr — мужской род, одушевлённый, akuzativ" }] },
              { speaker: "A", czech: "Kolik je tvému bratrovi let?", russian: "Сколько лет твоему брату?", keywords: [{ word: "bratrovi", startIndex: 15, translation: "брату (dativ)", grammar: "bratr — мужской род, vzor pán, dativ" }] },
              { speaker: "B", czech: "Je mu dvacet pět. Studuje na univerzitě.", russian: "Ему двадцать пять. Учится в университете.", keywords: [{ word: "univerzitě", startIndex: 29, translation: "в университете (lokál)", grammar: "univerzita — женский род, vzor žena, lokál" }] },
              { speaker: "A", czech: "A tvoje sestra? Co dělá?", russian: "А твоя сестра? Чем занимается?", keywords: [] },
              { speaker: "B", czech: "Sestra pracuje jako učitelka v Brně.", russian: "Сестра работает учительницей в Брно.", keywords: [{ word: "učitelka", startIndex: 20, translation: "учительница", grammar: "učitelka — женский род, vzor žena" }] }
            ]
          },
          {
            id: "family_d2",
            title: "У врача — семейный анамнез",
            lines: [
              { speaker: "A", czech: "Jste ženatý nebo svobodný?", russian: "Вы женаты или холосты?", keywords: [{ word: "ženatý", startIndex: 5, translation: "женатый", grammar: "ženatý — прилагательное, мужской род" }] },
              { speaker: "B", czech: "Jsem ženatý. Mám dvě děti.", russian: "Я женат. У меня двое детей.", keywords: [{ word: "děti", startIndex: 21, translation: "дети", grammar: "dítě — средний род, мн.ч. děti, vzor kuře" }] },
              { speaker: "A", czech: "Kolik je vašim dětem let?", russian: "Сколько лет вашим детям?", keywords: [{ word: "dětem", startIndex: 15, translation: "детям (dativ мн.ч.)", grammar: "dítě — средний род, vzor kuře, dativ мн.ч." }] },
              { speaker: "B", czech: "Synovi je deset a dceři osm.", russian: "Сыну десять, а дочери восемь.", keywords: [{ word: "Synovi", startIndex: 0, translation: "сыну (dativ)", grammar: "syn — мужской род, vzor pán, dativ" }] },
              { speaker: "A", czech: "Bydlíte s manželkou a dětmi?", russian: "Вы живёте с женой и детьми?", keywords: [{ word: "manželkou", startIndex: 10, translation: "женой (instrumentál)", grammar: "manželka — женский род, vzor žena, instrumentál" }] }
            ]
          },
          {
            id: "family_d3",
            title: "День рождения",
            lines: [
              { speaker: "A", czech: "Zítra má babička narozeniny. Přijdeš na oslavu?", russian: "Завтра у бабушки день рождения. Придёшь на праздник?", keywords: [{ word: "narozeniny", startIndex: 17, translation: "день рождения", grammar: "narozeniny — женский род, мн.ч., pomnožné" }] },
              { speaker: "B", czech: "Samozřejmě! Kolik jí bude let?", russian: "Конечно! Сколько ей исполнится?", keywords: [] },
              { speaker: "A", czech: "Sedmdesát pět. Je stále velmi aktivní.", russian: "Семьдесят пять. Она всё ещё очень активная.", keywords: [{ word: "aktivní", startIndex: 30, translation: "активная", grammar: "aktivní — прилагательное, jarní vzor" }] },
              { speaker: "B", czech: "Co jí koupíme za dárek?", russian: "Что ей купим в подарок?", keywords: [{ word: "dárek", startIndex: 17, translation: "подарок", grammar: "dárek — мужской род, vzor hrad" }] },
              { speaker: "A", czech: "Myslím, že by se jí líbily květiny a čokoláda.", russian: "Думаю, ей бы понравились цветы и шоколад.", keywords: [{ word: "květiny", startIndex: 27, translation: "цветы", grammar: "květina — женский род, vzor žena, nominativ мн.ч." }] },
              { speaker: "B", czech: "Dobrý nápad. Koupím dort a ty kytici.", russian: "Хорошая идея. Я куплю торт, а ты букет.", keywords: [{ word: "kytici", startIndex: 30, translation: "букет (akuzativ)", grammar: "kytice — женский род, vzor růže, akuzativ" }] }
            ]
          },
          {
            id: "family_d4",
            title: "Семейный ужин",
            lines: [
              { speaker: "A", czech: "Dnes večer přijdou rodiče na večeři.", russian: "Сегодня вечером родители придут на ужин.", keywords: [{ word: "večeři", startIndex: 29, translation: "ужин (akuzativ)", grammar: "večeře — женский род, vzor růže, akuzativ" }] },
              { speaker: "B", czech: "Co budeš vařit?", russian: "Что будешь готовить?", keywords: [{ word: "vařit", startIndex: 9, translation: "готовить", grammar: "vařit — глагол, инфинитив" }] },
              { speaker: "A", czech: "Udělám kuřecí řízky a bramborový salát.", russian: "Приготовлю куриные шницели и картофельный салат.", keywords: [{ word: "řízky", startIndex: 14, translation: "шницели (akuzativ мн.ч.)", grammar: "řízek — мужской род, vzor hrad, akuzativ мн.ч." }] },
              { speaker: "B", czech: "Maminka má ráda tvoje vaření. Táta přinese víno.", russian: "Маме нравится твоя готовка. Папа принесёт вино.", keywords: [{ word: "vaření", startIndex: 22, translation: "готовка, стряпня", grammar: "vaření — средний род, vzor stavení" }] },
              { speaker: "A", czech: "Pomůžeš mi prostřít stůl?", russian: "Поможешь мне накрыть на стол?", keywords: [{ word: "prostřít", startIndex: 11, translation: "накрыть (стол)", grammar: "prostřít — глагол совершенного вида" }] },
              { speaker: "B", czech: "Jasně. Kolik talířů potřebujeme?", russian: "Конечно. Сколько тарелок нам нужно?", keywords: [{ word: "talířů", startIndex: 13, translation: "тарелок (genitiv мн.ч.)", grammar: "talíř — мужской род, vzor stroj, genitiv мн.ч." }] }
            ]
          },
          {
            id: "family_d5",
            title: "Разговор о детях",
            lines: [
              { speaker: "A", czech: "Jak se daří tvým dětem?", russian: "Как дела у твоих детей?", keywords: [{ word: "dětem", startIndex: 17, translation: "детям (dativ мн.ч.)", grammar: "dítě — средний род, vzor kuře, dativ мн.ч." }] },
              { speaker: "B", czech: "Dcera chodí do první třídy a syn do školky.", russian: "Дочь ходит в первый класс, а сын в садик.", keywords: [{ word: "třídy", startIndex: 21, translation: "класса (genitiv)", grammar: "třída — женský род, vzor žena, genitiv" }] },
              { speaker: "A", czech: "Líbí se jí ve škole?", russian: "Ей нравится в школе?", keywords: [{ word: "škole", startIndex: 14, translation: "школе (lokál)", grammar: "škola — женský род, vzor žena, lokál" }] },
              { speaker: "B", czech: "Ano, má ráda matematiku a kreslení.", russian: "Да, она любит математику и рисование.", keywords: [{ word: "kreslení", startIndex: 26, translation: "рисование", grammar: "kreslení — средний род, vzor stavení" }] },
              { speaker: "A", czech: "A syn? Zvykl si na školku?", russian: "А сын? Привык к садику?", keywords: [{ word: "Zvykl", startIndex: 7, translation: "привык", grammar: "zvyknout si — глагол, прошедшее время" }] },
              { speaker: "B", czech: "Ze začátku plakal, ale teď tam chodí rád.", russian: "Сначала плакал, но теперь ходит туда с удовольствием.", keywords: [] }
            ]
          },
          {
            id: "family_d6",
            title: "Свадьба",
            lines: [
              { speaker: "A", czech: "Slyšel jsem, že se tvůj bratr žení!", russian: "Слышал, что твой брат женится!", keywords: [{ word: "žení", startIndex: 30, translation: "женится", grammar: "ženit se — возвратный глагол, 3-е лицо ед.ч." }] },
              { speaker: "B", czech: "Ano, svatba bude v červnu. Jsi pozvaný.", russian: "Да, свадьба будет в июне. Ты приглашён.", keywords: [{ word: "svatba", startIndex: 5, translation: "свадьба", grammar: "svatba — женский род, vzor žena" }] },
              { speaker: "A", czech: "Kde bude obřad?", russian: "Где будет церемония?", keywords: [{ word: "obřad", startIndex: 9, translation: "церемония, обряд", grammar: "obřad — мужской род, vzor hrad" }] },
              { speaker: "B", czech: "Na radnici a potom oslava v restauraci.", russian: "В ратуше, а потом праздник в ресторане.", keywords: [{ word: "radnici", startIndex: 3, translation: "ратуше (lokál)", grammar: "radnice — женský род, vzor růže, lokál" }] },
              { speaker: "A", czech: "Kolik hostů bude?", russian: "Сколько будет гостей?", keywords: [{ word: "hostů", startIndex: 6, translation: "гостей (genitiv мн.ч.)", grammar: "host — мужской род, vzor pán, genitiv мн.ч." }] },
              { speaker: "B", czech: "Asi padesát. Nevěsta je z Moravy.", russian: "Примерно пятьдесят. Невеста из Моравии.", keywords: [{ word: "Nevěsta", startIndex: 13, translation: "невеста", grammar: "nevěsta — женský род, vzor žena" }] }
            ]
          },
          {
            id: "family_d7",
            title: "Визит родственников",
            lines: [
              { speaker: "A", czech: "Příští týden přijedou teta a strýc z Brna.", russian: "На следующей неделе приедут тётя и дядя из Брно.", keywords: [{ word: "strýc", startIndex: 29, translation: "дядя", grammar: "strýc — мужský род, vzor muž" }] },
              { speaker: "B", czech: "To je hezké! Jak dlouho zůstanou?", russian: "Как здорово! Как долго они останутся?", keywords: [{ word: "zůstanou", startIndex: 24, translation: "останутся", grammar: "zůstat — глагол совершенного вида, 3-е лицо мн.ч." }] },
              { speaker: "A", czech: "Na celý víkend. Musíme připravit pokoj pro hosty.", russian: "На все выходные. Нужно подготовить комнату для гостей.", keywords: [{ word: "hosty", startIndex: 43, translation: "гостей (akuzativ мн.ч.)", grammar: "host — мужský род, vzor pán, akuzativ мн.ч." }] },
              { speaker: "B", czech: "Vezmeme je na výlet do Českého Krumlova.", russian: "Свозим их на экскурсию в Чески-Крумлов.", keywords: [{ word: "výlet", startIndex: 14, translation: "экскурсию, поездку", grammar: "výlet — мужský род, vzor hrad" }] },
              { speaker: "A", czech: "Dobrý nápad. Teta miluje staré hrady.", russian: "Хорошая идея. Тётя обожает старые замки.", keywords: [{ word: "hrady", startIndex: 31, translation: "замки (akuzativ мн.ч.)", grammar: "hrad — мужský род, vzor hrad, akuzativ мн.ч." }] },
              { speaker: "B", czech: "Uvařím svíčkovou. To je jejich oblíbené jídlo.", russian: "Приготовлю свичкову. Это их любимое блюдо.", keywords: [{ word: "svíčkovou", startIndex: 7, translation: "свичкову (akuzativ)", grammar: "svíčková — женský род, vzor žena, akuzativ" }] }
            ]
          }
        ]
      },
      "shopping": {
        title: "Покупки и магазины",
        dialogues: [
          {
            id: "shop_d1",
            title: "В продуктовом магазине",
            lines: [
              { speaker: "A", czech: "Dobrý den, potřebuji chleba a mléko.", russian: "Добрый день, мне нужен хлеб и молоко.", keywords: [{ word: "potřebuji", startIndex: 11, translation: "мне нужно (1-е лицо)", grammar: "potřebovat — глагол, 1-е лицо ед.ч." }] },
              { speaker: "B", czech: "Chléb máme čerstvý. Kolik toho chcete?", russian: "Хлеб у нас свежий. Сколько хотите?", keywords: [{ word: "čerstvý", startIndex: 11, translation: "свежий", grammar: "čerstvý — прилагательное, tvrdý vzor" }] },
              { speaker: "A", czech: "Jeden bochník, prosím. A půl litru mléka.", russian: "Одну буханку, пожалуйста. И пол-литра молока.", keywords: [{ word: "mléka", startIndex: 35, translation: "молока (genitiv)", grammar: "mléko — средний род, vzor město, genitiv" }] },
              { speaker: "B", czech: "Ještě něco?", russian: "Ещё что-нибудь?", keywords: [] },
              { speaker: "A", czech: "Ano, deset vajec a kilo jablek.", russian: "Да, десять яиц и килограмм яблок.", keywords: [{ word: "vajec", startIndex: 11, translation: "яиц (genitiv мн.ч.)", grammar: "vejce — средний род, genitiv мн.ч." }] },
              { speaker: "B", czech: "To bude sto dvacet korun. Platíte kartou?", russian: "Это будет сто двадцать крон. Платите картой?", keywords: [{ word: "korun", startIndex: 19, translation: "крон (genitiv мн.ч.)", grammar: "koruna — женский род, vzor žena, genitiv мн.ч." }] }
            ]
          },
          {
            id: "shop_d2",
            title: "В магазине одежды",
            lines: [
              { speaker: "A", czech: "Dobrý den, hledám zimní bundu.", russian: "Добрый день, ищу зимнюю куртку.", keywords: [{ word: "hledám", startIndex: 11, translation: "ищу", grammar: "hledat — глагол, 1-е лицо ед.ч." }] },
              { speaker: "B", czech: "Jakou máte velikost?", russian: "Какой у вас размер?", keywords: [{ word: "velikost", startIndex: 11, translation: "размер", grammar: "velikost — женский род, vzor kost" }] },
              { speaker: "A", czech: "Mám velikost M. Můžu si ji zkusit?", russian: "У меня размер M. Могу её примерить?", keywords: [{ word: "zkusit", startIndex: 27, translation: "примерить", grammar: "zkusit — глагол совершенного вида" }] },
              { speaker: "B", czech: "Samozřejmě, kabinky jsou tam vzadu.", russian: "Конечно, примерочные там сзади.", keywords: [] },
              { speaker: "A", czech: "Kolik ta bunda stojí?", russian: "Сколько стоит эта куртка?", keywords: [{ word: "stojí", startIndex: 15, translation: "стоит", grammar: "stát — глагол, 3-е лицо ед.ч., значение 'стоить'" }] },
              { speaker: "B", czech: "Dva tisíce korun. Máme teď slevu dvacet procent.", russian: "Две тысячи крон. У нас сейчас скидка двадцать процентов.", keywords: [{ word: "slevu", startIndex: 27, translation: "скидку (akuzativ)", grammar: "sleva — женский род, vzor žena, akuzativ" }] }
            ]
          },
          {
            id: "shop_d3",
            title: "На рынке",
            lines: [
              { speaker: "A", czech: "Dobrý den, kolik stojí ty jahody?", russian: "Добрый день, сколько стоит эта клубника?", keywords: [{ word: "jahody", startIndex: 26, translation: "клубника", grammar: "jahoda — женский род, vzor žena, nominativ мн.ч." }] },
              { speaker: "B", czech: "Padesát korun za kilo. Jsou čerstvé, z Moravy.", russian: "Пятьдесят крон за кило. Свежие, из Моравии.", keywords: [{ word: "čerstvé", startIndex: 28, translation: "свежие", grammar: "čerstvý — прилагательное, tvrdý vzor, мн.ч." }] },
              { speaker: "A", czech: "Dám si dvě kila. A máte i třešně?", russian: "Возьму два кило. А черешня у вас есть?", keywords: [{ word: "třešně", startIndex: 26, translation: "черешня", grammar: "třešeň — женský род, vzor píseň" }] },
              { speaker: "B", czech: "Bohužel, třešně dnes nemáme. Ale máme meruňky.", russian: "К сожалению, черешни сегодня нет. Но есть абрикосы.", keywords: [{ word: "meruňky", startIndex: 38, translation: "абрикосы", grammar: "meruňka — женský род, vzor žena, akuzativ мн.ч." }] },
              { speaker: "A", czech: "Dobře, vezmu si kilo meruněk. Kolik to celkem bude?", russian: "Хорошо, возьму кило абрикосов. Сколько всего будет?", keywords: [{ word: "meruněk", startIndex: 21, translation: "абрикосов (genitiv мн.ч.)", grammar: "meruňka — женský род, vzor žena, genitiv мн.ч." }] },
              { speaker: "B", czech: "Sto čtyřicet korun dohromady.", russian: "Сто сорок крон вместе.", keywords: [] }
            ]
          },
          {
            id: "shop_d4",
            title: "В торговом центре",
            lines: [
              { speaker: "A", czech: "Promiňte, kde najdu obchod s elektronikou?", russian: "Извините, где найти магазин электроники?", keywords: [{ word: "elektronikou", startIndex: 29, translation: "электроникой (instrumentál)", grammar: "elektronika — женský род, vzor žena, instrumentál" }] },
              { speaker: "B", czech: "Ve druhém patře, hned vedle eskalátoru.", russian: "На втором этаже, рядом с эскалатором.", keywords: [{ word: "patře", startIndex: 10, translation: "этаже (lokál)", grammar: "patro — средний род, vzor město, lokál" }] },
              { speaker: "A", czech: "Děkuji. A kde je nejbližší bankomat?", russian: "Спасибо. А где ближайший банкомат?", keywords: [{ word: "bankomat", startIndex: 27, translation: "банкомат", grammar: "bankomat — мужský род, vzor hrad" }] },
              { speaker: "B", czech: "V přízemí u hlavního vchodu.", russian: "На первом этаже у главного входа.", keywords: [{ word: "přízemí", startIndex: 2, translation: "первый этаж", grammar: "přízemí — средний род, vzor stavení" }] },
              { speaker: "A", czech: "A obchodní centrum zavírá v kolik?", russian: "А во сколько закрывается торговый центр?", keywords: [{ word: "zavírá", startIndex: 19, translation: "закрывается", grammar: "zavírat — глагол, 3-е лицо ед.ч." }] },
              { speaker: "B", czech: "V devět večer. Ale supermarket je otevřený do desíti.", russian: "В девять вечера. Но супермаркет открыт до десяти.", keywords: [{ word: "otevřený", startIndex: 34, translation: "открытый", grammar: "otevřený — причастие/прилагательное, tvrdý vzor" }] }
            ]
          },
          {
            id: "shop_d5",
            title: "Возврат товара",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych vrátit toto zboží.", russian: "Добрый день, я бы хотел вернуть этот товар.", keywords: [{ word: "zboží", startIndex: 34, translation: "товар", grammar: "zboží — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Máte účtenku a záruční list?", russian: "У вас есть чек и гарантийный талон?", keywords: [{ word: "účtenku", startIndex: 5, translation: "чек (akuzativ)", grammar: "účtenka — женský род, vzor žena, akuzativ" }] },
              { speaker: "A", czech: "Ano, tady je. Koupil jsem to před týdnem.", russian: "Да, вот. Купил это неделю назад.", keywords: [{ word: "Koupil", startIndex: 14, translation: "купил", grammar: "koupit — глагол совершенного вида, прошедшее время" }] },
              { speaker: "B", czech: "Jaký je důvod vrácení?", russian: "Какова причина возврата?", keywords: [{ word: "vrácení", startIndex: 14, translation: "возврата", grammar: "vrácení — средний род, vzor stavení" }] },
              { speaker: "A", czech: "Výrobek je vadný. Nefunguje správně.", russian: "Изделие бракованное. Не работает правильно.", keywords: [{ word: "vadný", startIndex: 11, translation: "бракованный, дефектный", grammar: "vadný — прилагательное, tvrdý vzor" }] },
              { speaker: "B", czech: "Rozumím. Vrátíme vám peníze nebo vyměníme zboží.", russian: "Понимаю. Вернём вам деньги или обменяем товар.", keywords: [{ word: "vyměníme", startIndex: 33, translation: "обменяем", grammar: "vyměnit — глагол совершенного вида, 1-е лицо мн.ч." }] }
            ]
          },
          {
            id: "shop_d6",
            title: "В книжном магазине",
            lines: [
              { speaker: "A", czech: "Dobrý den, hledám učebnici češtiny pro cizince.", russian: "Добрый день, ищу учебник чешского для иностранцев.", keywords: [{ word: "učebnici", startIndex: 18, translation: "учебник (akuzativ)", grammar: "učebnice — женský род, vzor růže, akuzativ" }] },
              { speaker: "B", czech: "Máme několik titulů. Jakou úroveň potřebujete?", russian: "У нас есть несколько изданий. Какой уровень вам нужен?", keywords: [{ word: "titulů", startIndex: 13, translation: "изданий (genitiv мн.ч.)", grammar: "titul — мужský род, vzor hrad, genitiv мн.ч." }] },
              { speaker: "A", czech: "Úroveň A2. A taky bych chtěl slovník.", russian: "Уровень A2. И ещё я бы хотел словарь.", keywords: [{ word: "slovník", startIndex: 29, translation: "словарь", grammar: "slovník — мужský род, vzor hrad" }] },
              { speaker: "B", czech: "Doporučuji tuto učebnici. Je velmi oblíbená.", russian: "Рекомендую этот учебник. Он очень популярный.", keywords: [{ word: "oblíbená", startIndex: 35, translation: "популярная", grammar: "oblíbený — прилагательное, tvrdý vzor, женский род" }] },
              { speaker: "A", czech: "Kolik stojí učebnice a slovník dohromady?", russian: "Сколько стоят учебник и словарь вместе?", keywords: [] },
              { speaker: "B", czech: "Šest set padesát korun. Zabalím vám to?", russian: "Шестьсот пятьдесят крон. Завернуть вам?", keywords: [{ word: "Zabalím", startIndex: 24, translation: "заверну, упакую", grammar: "zabalit — глагол совершенного вида, 1-е лицо" }] }
            ]
          },
          {
            id: "shop_d7",
            title: "Онлайн-заказ",
            lines: [
              { speaker: "A", czech: "Objednal jsem si balík přes internet. Kdy přijde?", russian: "Я заказал посылку через интернет. Когда она придёт?", keywords: [{ word: "Objednal", startIndex: 0, translation: "заказал", grammar: "objednat — глагол совершенного вида, прошедшее время" }] },
              { speaker: "B", czech: "Zadejte číslo objednávky, prosím.", russian: "Введите номер заказа, пожалуйста.", keywords: [{ word: "objednávky", startIndex: 14, translation: "заказа (genitiv)", grammar: "objednávka — женský род, vzor žena, genitiv" }] },
              { speaker: "A", czech: "Tady je. Objednal jsem to před třemi dny.", russian: "Вот. Я заказал это три дня назад.", keywords: [] },
              { speaker: "B", czech: "Zásilka je na cestě. Dorazí zítra.", russian: "Отправление в пути. Прибудет завтра.", keywords: [{ word: "Zásilka", startIndex: 0, translation: "отправление, посылка", grammar: "zásilka — женský род, vzor žena" }] },
              { speaker: "A", czech: "Mohu změnit doručovací adresu?", russian: "Могу я изменить адрес доставки?", keywords: [{ word: "doručovací", startIndex: 12, translation: "доставочный", grammar: "doručovací — прилагательное, jarní vzor" }] },
              { speaker: "B", czech: "Ano, ale musíte to udělat do dneška.", russian: "Да, но нужно это сделать до сегодняшнего дня.", keywords: [{ word: "dneška", startIndex: 29, translation: "сегодняшнего дня (genitiv)", grammar: "dnešek — мужský род, vzor hrad, genitiv" }] }
            ]
          }
        ]
      },
      "health": {
        title: "Здоровье и врач",
        dialogues: [
          {
            id: "health_d1",
            title: "На приёме у врача",
            lines: [
              { speaker: "A", czech: "Dobrý den, co vás trápí?", russian: "Добрый день, что вас беспокоит?", keywords: [{ word: "trápí", startIndex: 18, translation: "беспокоит, мучает", grammar: "trápit — глагол, 3-е лицо ед.ч." }] },
              { speaker: "B", czech: "Bolí mě hlava a mám rýmu.", russian: "У меня болит голова и насморк.", keywords: [{ word: "Bolí", startIndex: 0, translation: "болит", grammar: "bolet — глагол, 3-е лицо ед.ч." }] },
              { speaker: "A", czech: "Jak dlouho to trvá?", russian: "Как долго это продолжается?", keywords: [{ word: "trvá", startIndex: 14, translation: "длится, продолжается", grammar: "trvat — глагол, 3-е лицо ед.ч." }] },
              { speaker: "B", czech: "Asi tři dny. Mám taky teplotu.", russian: "Примерно три дня. У меня ещё температура.", keywords: [{ word: "teplotu", startIndex: 22, translation: "температуру (akuzativ)", grammar: "teplota — женский род, vzor žena, akuzativ" }] },
              { speaker: "A", czech: "Předepíšu vám léky. Berte je třikrát denně.", russian: "Выпишу вам лекарства. Принимайте их три раза в день.", keywords: [{ word: "Předepíšu", startIndex: 0, translation: "выпишу (рецепт)", grammar: "předepsat — глагол совершенного вида, 1-е лицо" }] },
              { speaker: "B", czech: "Děkuji. Potřebuji neschopenku?", russian: "Спасибо. Мне нужен больничный?", keywords: [{ word: "neschopenku", startIndex: 18, translation: "больничный лист (akuzativ)", grammar: "neschopenka — женский род, vzor žena, akuzativ" }] }
            ]
          },
          {
            id: "health_d2",
            title: "В аптеке",
            lines: [
              { speaker: "A", czech: "Dobrý den, potřebuji něco na bolest hlavy.", russian: "Добрый день, мне нужно что-нибудь от головной боли.", keywords: [{ word: "bolest", startIndex: 29, translation: "боль", grammar: "bolest — женский род, vzor kost" }] },
              { speaker: "B", czech: "Máte recept od lékaře?", russian: "У вас есть рецепт от врача?", keywords: [{ word: "lékaře", startIndex: 15, translation: "врача (genitiv)", grammar: "lékař — мужской род, vzor muž, genitiv" }] },
              { speaker: "A", czech: "Ne, nemám. Můžete mi doporučit něco bez receptu?", russian: "Нет. Можете мне порекомендовать что-нибудь без рецепта?", keywords: [{ word: "doporučit", startIndex: 21, translation: "порекомендовать", grammar: "doporučit — глагол совершенного вида" }] },
              { speaker: "B", czech: "Doporučuji tento lék. Berte dvě tablety denně.", russian: "Рекомендую это лекарство. Принимайте две таблетки в день.", keywords: [{ word: "tablety", startIndex: 32, translation: "таблетки (akuzativ мн.ч.)", grammar: "tableta — женский род, vzor žena, akuzativ мн.ч." }] },
              { speaker: "A", czech: "Kolik to stojí?", russian: "Сколько это стоит?", keywords: [] },
              { speaker: "B", czech: "Osmdesát korun. Přeji brzké uzdravení.", russian: "Восемьдесят крон. Желаю скорейшего выздоровления.", keywords: [{ word: "uzdravení", startIndex: 28, translation: "выздоровление", grammar: "uzdravení — средний род, vzor stavení" }] }
            ]
          },
          {
            id: "health_d3",
            title: "Подробный осмотр у врача",
            lines: [
              { speaker: "A", czech: "Dobrý den, posaďte se. Co vás trápí?", russian: "Добрый день, присаживайтесь. Что вас беспокоит?", keywords: [{ word: "posaďte", startIndex: 11, translation: "присядьте (императив)", grammar: "posadit se — возвратный глагол, императив" }] },
              { speaker: "B", czech: "Bolí mě záda a mám problémy s klouby.", russian: "У меня болит спина и проблемы с суставами.", keywords: [{ word: "klouby", startIndex: 30, translation: "суставами (instrumentál)", grammar: "kloub — мужской род, vzor hrad, instrumentál мн.ч." }] },
              { speaker: "A", czech: "Svlékněte se, prosím. Musím vás vyšetřit.", russian: "Разденьтесь, пожалуйста. Мне нужно вас осмотреть.", keywords: [{ word: "vyšetřit", startIndex: 32, translation: "осмотреть, обследовать", grammar: "vyšetřit — глагол совершенного вида" }] },
              { speaker: "B", czech: "Bolí to tady, když se ohnu.", russian: "Болит вот тут, когда наклоняюсь.", keywords: [{ word: "ohnu", startIndex: 22, translation: "наклонюсь", grammar: "ohnout se — возвратный глагол, 1-е лицо" }] },
              { speaker: "A", czech: "Pošlu vás na rentgen a odběr krve.", russian: "Направлю вас на рентген и анализ крови.", keywords: [{ word: "odběr", startIndex: 23, translation: "забор, взятие", grammar: "odběr — мужской род, vzor hrad" }] },
              { speaker: "B", czech: "Kdy budou výsledky?", russian: "Когда будут результаты?", keywords: [{ word: "výsledky", startIndex: 10, translation: "результаты", grammar: "výsledek — мужской род, vzor hrad, nominativ мн.ч." }] },
              { speaker: "A", czech: "Za týden. Zatím vám předepíšu léky na bolest.", russian: "Через неделю. Пока выпишу вам обезболивающее.", keywords: [{ word: "předepíšu", startIndex: 20, translation: "выпишу", grammar: "předepsat — совершенный вид, 1-е лицо" }] }
            ]
          },
          {
            id: "health_d4",
            title: "Подробный разговор в аптеке",
            lines: [
              { speaker: "A", czech: "Dobrý den, mám recept od lékaře.", russian: "Добрый день, у меня рецепт от врача.", keywords: [{ word: "recept", startIndex: 15, translation: "рецепт", grammar: "recept — мужской род, vzor hrad" }] },
              { speaker: "B", czech: "Ukažte mi ho, prosím. Tento lék máme na skladě.", russian: "Покажите мне его, пожалуйста. Это лекарство у нас есть.", keywords: [{ word: "skladě", startIndex: 40, translation: "складе (lokál)", grammar: "sklad — мужской род, vzor hrad, lokál" }] },
              { speaker: "A", czech: "Potřebuji taky kapky do nosu a sirup na kašel.", russian: "Мне ещё нужны капли в нос и сироп от кашля.", keywords: [{ word: "kapky", startIndex: 15, translation: "капли", grammar: "kapka — женский род, vzor žena, akuzativ мн.ч." }] },
              { speaker: "B", czech: "Doporučuji tyto kapky. A na kašel máme tento sirup.", russian: "Рекомендую эти капли. А от кашля у нас есть этот сироп.", keywords: [{ word: "Doporučuji", startIndex: 0, translation: "рекомендую", grammar: "doporučovat — несовершенный вид, 1-е лицо" }] },
              { speaker: "A", czech: "Máte nějakou mast na bolest zad?", russian: "У вас есть какая-нибудь мазь от боли в спине?", keywords: [{ word: "mast", startIndex: 13, translation: "мазь", grammar: "mast — женский род, vzor kost" }] },
              { speaker: "B", czech: "Ano, tato mast je velmi účinná. Nanášejte dvakrát denně.", russian: "Да, эта мазь очень эффективная. Наносите дважды в день.", keywords: [{ word: "účinná", startIndex: 24, translation: "эффективная", grammar: "účinný — прилагательное, tvrdý vzor, женский род" }] },
              { speaker: "A", czech: "Kolik to celkem stojí?", russian: "Сколько это всё стоит?", keywords: [] },
              { speaker: "B", czech: "Celkem tři sta padesát korun.", russian: "Всего триста пятьдесят крон.", keywords: [{ word: "Celkem", startIndex: 0, translation: "всего, в сумме", grammar: "celkem — наречие" }] }
            ]
          },
          {
            id: "health_d5",
            title: "У стоматолога",
            lines: [
              { speaker: "A", czech: "Dobrý den, bolí mě zub. Potřebuji ošetření.", russian: "Добрый день, у меня болит зуб. Мне нужно лечение.", keywords: [{ word: "ošetření", startIndex: 34, translation: "лечение, обработка", grammar: "ošetření — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Otevřete ústa, prosím. Podívám se na to.", russian: "Откройте рот, пожалуйста. Я посмотрю.", keywords: [{ word: "ústa", startIndex: 9, translation: "рот", grammar: "ústa — средний род, мн.ч., pomnožné" }] },
              { speaker: "A", czech: "Bolí to hlavně při jídle.", russian: "Болит в основном во время еды.", keywords: [{ word: "jídle", startIndex: 19, translation: "еде (lokál)", grammar: "jídlo — средний род, vzor město, lokál" }] },
              { speaker: "B", czech: "Máte kaz. Musím vám zub zaplombovat.", russian: "У вас кариес. Мне нужно запломбировать зуб.", keywords: [{ word: "zaplombovat", startIndex: 24, translation: "запломбировать", grammar: "zaplombovat — глагол совершенного вида" }] },
              { speaker: "A", czech: "Bude to bolet? Mám strach ze zubaře.", russian: "Будет больно? Я боюсь стоматолога.", keywords: [{ word: "zubaře", startIndex: 29, translation: "стоматолога (genitiv)", grammar: "zubař — мужský род, vzor muž, genitiv" }] },
              { speaker: "B", czech: "Nebojte se, dám vám znecitlivění. Nic neucítíte.", russian: "Не бойтесь, сделаю вам обезболивание. Ничего не почувствуете.", keywords: [{ word: "znecitlivění", startIndex: 20, translation: "обезболивание", grammar: "znecitlivění — средний род, vzor stavení" }] }
            ]
          },
          {
            id: "health_d6",
            title: "Вызов скорой",
            lines: [
              { speaker: "A", czech: "Haló, potřebuji záchranku! Manžel omdlel.", russian: "Алло, мне нужна скорая! Муж потерял сознание.", keywords: [{ word: "záchranku", startIndex: 16, translation: "скорую (akuzativ)", grammar: "záchranka — женský род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Jaká je vaše adresa? Posíláme sanitku.", russian: "Какой у вас адрес? Отправляем машину.", keywords: [{ word: "sanitku", startIndex: 30, translation: "машину скорой помощи (akuzativ)", grammar: "sanitka — женský род, vzor žena, akuzativ" }] },
              { speaker: "A", czech: "Karlova ulice číslo deset, třetí patro.", russian: "Улица Карлова, дом десять, третий этаж.", keywords: [] },
              { speaker: "B", czech: "Dýchá váš manžel? Je při vědomí?", russian: "Ваш муж дышит? Он в сознании?", keywords: [{ word: "vědomí", startIndex: 25, translation: "сознании (lokál)", grammar: "vědomí — средний род, vzor stavení, lokál" }] },
              { speaker: "A", czech: "Ano, dýchá, ale nereaguje. Prosím, pospěšte si!", russian: "Да, дышит, но не реагирует. Пожалуйста, поторопитесь!", keywords: [{ word: "pospěšte", startIndex: 35, translation: "поторопитесь (императив)", grammar: "pospěšit si — глагол, императив" }] },
              { speaker: "B", czech: "Sanitka bude u vás za pět minut. Zůstaňte na lince.", russian: "Скорая будет у вас через пять минут. Оставайтесь на линии.", keywords: [{ word: "lince", startIndex: 45, translation: "линии (lokál)", grammar: "linka — женský род, vzor žena, lokál" }] }
            ]
          },
          {
            id: "health_d7",
            title: "Запись к специалисту",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych se objednat k očnímu lékaři.", russian: "Добрый день, я бы хотел записаться к окулисту.", keywords: [{ word: "očnímu", startIndex: 36, translation: "глазному (dativ)", grammar: "oční — прилагательное, jarní vzor, dativ" }] },
              { speaker: "B", czech: "Máte doporučení od praktického lékaře?", russian: "У вас есть направление от терапевта?", keywords: [{ word: "doporučení", startIndex: 5, translation: "направление, рекомендация", grammar: "doporučení — средний род, vzor stavení" }] },
              { speaker: "A", czech: "Ano, tady je. Zhoršil se mi zrak.", russian: "Да, вот. У меня ухудшилось зрение.", keywords: [{ word: "zrak", startIndex: 28, translation: "зрение", grammar: "zrak — мужský род, vzor hrad" }] },
              { speaker: "B", czech: "Nejbližší volný termín je za dva týdny.", russian: "Ближайшая свободная дата через две недели.", keywords: [{ word: "termín", startIndex: 16, translation: "дата, срок", grammar: "termín — мужský род, vzor hrad" }] },
              { speaker: "A", czech: "Nemáte nic dříve? Je to dost naléhavé.", russian: "Нет ничего раньше? Это довольно срочно.", keywords: [{ word: "naléhavé", startIndex: 29, translation: "срочное, неотложное", grammar: "naléhavý — прилагательное, tvrdý vzor" }] },
              { speaker: "B", czech: "Zkusím vás zapsat na čtvrtek jako náhradníka.", russian: "Попробую записать вас на четверг как запасного.", keywords: [{ word: "náhradníka", startIndex: 34, translation: "запасного (akuzativ)", grammar: "náhradník — мужský род, vzor pán, akuzativ" }] }
            ]
          }
        ]
      },
      "transport": {
        title: "Транспорт и путешествия",
        dialogues: [
          {
            id: "trans_d1",
            title: "На железнодорожном вокзале",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych jízdenku do Brna.", russian: "Добрый день, я бы хотел билет до Брна.", keywords: [{ word: "jízdenku", startIndex: 22, translation: "билет (akuzativ)", grammar: "jízdenka — женский род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Jednosměrnou nebo zpáteční?", russian: "В одну сторону или туда-обратно?", keywords: [{ word: "zpáteční", startIndex: 18, translation: "обратный, туда-обратно", grammar: "zpáteční — прилагательное, jarní vzor" }] },
              { speaker: "A", czech: "Zpáteční, prosím. Kdy jede nejbližší vlak?", russian: "Туда-обратно, пожалуйста. Когда ближайший поезд?", keywords: [{ word: "nejbližší", startIndex: 27, translation: "ближайший (превосходная степень)", grammar: "blízký — прилагательное, превосходная степень" }] },
              { speaker: "B", czech: "Vlak jede v deset hodin z nástupiště číslo tři.", russian: "Поезд отправляется в десять часов с платформы номер три.", keywords: [{ word: "nástupiště", startIndex: 26, translation: "платформа, перрон (genitiv)", grammar: "nástupiště — средний род, vzor moře" }] },
              { speaker: "A", czech: "Kolik stojí zpáteční jízdenka?", russian: "Сколько стоит билет туда-обратно?", keywords: [] },
              { speaker: "B", czech: "Tři sta padesát korun. Máte slevu na ISIC?", russian: "Триста пятьдесят крон. У вас есть скидка по ISIC?", keywords: [{ word: "slevu", startIndex: 28, translation: "скидку (akuzativ)", grammar: "sleva — женский род, vzor žena, akuzativ" }] }
            ]
          },
          {
            id: "trans_d2",
            title: "В городском транспорте",
            lines: [
              { speaker: "A", czech: "Promiňte, jede tenhle autobus na Hlavní nádraží?", russian: "Извините, этот автобус едет на Главный вокзал?", keywords: [{ word: "Promiňte", startIndex: 0, translation: "извините", grammar: "prominout — глагол, императив, формальная форма" }] },
              { speaker: "B", czech: "Ne, musíte jet tramvají číslo pět.", russian: "Нет, вам нужно ехать трамваем номер пять.", keywords: [{ word: "tramvají", startIndex: 15, translation: "трамваем (instrumentál)", grammar: "tramvaj — женский род, vzor píseň, instrumentál" }] },
              { speaker: "A", czech: "Kde je nejbližší zastávka tramvaje?", russian: "Где ближайшая остановка трамвая?", keywords: [{ word: "zastávka", startIndex: 17, translation: "остановка", grammar: "zastávka — женский род, vzor žena" }] },
              { speaker: "B", czech: "Jděte rovně a pak doprava. Je to asi pět minut.", russian: "Идите прямо, потом направо. Это примерно пять минут.", keywords: [{ word: "doprava", startIndex: 18, translation: "направо", grammar: "doprava — наречие направления" }] },
              { speaker: "A", czech: "Děkuji mnohokrát za pomoc.", russian: "Большое спасибо за помощь.", keywords: [{ word: "pomoc", startIndex: 20, translation: "помощь (akuzativ)", grammar: "pomoc — женский род, vzor kost" }] }
            ]
          },
          {
            id: "trans_d3",
            title: "В такси",
            lines: [
              { speaker: "A", czech: "Dobrý den, potřebuji jet na letiště.", russian: "Добрый день, мне нужно на аэропорт.", keywords: [{ word: "letiště", startIndex: 28, translation: "аэропорт (akuzativ)", grammar: "letiště — средний род, vzor moře" }] },
              { speaker: "B", czech: "Na které letiště? Ruzyně nebo Pardubice?", russian: "В какой аэропорт? Рузыне или Пардубице?", keywords: [] },
              { speaker: "A", czech: "Na Ruzyni, prosím. Kolik to bude stát?", russian: "В Рузыне, пожалуйста. Сколько это будет стоить?", keywords: [{ word: "Ruzyni", startIndex: 3, translation: "Рузыне (akuzativ)", grammar: "Ruzyně — женský род, vzor růže, akuzativ" }] },
              { speaker: "B", czech: "Asi šest set korun. Záleží na provozu.", russian: "Примерно шестьсот крон. Зависит от трафика.", keywords: [{ word: "provozu", startIndex: 30, translation: "движении, трафике (lokál)", grammar: "provoz — мужský род, vzor hrad, lokál" }] },
              { speaker: "A", czech: "Můžete otevřít kufr? Mám dva kufry.", russian: "Можете открыть багажник? У меня два чемодана.", keywords: [{ word: "kufry", startIndex: 29, translation: "чемодана (akuzativ мн.ч.)", grammar: "kufr — мужský род, vzor hrad, akuzativ мн.ч." }] },
              { speaker: "B", czech: "Samozřejmě. Budeme tam za třicet minut.", russian: "Конечно. Будем там через тридцать минут.", keywords: [{ word: "minut", startIndex: 33, translation: "минут (genitiv мн.ч.)", grammar: "minuta — женský род, vzor žena, genitiv мн.ч." }] }
            ]
          },
          {
            id: "trans_d4",
            title: "Аренда автомобиля",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych si pronajmout auto na týden.", russian: "Добрый день, я бы хотел арендовать машину на неделю.", keywords: [{ word: "pronajmout", startIndex: 25, translation: "арендовать", grammar: "pronajmout — глагол совершенного вида" }] },
              { speaker: "B", czech: "Máte řidičský průkaz? Jaký typ auta preferujete?", russian: "У вас есть водительское удостоверение? Какой тип машины предпочитаете?", keywords: [{ word: "řidičský", startIndex: 5, translation: "водительский", grammar: "řidičský — прилагательное, tvrdý vzor" }] },
              { speaker: "A", czech: "Tady je můj průkaz. Chtěl bych malé auto.", russian: "Вот моё удостоверение. Я бы хотел маленькую машину.", keywords: [] },
              { speaker: "B", czech: "Máme Škodu Fabii za pět set korun denně.", russian: "У нас есть Шкода Фабия за пятьсот крон в день.", keywords: [{ word: "denně", startIndex: 34, translation: "в день, ежедневно", grammar: "denně — наречие" }] },
              { speaker: "A", czech: "Je v ceně pojištění?", russian: "Страховка включена в стоимость?", keywords: [{ word: "pojištění", startIndex: 10, translation: "страховка", grammar: "pojištění — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Ano, základní pojištění je v ceně. Plná nádrž je povinná.", russian: "Да, базовая страховка включена. Полный бак обязателен.", keywords: [{ word: "povinná", startIndex: 49, translation: "обязательная", grammar: "povinný — прилагательное, tvrdý vzor, женский род" }] }
            ]
          },
          {
            id: "trans_d5",
            title: "На автобусной остановке",
            lines: [
              { speaker: "A", czech: "Promiňte, kdy jede autobus číslo dvacet dva?", russian: "Извините, когда идёт автобус номер двадцать два?", keywords: [{ word: "autobus", startIndex: 19, translation: "автобус", grammar: "autobus — мужský род, vzor hrad" }] },
              { speaker: "B", czech: "Jede každých patnáct minut. Další bude za pět minut.", russian: "Ходит каждые пятнадцать минут. Следующий через пять минут.", keywords: [{ word: "Další", startIndex: 28, translation: "следующий", grammar: "další — прилагательное, jarní vzor" }] },
              { speaker: "A", czech: "Jede ten autobus k nemocnici?", russian: "Этот автобус едет к больнице?", keywords: [{ word: "nemocnici", startIndex: 19, translation: "больнице (dativ)", grammar: "nemocnice — женský род, vzor růže, dativ" }] },
              { speaker: "B", czech: "Ano, ale musíte přestoupit na zastávce Florenc.", russian: "Да, но нужно пересесть на остановке Флоренц.", keywords: [{ word: "přestoupit", startIndex: 16, translation: "пересесть", grammar: "přestoupit — глагол совершенного вида" }] },
              { speaker: "A", czech: "Kde si koupím jízdenku?", russian: "Где купить билет?", keywords: [{ word: "jízdenku", startIndex: 14, translation: "билет (akuzativ)", grammar: "jízdenka — женský род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "V automatu tady nebo přes aplikaci v mobilu.", russian: "В автомате здесь или через приложение в телефоне.", keywords: [{ word: "automatu", startIndex: 2, translation: "автомате (lokál)", grammar: "automat — мужský род, vzor hrad, lokál" }] }
            ]
          },
          {
            id: "trans_d6",
            title: "В аэропорту",
            lines: [
              { speaker: "A", czech: "Dobrý den, kde je přepážka pro odbavení?", russian: "Добрый день, где стойка регистрации?", keywords: [{ word: "přepážka", startIndex: 18, translation: "стойка, окошко", grammar: "přepážka — женský род, vzor žena" }] },
              { speaker: "B", czech: "Let do Moskvy? Přepážka číslo dvanáct.", russian: "Рейс в Москву? Стойка номер двенадцать.", keywords: [{ word: "Let", startIndex: 0, translation: "рейс, полёт", grammar: "let — мужský род, vzor hrad" }] },
              { speaker: "A", czech: "Mám jenom příruční zavazadlo.", russian: "У меня только ручная кладь.", keywords: [{ word: "zavazadlo", startIndex: 19, translation: "багаж, чемодан", grammar: "zavazadlo — средний род, vzor město" }] },
              { speaker: "B", czech: "Tady je vaše palubní vstupenka. Nástup je ve čtrnáct hodin.", russian: "Вот ваш посадочный талон. Посадка в четырнадцать часов.", keywords: [{ word: "vstupenka", startIndex: 21, translation: "билет, талон", grammar: "vstupenka — женský род, vzor žena" }] },
              { speaker: "A", czech: "Kde je bezpečnostní kontrola?", russian: "Где контроль безопасности?", keywords: [{ word: "bezpečnostní", startIndex: 7, translation: "безопасности (прилагательное)", grammar: "bezpečnostní — прилагательное, jarní vzor" }] },
              { speaker: "B", czech: "Jděte rovně a pak doleva. Příjemný let!", russian: "Идите прямо, потом налево. Приятного полёта!", keywords: [] }
            ]
          },
          {
            id: "trans_d7",
            title: "Покупка проездного",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych měsíční kupon na MHD.", russian: "Добрый день, я бы хотел месячный проездной на общественный транспорт.", keywords: [{ word: "kupon", startIndex: 30, translation: "проездной, купон", grammar: "kupon — мужský род, vzor hrad" }] },
              { speaker: "B", czech: "Potřebuji váš průkaz totožnosti a fotografii.", russian: "Мне нужно ваше удостоверение личности и фотография.", keywords: [{ word: "fotografii", startIndex: 34, translation: "фотографию (akuzativ)", grammar: "fotografie — женský род, vzor růže, akuzativ" }] },
              { speaker: "A", czech: "Tady je. Kolik stojí měsíční kupon?", russian: "Вот. Сколько стоит месячный проездной?", keywords: [] },
              { speaker: "B", czech: "Pět set padesát korun. Platí pro metro, tramvaj i autobus.", russian: "Пятьсот пятьдесят крон. Действует на метро, трамвай и автобус.", keywords: [{ word: "Platí", startIndex: 23, translation: "действует", grammar: "platit — глагол, 3-е лицо ед.ч." }] },
              { speaker: "A", czech: "Mohu platit kartou?", russian: "Могу заплатить картой?", keywords: [{ word: "kartou", startIndex: 12, translation: "картой (instrumentál)", grammar: "karta — женský род, vzor žena, instrumentál" }] },
              { speaker: "B", czech: "Ano. Kupon platí od prvního do posledního dne v měsíci.", russian: "Да. Проездной действует с первого по последний день месяца.", keywords: [{ word: "posledního", startIndex: 31, translation: "последнего (genitiv)", grammar: "poslední — прилагательное, jarní vzor, genitiv" }] }
            ]
          }
        ]
      },
      "housing": {
        title: "Жильё и дом",
        dialogues: [
          {
            id: "house_d1",
            title: "Аренда квартиры",
            lines: [
              { speaker: "A", czech: "Dobrý den, volám ohledně inzerátu na byt.", russian: "Добрый день, звоню по поводу объявления о квартире.", keywords: [{ word: "inzerátu", startIndex: 25, translation: "объявления (genitiv)", grammar: "inzerát — мужской род, vzor hrad, genitiv" }] },
              { speaker: "B", czech: "Ano, byt je stále volný. Chcete se přijít podívat?", russian: "Да, квартира ещё свободна. Хотите прийти посмотреть?", keywords: [{ word: "volný", startIndex: 18, translation: "свободный", grammar: "volný — прилагательное, tvrdý vzor" }] },
              { speaker: "A", czech: "Ano, prosím. Kolik je nájem měsíčně?", russian: "Да, пожалуйста. Сколько аренда в месяц?", keywords: [{ word: "nájem", startIndex: 22, translation: "аренда, наём", grammar: "nájem — мужской род, vzor hrad" }] },
              { speaker: "B", czech: "Dvanáct tisíc korun plus energie.", russian: "Двенадцать тысяч крон плюс коммунальные услуги.", keywords: [{ word: "energie", startIndex: 25, translation: "энергия, коммунальные услуги", grammar: "energie — женский род, vzor růže" }] },
              { speaker: "A", czech: "Kolik má byt pokojů?", russian: "Сколько в квартире комнат?", keywords: [{ word: "pokojů", startIndex: 13, translation: "комнат (genitiv мн.ч.)", grammar: "pokoj — мужской род, vzor hrad, genitiv мн.ч." }] },
              { speaker: "B", czech: "Dva pokoje, kuchyň a koupelna. Je to blízko metra.", russian: "Две комнаты, кухня и ванная. Это рядом с метро.", keywords: [{ word: "koupelna", startIndex: 21, translation: "ванная комната", grammar: "koupelna — женский род, vzor žena" }] }
            ]
          },
          {
            id: "house_d2",
            title: "Проблемы в квартире",
            lines: [
              { speaker: "A", czech: "Dobrý den, volám kvůli problému v bytě.", russian: "Добрый день, звоню из-за проблемы в квартире.", keywords: [{ word: "problému", startIndex: 23, translation: "проблемы (dativ)", grammar: "problém — мужской род, vzor hrad, dativ" }] },
              { speaker: "B", czech: "Co se stalo?", russian: "Что случилось?", keywords: [] },
              { speaker: "A", czech: "Neteče teplá voda a topení nefunguje.", russian: "Не течёт горячая вода и отопление не работает.", keywords: [{ word: "topení", startIndex: 20, translation: "отопление", grammar: "topení — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Pošlu tam instalatéra dnes odpoledne.", russian: "Пришлю туда сантехника сегодня после обеда.", keywords: [{ word: "instalatéra", startIndex: 10, translation: "сантехника (akuzativ)", grammar: "instalatér — мужской род, одушевлённый, vzor pán, akuzativ" }] },
              { speaker: "A", czech: "Děkuji. Budu doma od dvou hodin.", russian: "Спасибо. Буду дома с двух часов.", keywords: [{ word: "hodin", startIndex: 26, translation: "часов (genitiv мн.ч.)", grammar: "hodina — женский род, vzor žena, genitiv мн.ч." }] }
            ]
          },
          {
            id: "house_d3",
            title: "У риелтора",
            lines: [
              { speaker: "A", czech: "Dobrý den, hledám byt k pronájmu v centru Prahy.", russian: "Добрый день, ищу квартиру в аренду в центре Праги.", keywords: [{ word: "pronájmu", startIndex: 24, translation: "аренде (dativ)", grammar: "pronájem — мужský род, vzor hrad, dativ" }] },
              { speaker: "B", czech: "Jaký rozpočet máte na nájem?", russian: "Какой у вас бюджет на аренду?", keywords: [{ word: "rozpočet", startIndex: 5, translation: "бюджет", grammar: "rozpočet — мужský род, vzor hrad" }] },
              { speaker: "A", czech: "Maximálně patnáct tisíc korun měsíčně.", russian: "Максимум пятнадцать тысяч крон в месяц.", keywords: [{ word: "měsíčně", startIndex: 30, translation: "в месяц, ежемесячно", grammar: "měsíčně — наречие" }] },
              { speaker: "B", czech: "Mám pro vás byt dva plus jedna na Vinohradech.", russian: "У меня для вас двухкомнатная квартира на Виноградах.", keywords: [{ word: "Vinohradech", startIndex: 34, translation: "Виноградах (lokál)", grammar: "Vinohrady — мужský род, мн.ч., lokál" }] },
              { speaker: "A", czech: "Kdy si ho mohu prohlédnout?", russian: "Когда я могу его посмотреть?", keywords: [{ word: "prohlédnout", startIndex: 15, translation: "осмотреть", grammar: "prohlédnout — глагол совершенного вида" }] },
              { speaker: "B", czech: "Zítra v deset hodin. Pošlu vám adresu.", russian: "Завтра в десять часов. Пришлю вам адрес.", keywords: [] }
            ]
          },
          {
            id: "house_d4",
            title: "Ремонт в квартире",
            lines: [
              { speaker: "A", czech: "Potřebujeme vymalovat celý byt.", russian: "Нам нужно покрасить всю квартиру.", keywords: [{ word: "vymalovat", startIndex: 12, translation: "покрасить, побелить", grammar: "vymalovat — глагол совершенного вида" }] },
              { speaker: "B", czech: "Kolik máte pokojů? A jakou barvu chcete?", russian: "Сколько у вас комнат? И какой цвет хотите?", keywords: [{ word: "barvu", startIndex: 27, translation: "цвет (akuzativ)", grammar: "barva — женský род, vzor žena, akuzativ" }] },
              { speaker: "A", czech: "Tři pokoje a chodbu. Bílou barvu, prosím.", russian: "Три комнаты и коридор. Белый цвет, пожалуйста.", keywords: [{ word: "chodbu", startIndex: 13, translation: "коридор (akuzativ)", grammar: "chodba — женský род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Bude to trvat asi tři dny. Musíte vystěhovat nábytek.", russian: "Это займёт примерно три дня. Нужно вынести мебель.", keywords: [{ word: "nábytek", startIndex: 45, translation: "мебель (akuzativ)", grammar: "nábytek — мужský род, vzor hrad" }] },
              { speaker: "A", czech: "Kolik to bude stát včetně materiálu?", russian: "Сколько это будет стоить включая материал?", keywords: [{ word: "materiálu", startIndex: 26, translation: "материала (genitiv)", grammar: "materiál — мужský род, vzor hrad, genitiv" }] },
              { speaker: "B", czech: "Deset tisíc korun za všechno.", russian: "Десять тысяч крон за всё.", keywords: [] }
            ]
          },
          {
            id: "house_d5",
            title: "Собрание жильцов",
            lines: [
              { speaker: "A", czech: "Dobrý večer, dnes máme schůzi vlastníků bytů.", russian: "Добрый вечер, сегодня у нас собрание собственников квартир.", keywords: [{ word: "vlastníků", startIndex: 30, translation: "собственников (genitiv мн.ч.)", grammar: "vlastník — мужský род, vzor pán, genitiv мн.ч." }] },
              { speaker: "B", czech: "O čem budeme dnes jednat?", russian: "О чём будем сегодня говорить?", keywords: [{ word: "jednat", startIndex: 18, translation: "обсуждать, вести переговоры", grammar: "jednat — глагол, инфинитив" }] },
              { speaker: "A", czech: "Potřebujeme opravit střechu a výtah.", russian: "Нам нужно починить крышу и лифт.", keywords: [{ word: "střechu", startIndex: 20, translation: "крышу (akuzativ)", grammar: "střecha — женský род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Kolik to bude stát? Máme dost peněz ve fondu?", russian: "Сколько это будет стоить? У нас достаточно денег в фонде?", keywords: [{ word: "fondu", startIndex: 39, translation: "фонде (lokál)", grammar: "fond — мужský род, vzor hrad, lokál" }] },
              { speaker: "A", czech: "Oprava střechy stojí dvě stě tisíc korun.", russian: "Ремонт крыши стоит двести тысяч крон.", keywords: [{ word: "Oprava", startIndex: 0, translation: "ремонт", grammar: "oprava — женský род, vzor žena" }] },
              { speaker: "B", czech: "Musíme hlasovat. Kdo je pro opravu?", russian: "Нужно голосовать. Кто за ремонт?", keywords: [{ word: "hlasovat", startIndex: 7, translation: "голосовать", grammar: "hlasovat — глагол, инфинитив" }] }
            ]
          },
          {
            id: "house_d6",
            title: "Переезд",
            lines: [
              { speaker: "A", czech: "Příští týden se stěhujeme do nového bytu.", russian: "На следующей неделе переезжаем в новую квартиру.", keywords: [{ word: "stěhujeme", startIndex: 16, translation: "переезжаем", grammar: "stěhovat se — возвратный глагол, 1-е лицо мн.ч." }] },
              { speaker: "B", czech: "Potřebujete stěhovací firmu?", russian: "Вам нужна транспортная компания?", keywords: [{ word: "stěhovací", startIndex: 12, translation: "переездная, транспортная", grammar: "stěhovací — прилагательное, jarní vzor" }] },
              { speaker: "A", czech: "Ano, máme hodně nábytku a krabic.", russian: "Да, у нас много мебели и коробок.", keywords: [{ word: "krabic", startIndex: 26, translation: "коробок (genitiv мн.ч.)", grammar: "krabice — женský род, vzor růže, genitiv мн.ч." }] },
              { speaker: "B", czech: "Doporučuji firmu, která stěhovala nás. Byli spolehliví.", russian: "Рекомендую фирму, которая перевозила нас. Были надёжные.", keywords: [{ word: "spolehliví", startIndex: 44, translation: "надёжные", grammar: "spolehlivý — прилагательное, tvrdý vzor, мн.ч." }] },
              { speaker: "A", czech: "Kolik to stálo?", russian: "Сколько это стоило?", keywords: [] },
              { speaker: "B", czech: "Asi pět tisíc korun. Záleží na vzdálenosti.", russian: "Примерно пять тысяч крон. Зависит от расстояния.", keywords: [{ word: "vzdálenosti", startIndex: 31, translation: "расстояния (genitiv)", grammar: "vzdálenost — женský род, vzor kost, genitiv" }] }
            ]
          },
          {
            id: "house_d7",
            title: "Проблемы с соседями",
            lines: [
              { speaker: "A", czech: "Dobrý den, chci si stěžovat na sousedy.", russian: "Добрый день, хочу пожаловаться на соседей.", keywords: [{ word: "stěžovat", startIndex: 19, translation: "жаловаться", grammar: "stěžovat si — возвратный глагол" }] },
              { speaker: "B", czech: "Co se děje? Jaký je problém?", russian: "Что происходит? В чём проблема?", keywords: [] },
              { speaker: "A", czech: "Sousedé nahoře dělají hluk každou noc.", russian: "Соседи сверху шумят каждую ночь.", keywords: [{ word: "hluk", startIndex: 22, translation: "шум", grammar: "hluk — мужský род, vzor hrad" }] },
              { speaker: "B", czech: "Zkusili jste s nimi mluvit?", russian: "Вы пробовали с ними поговорить?", keywords: [{ word: "Zkusili", startIndex: 0, translation: "пробовали", grammar: "zkusit — глагол совершенного вида, прошедшее время мн.ч." }] },
              { speaker: "A", czech: "Ano, ale nepomohlo to. Hluk pokračuje.", russian: "Да, но не помогло. Шум продолжается.", keywords: [{ word: "pokračuje", startIndex: 28, translation: "продолжается", grammar: "pokračovat — глагол, 3-е лицо ед.ч." }] },
              { speaker: "B", czech: "Napište písemnou stížnost správci domu.", russian: "Напишите письменную жалобу управляющему дома.", keywords: [{ word: "stížnost", startIndex: 17, translation: "жалобу (akuzativ)", grammar: "stížnost — женský род, vzor kost, akuzativ" }] }
            ]
          }
        ]
      },
      "work": {
        title: "Работа и профессии",
        dialogues: [
          {
            id: "work_d1",
            title: "Собеседование на работу",
            lines: [
              { speaker: "A", czech: "Dobrý den, posaďte se, prosím. Řekněte mi o sobě.", russian: "Добрый день, присаживайтесь. Расскажите о себе.", keywords: [{ word: "posaďte", startIndex: 11, translation: "присядьте (императив)", grammar: "posadit se — возвратный глагол, императив, формальная форма" }] },
              { speaker: "B", czech: "Jmenuji se Pavel Novák. Pracoval jsem jako programátor.", russian: "Меня зовут Павел Новак. Я работал программистом.", keywords: [{ word: "Pracoval", startIndex: 24, translation: "работал", grammar: "pracovat — глагол, прошедшее время, мужской род" }] },
              { speaker: "A", czech: "Jaké máte zkušenosti?", russian: "Какой у вас опыт?", keywords: [{ word: "zkušenosti", startIndex: 10, translation: "опыт (akuzativ мн.ч.)", grammar: "zkušenost — женский род, vzor kost, akuzativ мн.ч." }] },
              { speaker: "B", czech: "Mám pět let praxe. Mluvím česky a anglicky.", russian: "У меня пять лет опыта. Говорю по-чешски и по-английски.", keywords: [{ word: "praxe", startIndex: 12, translation: "практика, опыт (genitiv)", grammar: "praxe — женский род, vzor růže" }] },
              { speaker: "A", czech: "Kdy můžete nastoupit?", russian: "Когда вы можете приступить?", keywords: [{ word: "nastoupit", startIndex: 11, translation: "приступить, начать работу", grammar: "nastoupit — глагол совершенного вида" }] },
              { speaker: "B", czech: "Mohu nastoupit od příštího měsíce.", russian: "Могу приступить со следующего месяца.", keywords: [{ word: "příštího", startIndex: 18, translation: "следующего (genitiv)", grammar: "příští — прилагательное, jarní vzor, genitiv" }] }
            ]
          },
          {
            id: "work_d2",
            title: "Разговор с коллегой",
            lines: [
              { speaker: "A", czech: "Ahoj, jak se ti líbí nová práce?", russian: "Привет, как тебе нравится новая работа?", keywords: [{ word: "líbí", startIndex: 16, translation: "нравится", grammar: "líbit se — возвратный глагол, 3-е лицо ед.ч." }] },
              { speaker: "B", czech: "Je to fajn. Kolegové jsou milí a šéf je v pohodě.", russian: "Хорошо. Коллеги милые и начальник нормальный.", keywords: [{ word: "Kolegové", startIndex: 12, translation: "коллеги (nominativ мн.ч.)", grammar: "kolega — мужской род, vzor předseda, nominativ мн.ч." }] },
              { speaker: "A", czech: "Kolik hodin týdně pracuješ?", russian: "Сколько часов в неделю работаешь?", keywords: [{ word: "týdně", startIndex: 12, translation: "в неделю", grammar: "týdně — наречие, от týden (неделя)" }] },
              { speaker: "B", czech: "Čtyřicet hodin. Mám pružnou pracovní dobu.", russian: "Сорок часов. У меня гибкий рабочий график.", keywords: [{ word: "pružnou", startIndex: 20, translation: "гибкую (akuzativ)", grammar: "pružný — прилагательное, tvrdý vzor, akuzativ жен.род" }] },
              { speaker: "A", czech: "To je super. A máš nějaké benefity?", russian: "Это здорово. А у тебя есть какие-нибудь бонусы?", keywords: [] },
              { speaker: "B", czech: "Ano, stravenky a pět týdnů dovolené.", russian: "Да, талоны на обед и пять недель отпуска.", keywords: [{ word: "dovolené", startIndex: 27, translation: "отпуска (genitiv)", grammar: "dovolená — женский род, vzor žena, genitiv" }] }
            ]
          },
          {
            id: "work_d3",
            title: "Первый день на работе",
            lines: [
              { speaker: "A", czech: "Vítejte v naší firmě. Já jsem váš vedoucí.", russian: "Добро пожаловать в нашу фирму. Я ваш руководитель.", keywords: [{ word: "vedoucí", startIndex: 34, translation: "руководитель", grammar: "vedoucí — мужský/женský род, jarní vzor" }] },
              { speaker: "B", czech: "Děkuji. Těším se na spolupráci.", russian: "Спасибо. Жду сотрудничества с нетерпением.", keywords: [{ word: "spolupráci", startIndex: 20, translation: "сотрудничество (akuzativ)", grammar: "spolupráce — женský род, vzor růže, akuzativ" }] },
              { speaker: "A", czech: "Tady je váš stůl a počítač. Heslo dostanete od IT.", russian: "Вот ваш стол и компьютер. Пароль получите от IT.", keywords: [{ word: "Heslo", startIndex: 28, translation: "пароль", grammar: "heslo — средний род, vzor město" }] },
              { speaker: "B", czech: "Kde je kuchyňka a toalety?", russian: "Где кухня и туалеты?", keywords: [{ word: "kuchyňka", startIndex: 7, translation: "кухонька, кухня", grammar: "kuchyňka — женský род, vzor žena" }] },
              { speaker: "A", czech: "Na konci chodby vlevo. Oběd je od dvanácti do jedné.", russian: "В конце коридора налево. Обед с двенадцати до часу.", keywords: [{ word: "chodby", startIndex: 9, translation: "коридора (genitiv)", grammar: "chodba — женský род, vzor žena, genitiv" }] },
              { speaker: "B", czech: "Rozumím. Kdy mám první poradu?", russian: "Понятно. Когда у меня первое совещание?", keywords: [{ word: "poradu", startIndex: 23, translation: "совещание (akuzativ)", grammar: "porada — женský род, vzor žena, akuzativ" }] }
            ]
          },
          {
            id: "work_d4",
            title: "Обсуждение проекта",
            lines: [
              { speaker: "A", czech: "Musíme dokončit projekt do konce měsíce.", russian: "Нам нужно завершить проект до конца месяца.", keywords: [{ word: "dokončit", startIndex: 7, translation: "завершить", grammar: "dokončit — глагол совершенного вида" }] },
              { speaker: "B", czech: "Kolik času ještě potřebujeme?", russian: "Сколько времени нам ещё нужно?", keywords: [] },
              { speaker: "A", czech: "Asi dva týdny. Rozdělíme si úkoly.", russian: "Примерно две недели. Разделим задачи.", keywords: [{ word: "úkoly", startIndex: 28, translation: "задачи (akuzativ мн.ч.)", grammar: "úkol — мужský род, vzor hrad, akuzativ мн.ч." }] },
              { speaker: "B", czech: "Já připravím prezentaci a ty zprávu pro klienta.", russian: "Я подготовлю презентацию, а ты отчёт для клиента.", keywords: [{ word: "prezentaci", startIndex: 13, translation: "презентацию (akuzativ)", grammar: "prezentace — женský род, vzor růže, akuzativ" }] },
              { speaker: "A", czech: "Dobrý plán. Sejdeme se ve středu na poradě.", russian: "Хороший план. Встретимся в среду на совещании.", keywords: [{ word: "poradě", startIndex: 36, translation: "совещании (lokál)", grammar: "porada — женský род, vzor žena, lokál" }] },
              { speaker: "B", czech: "Jasně. Pošlu ti návrh e-mailem.", russian: "Ясно. Пришлю тебе предложение по электронной почте.", keywords: [{ word: "návrh", startIndex: 16, translation: "предложение, проект", grammar: "návrh — мужský род, vzor hrad" }] }
            ]
          },
          {
            id: "work_d5",
            title: "Просьба об отпуске",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych si vzít dovolenou.", russian: "Добрый день, я бы хотел взять отпуск.", keywords: [{ word: "dovolenou", startIndex: 30, translation: "отпуск (akuzativ)", grammar: "dovolená — женský род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Na kdy a kolik dní?", russian: "На когда и сколько дней?", keywords: [] },
              { speaker: "A", czech: "Od patnáctého do dvacátého července. Pět pracovních dní.", russian: "С пятнадцатого по двадцатое июля. Пять рабочих дней.", keywords: [{ word: "pracovních", startIndex: 41, translation: "рабочих (genitiv мн.ч.)", grammar: "pracovní — прилагательное, jarní vzor, genitiv мн.ч." }] },
              { speaker: "B", czech: "Musím zkontrolovat, jestli vás někdo zastoupí.", russian: "Мне нужно проверить, сможет ли вас кто-то заменить.", keywords: [{ word: "zastoupí", startIndex: 37, translation: "заменит", grammar: "zastoupit — глагол совершенного вида, 3-е лицо" }] },
              { speaker: "A", czech: "Kolega Martin souhlasil, že mě zastoupí.", russian: "Коллега Мартин согласился меня заменить.", keywords: [{ word: "souhlasil", startIndex: 14, translation: "согласился", grammar: "souhlasit — глагол, прошедшее время" }] },
              { speaker: "B", czech: "Dobře, schvaluji. Vyplňte formulář na dovolenou.", russian: "Хорошо, одобряю. Заполните бланк на отпуск.", keywords: [{ word: "schvaluji", startIndex: 7, translation: "одобряю", grammar: "schvalovat — глагол, 1-е лицо ед.ч." }] }
            ]
          },
          {
            id: "work_d6",
            title: "Увольнение",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych podat výpověď.", russian: "Добрый день, я бы хотел подать заявление об увольнении.", keywords: [{ word: "výpověď", startIndex: 28, translation: "заявление об увольнении", grammar: "výpověď — женský род, vzor píseň" }] },
              { speaker: "B", czech: "To mě mrzí. Mohu se zeptat proč?", russian: "Мне жаль. Могу спросить почему?", keywords: [{ word: "mrzí", startIndex: 6, translation: "жаль, огорчает", grammar: "mrzet — глагол, 3-е лицо ед.ч." }] },
              { speaker: "A", czech: "Dostal jsem lepší nabídku v jiné firmě.", russian: "Я получил лучшее предложение в другой фирме.", keywords: [{ word: "nabídku", startIndex: 18, translation: "предложение (akuzativ)", grammar: "nabídka — женský род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Rozumím. Výpovědní lhůta je dva měsíce.", russian: "Понимаю. Срок уведомления два месяца.", keywords: [{ word: "lhůta", startIndex: 19, translation: "срок", grammar: "lhůta — женský род, vzor žena" }] },
              { speaker: "A", czech: "Ano, vím. Připravím předávací protokol.", russian: "Да, знаю. Подготовлю акт передачи.", keywords: [{ word: "předávací", startIndex: 20, translation: "передаточный", grammar: "předávací — прилагательное, jarní vzor" }] },
              { speaker: "B", czech: "Děkuji za vaši práci. Přeji vám hodně štěstí.", russian: "Спасибо за вашу работу. Желаю вам удачи.", keywords: [{ word: "štěstí", startIndex: 38, translation: "счастья, удачи (genitiv)", grammar: "štěstí — средний род, vzor stavení" }] }
            ]
          },
          {
            id: "work_d7",
            title: "Корпоратив",
            lines: [
              { speaker: "A", czech: "V pátek máme firemní večírek. Přijdeš?", russian: "В пятницу у нас корпоратив. Придёшь?", keywords: [{ word: "večírek", startIndex: 21, translation: "вечеринка", grammar: "večírek — мужský род, vzor hrad" }] },
              { speaker: "B", czech: "Kde to bude? A v kolik to začíná?", russian: "Где это будет? И во сколько начинается?", keywords: [] },
              { speaker: "A", czech: "V restauraci U Fleků. Od šesti večer.", russian: "В ресторане «У Флеку». С шести вечера.", keywords: [{ word: "restauraci", startIndex: 2, translation: "ресторане (lokál)", grammar: "restaurace — женský род, vzor růže, lokál" }] },
              { speaker: "B", czech: "Bude tam i ředitel?", russian: "Директор тоже будет?", keywords: [{ word: "ředitel", startIndex: 11, translation: "директор", grammar: "ředitel — мужský род, vzor muž" }] },
              { speaker: "A", czech: "Ano, celá firma je pozvaná. Bude i hudba a tombola.", russian: "Да, вся фирма приглашена. Будет и музыка, и лотерея.", keywords: [{ word: "tombola", startIndex: 43, translation: "лотерея, томбола", grammar: "tombola — женský род, vzor žena" }] },
              { speaker: "B", czech: "Super! Těším se. Vezmu si nové šaty.", russian: "Отлично! Жду с нетерпением. Надену новое платье.", keywords: [{ word: "šaty", startIndex: 31, translation: "платье", grammar: "šaty — мужský род, мн.ч., pomnožné" }] }
            ]
          }
        ]
      },
      "leisure": {
        title: "Свободное время и хобби",
        dialogues: [
          {
            id: "leisure_d1",
            title: "Планы на выходные",
            lines: [
              { speaker: "A", czech: "Co děláš o víkendu?", russian: "Что делаешь на выходных?", keywords: [{ word: "víkendu", startIndex: 11, translation: "выходных (lokál)", grammar: "víkend — мужской род, vzor hrad, lokál" }] },
              { speaker: "B", czech: "Chci jít do kina na nový film.", russian: "Хочу пойти в кино на новый фильм.", keywords: [{ word: "kina", startIndex: 12, translation: "кино (genitiv)", grammar: "kino — средний род, vzor město, genitiv" }] },
              { speaker: "A", czech: "Jaký film chceš vidět?", russian: "Какой фильм хочешь посмотреть?", keywords: [{ word: "vidět", startIndex: 16, translation: "видеть, посмотреть", grammar: "vidět — глагол, инфинитив" }] },
              { speaker: "B", czech: "Novou českou komedii. Chceš jít se mnou?", russian: "Новую чешскую комедию. Хочешь пойти со мной?", keywords: [{ word: "komedii", startIndex: 13, translation: "комедию (akuzativ)", grammar: "komedie — женский род, vzor růže, akuzativ" }] },
              { speaker: "A", czech: "Rád! V kolik hodin to začíná?", russian: "С удовольствием! Во сколько начинается?", keywords: [{ word: "začíná", startIndex: 22, translation: "начинается", grammar: "začínat — глагол, 3-е лицо ед.ч." }] },
              { speaker: "B", czech: "V sedm večer. Sejdeme se před kinem.", russian: "В семь вечера. Встретимся перед кинотеатром.", keywords: [{ word: "kinem", startIndex: 30, translation: "кинотеатром (instrumentál)", grammar: "kino — средний род, vzor město, instrumentál" }] }
            ]
          },
          {
            id: "leisure_d2",
            title: "В спортивном центре",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěla bych se zapsat na kurz jógy.", russian: "Добрый день, я бы хотела записаться на курс йоги.", keywords: [{ word: "zapsat", startIndex: 26, translation: "записаться", grammar: "zapsat se — возвратный глагол совершенного вида" }] },
              { speaker: "B", czech: "Máme kurzy v pondělí a ve středu.", russian: "У нас курсы в понедельник и в среду.", keywords: [{ word: "pondělí", startIndex: 13, translation: "понедельник (lokál)", grammar: "pondělí — средний род, vzor stavení" }] },
              { speaker: "A", czech: "Kolik stojí měsíční permanentka?", russian: "Сколько стоит месячный абонемент?", keywords: [{ word: "permanentka", startIndex: 20, translation: "абонемент", grammar: "permanentka — женский род, vzor žena" }] },
              { speaker: "B", czech: "Osm set korun na měsíc. Máte zájem?", russian: "Восемьсот крон в месяц. Заинтересованы?", keywords: [{ word: "zájem", startIndex: 29, translation: "интерес", grammar: "zájem — мужской род, vzor hrad" }] },
              { speaker: "A", czech: "Ano, ráda bych začala příští týden.", russian: "Да, я бы хотела начать на следующей неделе.", keywords: [{ word: "začala", startIndex: 15, translation: "начала (прош. время, жен.род)", grammar: "začít — глагол совершенного вида, прошедшее время" }] },
              { speaker: "B", czech: "Výborně. Potřebuji vaše jméno a telefon.", russian: "Отлично. Мне нужно ваше имя и телефон.", keywords: [] }
            ]
          },
          {
            id: "leisure_d3",
            title: "В ресторане",
            lines: [
              { speaker: "A", czech: "Dobrý den, máte volný stůl pro dva?", russian: "Добрый день, у вас есть свободный столик на двоих?", keywords: [{ word: "stůl", startIndex: 22, translation: "стол", grammar: "stůl — мужský род, vzor hrad" }] },
              { speaker: "B", czech: "Ano, pojďte za mnou. Tady je jídelní lístek.", russian: "Да, идите за мной. Вот меню.", keywords: [{ word: "lístek", startIndex: 37, translation: "меню, карта", grammar: "lístek — мужský род, vzor hrad" }] },
              { speaker: "A", czech: "Co doporučujete? Co je vaše specialita?", russian: "Что порекомендуете? Что ваш фирменный блюдо?", keywords: [{ word: "specialita", startIndex: 28, translation: "фирменное блюдо", grammar: "specialita — женský род, vzor žena" }] },
              { speaker: "B", czech: "Svíčková na smetaně s knedlíky. Je výborná.", russian: "Свичкова на сметане с кнедликами. Она отличная.", keywords: [{ word: "knedlíky", startIndex: 22, translation: "кнедлики (instrumentál мн.ч.)", grammar: "knedlík — мужský род, vzor hrad, instrumentál мн.ч." }] },
              { speaker: "A", czech: "Dám si svíčkovou a pivo, prosím.", russian: "Возьму свичкову и пиво, пожалуйста.", keywords: [] },
              { speaker: "B", czech: "Výborná volba. Přinesu to za chvíli.", russian: "Отличный выбор. Принесу через минуту.", keywords: [{ word: "volba", startIndex: 8, translation: "выбор", grammar: "volba — женský род, vzor žena" }] }
            ]
          },
          {
            id: "leisure_d4",
            title: "На экскурсии",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěli bychom prohlídku hradu.", russian: "Добрый день, мы бы хотели экскурсию по замку.", keywords: [{ word: "prohlídku", startIndex: 25, translation: "экскурсию, осмотр (akuzativ)", grammar: "prohlídka — женský род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Prohlídka začíná za deset minut. Vstupné je sto korun.", russian: "Экскурсия начинается через десять минут. Входной билет сто крон.", keywords: [{ word: "Vstupné", startIndex: 33, translation: "входной билет", grammar: "vstupné — средний род, vzor stavení" }] },
              { speaker: "A", czech: "Máte prohlídku v ruštině?", russian: "У вас есть экскурсия на русском?", keywords: [{ word: "ruštině", startIndex: 17, translation: "русском языке (lokál)", grammar: "ruština — женský род, vzor žena, lokál" }] },
              { speaker: "B", czech: "Bohužel ne, ale máme průvodce v angličtině a češtině.", russian: "К сожалению, нет, но есть гид на английском и чешском.", keywords: [{ word: "průvodce", startIndex: 21, translation: "гид, путеводитель", grammar: "průvodce — мужský род, vzor soudce" }] },
              { speaker: "A", czech: "Češtinu rozumím. Můžeme fotit uvnitř?", russian: "Чешский понимаю. Можно фотографировать внутри?", keywords: [{ word: "fotit", startIndex: 24, translation: "фотографировать", grammar: "fotit — глагол, инфинитив" }] },
              { speaker: "B", czech: "Ano, ale bez blesku. Prohlídka trvá hodinu.", russian: "Да, но без вспышки. Экскурсия длится час.", keywords: [{ word: "blesku", startIndex: 13, translation: "вспышки (genitiv)", grammar: "blesk — мужský род, vzor hrad, genitiv" }] }
            ]
          },
          {
            id: "leisure_d5",
            title: "В библиотеке",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych si zaregistrovat čtenářský průkaz.", russian: "Добрый день, я бы хотел оформить читательский билет.", keywords: [{ word: "čtenářský", startIndex: 39, translation: "читательский", grammar: "čtenářský — прилагательное, tvrdý vzor" }] },
              { speaker: "B", czech: "Potřebuji váš doklad totožnosti. Registrace je zdarma.", russian: "Мне нужен ваш документ, удостоверяющий личность. Регистрация бесплатная.", keywords: [{ word: "zdarma", startIndex: 47, translation: "бесплатно", grammar: "zdarma — наречие" }] },
              { speaker: "A", czech: "Na jak dlouho si mohu půjčit knihy?", russian: "На какой срок можно взять книги?", keywords: [{ word: "půjčit", startIndex: 22, translation: "одолжить, взять", grammar: "půjčit — глагол совершенного вида" }] },
              { speaker: "B", czech: "Na jeden měsíc. Můžete prodloužit online.", russian: "На один месяц. Можно продлить онлайн.", keywords: [{ word: "prodloužit", startIndex: 23, translation: "продлить", grammar: "prodloužit — глагол совершенного вида" }] },
              { speaker: "A", czech: "Hledám knihy o české historii.", russian: "Ищу книги о чешской истории.", keywords: [{ word: "historii", startIndex: 21, translation: "истории (lokál)", grammar: "historie — женský род, vzor růže, lokál" }] },
              { speaker: "B", czech: "Oddělení historie je ve druhém patře napravo.", russian: "Отдел истории на втором этаже направо.", keywords: [{ word: "Oddělení", startIndex: 0, translation: "отдел", grammar: "oddělení — средний род, vzor stavení" }] }
            ]
          },
          {
            id: "leisure_d6",
            title: "На концерте",
            lines: [
              { speaker: "A", czech: "Máš lístek na koncert v sobotu?", russian: "У тебя есть билет на концерт в субботу?", keywords: [{ word: "lístek", startIndex: 4, translation: "билет", grammar: "lístek — мужský род, vzor hrad" }] },
              { speaker: "B", czech: "Ještě ne. Kolik stojí vstupenky?", russian: "Ещё нет. Сколько стоят билеты?", keywords: [{ word: "vstupenky", startIndex: 22, translation: "билеты", grammar: "vstupenka — женský род, vzor žena, nominativ мн.ч." }] },
              { speaker: "A", czech: "Od tří set do pěti set korun. Záleží na místě.", russian: "От трёхсот до пятисот крон. Зависит от места.", keywords: [{ word: "místě", startIndex: 40, translation: "месте (lokál)", grammar: "místo — средний род, vzor město, lokál" }] },
              { speaker: "B", czech: "Koupím dvě vstupenky. Kdo tam hraje?", russian: "Куплю два билета. Кто там играет?", keywords: [] },
              { speaker: "A", czech: "Česká kapela Chinaski. Hrají rockovou hudbu.", russian: "Чешская группа Чинаски. Играют рок-музыку.", keywords: [{ word: "kapela", startIndex: 6, translation: "группа, ансамбль", grammar: "kapela — женský род, vzor žena" }] },
              { speaker: "B", czech: "Super! Sejdeme se před sálem v sedm.", russian: "Отлично! Встретимся перед залом в семь.", keywords: [{ word: "sálem", startIndex: 23, translation: "залом (instrumentál)", grammar: "sál — мужský род, vzor hrad, instrumentál" }] }
            ]
          },
          {
            id: "leisure_d7",
            title: "Планирование отпуска",
            lines: [
              { speaker: "A", czech: "Kam pojedeme letos na dovolenou?", russian: "Куда поедем в этом году в отпуск?", keywords: [{ word: "dovolenou", startIndex: 22, translation: "отпуск (akuzativ)", grammar: "dovolená — женský род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Co říkáš na Chorvatsko? Moře a slunce.", russian: "Что скажешь о Хорватии? Море и солнце.", keywords: [{ word: "Chorvatsko", startIndex: 12, translation: "Хорватия", grammar: "Chorvatsko — средний род, vzor město" }] },
              { speaker: "A", czech: "Dobrý nápad! Na kolik dní?", russian: "Хорошая идея! На сколько дней?", keywords: [] },
              { speaker: "B", czech: "Na deset dní. Zarezervuji hotel u pláže.", russian: "На десять дней. Забронирую отель у пляжа.", keywords: [{ word: "pláže", startIndex: 34, translation: "пляжа (genitiv)", grammar: "pláž — женský род, vzor kost, genitiv" }] },
              { speaker: "A", czech: "Pojedeme autem nebo letadlem?", russian: "Поедем на машине или полетим?", keywords: [{ word: "letadlem", startIndex: 20, translation: "самолётом (instrumentál)", grammar: "letadlo — средний род, vzor město, instrumentál" }] },
              { speaker: "B", czech: "Autem. Cesta trvá asi osm hodin.", russian: "На машине. Дорога занимает примерно восемь часов.", keywords: [{ word: "Cesta", startIndex: 7, translation: "дорога, путь", grammar: "cesta — женský род, vzor žena" }] }
            ]
          }
        ]
      },
      "government": {
        title: "Госорганы и службы",
        dialogues: [
          {
            id: "gov_d1",
            title: "В иммиграционной службе",
            lines: [
              { speaker: "A", czech: "Dobrý den, chci podat žádost o trvalý pobyt.", russian: "Добрый день, я хочу подать заявление на ПМЖ.", keywords: [{ word: "žádost", startIndex: 22, translation: "заявление", grammar: "žádost — женский род, vzor kost" }] },
              { speaker: "B", czech: "Máte všechny potřebné dokumenty?", russian: "У вас есть все необходимые документы?", keywords: [{ word: "potřebné", startIndex: 13, translation: "необходимые", grammar: "potřebný — прилагательное, tvrdý vzor" }] },
              { speaker: "A", czech: "Ano, mám pas, potvrzení o ubytování a výpis z rejstříku trestů.", russian: "Да, у меня паспорт, подтверждение о проживании и справка о несудимости.", keywords: [{ word: "potvrzení", startIndex: 14, translation: "подтверждение", grammar: "potvrzení — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Potřebuji ověřený překlad všech dokumentů.", russian: "Мне нужен заверенный перевод всех документов.", keywords: [{ word: "ověřený", startIndex: 10, translation: "заверенный", grammar: "ověřený — причастие, tvrdý vzor" }] },
              { speaker: "A", czech: "Jak dlouho trvá vyřízení žádosti?", russian: "Сколько времени занимает рассмотрение заявления?", keywords: [{ word: "vyřízení", startIndex: 16, translation: "рассмотрение, оформление", grammar: "vyřízení — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Lhůta je šedesát dní. Zaplaťte poplatek tisíc korun.", russian: "Срок шестьдесят дней. Оплатите пошлину тысячу крон.", keywords: [{ word: "poplatek", startIndex: 31, translation: "пошлину (akuzativ)", grammar: "poplatek — мужской род, vzor hrad" }] }
            ]
          },
          {
            id: "gov_d2",
            title: "В налоговой службе",
            lines: [
              { speaker: "A", czech: "Dobrý den, potřebuji podat daňové přiznání.", russian: "Добрый день, мне нужно подать налоговую декларацию.", keywords: [{ word: "daňové", startIndex: 27, translation: "налоговое", grammar: "daňový — прилагательное, tvrdý vzor" }] },
              { speaker: "B", czech: "Jste zaměstnanec nebo podnikatel?", russian: "Вы наёмный работник или предприниматель?", keywords: [{ word: "podnikatel", startIndex: 22, translation: "предприниматель", grammar: "podnikatel — мужской род, vzor muž" }] },
              { speaker: "A", czech: "Jsem zaměstnanec. Mám příjmy jen ze zaměstnání.", russian: "Я наёмный работник. У меня доходы только от работы.", keywords: [{ word: "příjmy", startIndex: 22, translation: "доходы", grammar: "příjem — мужской род, vzor hrad, nominativ мн.ч." }] },
              { speaker: "B", czech: "Vyplňte tento formulář a přiložte potvrzení od zaměstnavatele.", russian: "Заполните этот бланк и приложите подтверждение от работодателя.", keywords: [{ word: "zaměstnavatele", startIndex: 47, translation: "работодателя (genitiv)", grammar: "zaměstnavatel — мужской род, vzor muž, genitiv" }] },
              { speaker: "A", czech: "Mohu uplatnit slevu na dani?", russian: "Могу я применить налоговую льготу?", keywords: [{ word: "slevu", startIndex: 14, translation: "льготу, скидку (akuzativ)", grammar: "sleva — женский род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Ano, základní sleva na poplatníka je automatická.", russian: "Да, базовая льгота для налогоплательщика автоматическая.", keywords: [{ word: "poplatníka", startIndex: 23, translation: "налогоплательщика (genitiv)", grammar: "poplatník — мужской род, vzor pán, genitiv" }] }
            ]
          },
          {
            id: "gov_d3",
            title: "В полиции — заявление о краже",
            lines: [
              { speaker: "A", czech: "Dobrý den, chci nahlásit krádež.", russian: "Добрый день, я хочу заявить о краже.", keywords: [{ word: "nahlásit", startIndex: 16, translation: "заявить, сообщить", grammar: "nahlásit — глагол совершенного вида" }] },
              { speaker: "B", czech: "Co vám bylo ukradeno a kde?", russian: "Что у вас украли и где?", keywords: [{ word: "ukradeno", startIndex: 12, translation: "украдено", grammar: "ukrást — причастие страдательное" }] },
              { speaker: "A", czech: "Ukradli mi peněženku v metru.", russian: "У меня украли кошелёк в метро.", keywords: [{ word: "peněženku", startIndex: 11, translation: "кошелёк (akuzativ)", grammar: "peněženka — женский род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Potřebuji váš doklad totožnosti a popis věcí.", russian: "Мне нужен ваш документ, удостоверяющий личность, и описание вещей.", keywords: [{ word: "totožnosti", startIndex: 21, translation: "личности (genitiv)", grammar: "totožnost — женский род, vzor kost, genitiv" }] },
              { speaker: "A", czech: "Tady je můj pas. V peněžence byly doklady a peníze.", russian: "Вот мой паспорт. В кошельке были документы и деньги.", keywords: [{ word: "peněžence", startIndex: 19, translation: "кошельке (lokál)", grammar: "peněženka — женский род, vzor žena, lokál" }] },
              { speaker: "B", czech: "Vyplňte protokol. Dostanete potvrzení pro pojišťovnu.", russian: "Заполните протокол. Получите подтверждение для страховой.", keywords: [{ word: "pojišťovnu", startIndex: 42, translation: "страховую (akuzativ)", grammar: "pojišťovna — женский род, vzor žena, akuzativ" }] }
            ]
          },
          {
            id: "gov_d4",
            title: "В страховой компании",
            lines: [
              { speaker: "A", czech: "Dobrý den, chci nahlásit pojistnou událost.", russian: "Добрый день, я хочу заявить о страховом случае.", keywords: [{ word: "pojistnou", startIndex: 25, translation: "страховую (akuzativ)", grammar: "pojistný — прилагательное, tvrdý vzor, akuzativ жен.род" }] },
              { speaker: "B", czech: "O jaký typ pojištění se jedná?", russian: "О каком типе страхования идёт речь?", keywords: [{ word: "pojištění", startIndex: 11, translation: "страхование", grammar: "pojištění — средний род, vzor stavení" }] },
              { speaker: "A", czech: "Pojištění domácnosti. Praskla trubka a vytopilo byt.", russian: "Страхование жилья. Лопнула труба и затопило квартиру.", keywords: [{ word: "domácnosti", startIndex: 10, translation: "домашнего хозяйства (genitiv)", grammar: "domácnost — женский род, vzor kost, genitiv" }] },
              { speaker: "B", czech: "Máte fotodokumentaci škody?", russian: "У вас есть фотодокументация ущерба?", keywords: [{ word: "škody", startIndex: 21, translation: "ущерба (genitiv)", grammar: "škoda — женский род, vzor žena, genitiv" }] },
              { speaker: "A", czech: "Ano, mám fotky. Kdy dostanu náhradu?", russian: "Да, у меня есть фотографии. Когда я получу компенсацию?", keywords: [{ word: "náhradu", startIndex: 28, translation: "компенсацию (akuzativ)", grammar: "náhrada — женский род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Do třiceti dní od podání žádosti.", russian: "В течение тридцати дней с момента подачи заявления.", keywords: [{ word: "podání", startIndex: 18, translation: "подачи (genitiv)", grammar: "podání — средний род, vzor stavení, genitiv" }] }
            ]
          },
          {
            id: "gov_d5",
            title: "В коммунальной службе",
            lines: [
              { speaker: "A", czech: "Dobrý den, chci nahlásit poruchu veřejného osvětlení.", russian: "Добрый день, хочу сообщить о поломке уличного освещения.", keywords: [{ word: "osvětlení", startIndex: 43, translation: "освещения (genitiv)", grammar: "osvětlení — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Kde přesně je ta porucha?", russian: "Где именно эта поломка?", keywords: [{ word: "porucha", startIndex: 17, translation: "поломка", grammar: "porucha — женský род, vzor žena" }] },
              { speaker: "A", czech: "Na rohu ulic Karlova a Husova. Lampa nesvítí.", russian: "На углу улиц Карлова и Гусова. Фонарь не горит.", keywords: [{ word: "Lampa", startIndex: 31, translation: "фонарь, лампа", grammar: "lampa — женský род, vzor žena" }] },
              { speaker: "B", czech: "Zapíšu to. Technik se na to podívá do tří dnů.", russian: "Запишу. Техник посмотрит в течение трёх дней.", keywords: [{ word: "Technik", startIndex: 11, translation: "техник", grammar: "technik — мужský род, vzor pán" }] },
              { speaker: "A", czech: "Můžete mi dát číslo hlášení?", russian: "Можете дать мне номер заявки?", keywords: [{ word: "hlášení", startIndex: 20, translation: "заявки, сообщения", grammar: "hlášení — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Ano, vaše číslo je 4523. Zavoláme vám po opravě.", russian: "Да, ваш номер 4523. Позвоним вам после ремонта.", keywords: [] }
            ]
          },
          {
            id: "gov_d6",
            title: "На почте — отправка",
            lines: [
              { speaker: "A", czech: "Dobrý den, chci poslat doporučený dopis.", russian: "Добрый день, хочу отправить заказное письмо.", keywords: [{ word: "doporučený", startIndex: 23, translation: "заказной", grammar: "doporučený — причастие/прилагательное, tvrdý vzor" }] },
              { speaker: "B", czech: "Kam ho posíláte? Do zahraničí nebo v rámci Česka?", russian: "Куда отправляете? За границу или в пределах Чехии?", keywords: [{ word: "zahraničí", startIndex: 20, translation: "заграницу", grammar: "zahraničí — средний род, vzor stavení" }] },
              { speaker: "A", czech: "V rámci Česka, do Brna.", russian: "В пределах Чехии, в Брно.", keywords: [] },
              { speaker: "B", czech: "Doporučený dopis stojí padesát pět korun.", russian: "Заказное письмо стоит пятьдесят пять крон.", keywords: [{ word: "dopis", startIndex: 11, translation: "письмо", grammar: "dopis — мужský род, vzor hrad" }] },
              { speaker: "A", czech: "Kdy dopis dorazí?", russian: "Когда письмо дойдёт?", keywords: [{ word: "dorazí", startIndex: 10, translation: "дойдёт, прибудет", grammar: "dorazit — глагол совершенного вида, 3-е лицо" }] },
              { speaker: "B", czech: "Do dvou pracovních dní. Tady je podací stvrzenka.", russian: "В течение двух рабочих дней. Вот квитанция.", keywords: [{ word: "stvrzenka", startIndex: 39, translation: "квитанция", grammar: "stvrzenka — женský род, vzor žena" }] }
            ]
          },
          {
            id: "gov_d7",
            title: "Регистрация по месту жительства",
            lines: [
              { speaker: "A", czech: "Dobrý den, potřebuji se přihlásit k trvalému pobytu.", russian: "Добрый день, мне нужно зарегистрироваться по месту жительства.", keywords: [{ word: "trvalému", startIndex: 36, translation: "постоянному (dativ)", grammar: "trvalý — прилагательное, tvrdý vzor, dativ" }] },
              { speaker: "B", czech: "Máte nájemní smlouvu a souhlas vlastníka bytu?", russian: "У вас есть договор аренды и согласие собственника квартиры?", keywords: [{ word: "smlouvu", startIndex: 13, translation: "договор (akuzativ)", grammar: "smlouva — женský род, vzor žena, akuzativ" }] },
              { speaker: "A", czech: "Ano, mám všechno. Tady jsou dokumenty.", russian: "Да, у меня всё есть. Вот документы.", keywords: [] },
              { speaker: "B", czech: "Vyplňte přihlašovací lístek. Potřebuji dvě fotografie.", russian: "Заполните регистрационный бланк. Мне нужны две фотографии.", keywords: [{ word: "přihlašovací", startIndex: 8, translation: "регистрационный", grammar: "přihlašovací — прилагательное, jarní vzor" }] },
              { speaker: "A", czech: "Jak dlouho trvá vyřízení?", russian: "Сколько времени занимает оформление?", keywords: [{ word: "vyřízení", startIndex: 16, translation: "оформление", grammar: "vyřízení — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Na počkání. Dostanete potvrzení o přihlášení.", russian: "Сразу. Получите подтверждение о регистрации.", keywords: [{ word: "přihlášení", startIndex: 34, translation: "регистрации (genitiv)", grammar: "přihlášení — средний род, vzor stavení, genitiv" }] }
            ]
          }
        ]
      },
      "repairs": {
        title: "Ремонт и мастера",
        dialogues: [
          {
            id: "rep_d1",
            title: "Вызов сантехника",
            lines: [
              { speaker: "A", czech: "Dobrý den, potřebuji instalatéra. Teče mi kohoutek.", russian: "Добрый день, мне нужен сантехник. У меня течёт кран.", keywords: [{ word: "instalatéra", startIndex: 21, translation: "сантехника (akuzativ)", grammar: "instalatér — мужской род, vzor pán, akuzativ" }] },
              { speaker: "B", czech: "Můžu přijít zítra dopoledne. Vyhovuje vám to?", russian: "Могу прийти завтра утром. Вам подходит?", keywords: [{ word: "Vyhovuje", startIndex: 29, translation: "подходит", grammar: "vyhovovat — глагол, 3-е лицо ед.ч." }] },
              { speaker: "A", czech: "Ano, to je v pořádku. Kolik to bude stát?", russian: "Да, хорошо. Сколько это будет стоить?", keywords: [] },
              { speaker: "B", czech: "Záleží na rozsahu opravy. Základní sazba je pět set korun za hodinu.", russian: "Зависит от объёма ремонта. Базовая ставка пятьсот крон в час.", keywords: [{ word: "sazba", startIndex: 35, translation: "ставка, тариф", grammar: "sazba — женский род, vzor žena" }] },
              { speaker: "A", czech: "Dobře. Adresa je Vinohradská 15, třetí patro.", russian: "Хорошо. Адрес — Виноградская 15, третий этаж.", keywords: [] },
              { speaker: "B", czech: "Budu tam v devět hodin. Připravte si přístup k rozvodům vody.", russian: "Буду там в девять часов. Обеспечьте доступ к водопроводу.", keywords: [{ word: "rozvodům", startIndex: 47, translation: "разводке (dativ мн.ч.)", grammar: "rozvod — мужской род, vzor hrad, dativ мн.ч." }] }
            ]
          },
          {
            id: "rep_d2",
            title: "Вызов электрика",
            lines: [
              { speaker: "A", czech: "Dobrý den, nefungují nám zásuvky v kuchyni.", russian: "Добрый день, у нас не работают розетки на кухне.", keywords: [{ word: "zásuvky", startIndex: 25, translation: "розетки", grammar: "zásuvka — женский род, vzor žena, nominativ мн.ч." }] },
              { speaker: "B", czech: "Zkontroloval jste pojistky?", russian: "Вы проверили предохранители?", keywords: [{ word: "pojistky", startIndex: 18, translation: "предохранители (akuzativ мн.ч.)", grammar: "pojistka — женский род, vzor žena, akuzativ мн.ч." }] },
              { speaker: "A", czech: "Ano, pojistky jsou v pořádku, ale proud nejde.", russian: "Да, предохранители в порядке, но тока нет.", keywords: [{ word: "proud", startIndex: 34, translation: "ток, электричество", grammar: "proud — мужской род, vzor hrad" }] },
              { speaker: "B", czech: "Přijedu dnes odpoledne. Bude potřeba zkontrolovat elektroinstalaci.", russian: "Приеду сегодня после обеда. Нужно будет проверить электропроводку.", keywords: [{ word: "elektroinstalaci", startIndex: 50, translation: "электропроводку (akuzativ)", grammar: "elektroinstalace — женский род, vzor růže, akuzativ" }] },
              { speaker: "A", czech: "Kolik stojí diagnostika?", russian: "Сколько стоит диагностика?", keywords: [{ word: "diagnostika", startIndex: 12, translation: "диагностика", grammar: "diagnostika — женский род, vzor žena" }] },
              { speaker: "B", czech: "Diagnostika je tři sta korun. Oprava záleží na problému.", russian: "Диагностика триста крон. Ремонт зависит от проблемы.", keywords: [] }
            ]
          },
          {
            id: "rep_d3",
            title: "Вызов стекольщика",
            lines: [
              { speaker: "A", czech: "Dobrý den, potřebuji vyměnit rozbitou okenní tabuli.", russian: "Добрый день, мне нужно заменить разбитое оконное стекло.", keywords: [{ word: "tabuli", startIndex: 45, translation: "стекло (akuzativ)", grammar: "tabule — женský род, vzor růže, akuzativ" }] },
              { speaker: "B", czech: "Jaké jsou rozměry okna?", russian: "Какие размеры окна?", keywords: [{ word: "rozměry", startIndex: 10, translation: "размеры", grammar: "rozměr — мужský род, vzor hrad, nominativ мн.ч." }] },
              { speaker: "A", czech: "Asi sto dvacet krát osmdesát centimetrů.", russian: "Примерно сто двадцать на восемьдесят сантиметров.", keywords: [] },
              { speaker: "B", czech: "Mám sklo na skladě. Mohu přijet zítra ráno.", russian: "У меня стекло на складе. Могу приехать завтра утром.", keywords: [{ word: "sklo", startIndex: 4, translation: "стекло", grammar: "sklo — средний род, vzor město" }] },
              { speaker: "A", czech: "Kolik bude stát výměna včetně materiálu?", russian: "Сколько будет стоить замена включая материал?", keywords: [{ word: "výměna", startIndex: 16, translation: "замена", grammar: "výměna — женský род, vzor žena" }] },
              { speaker: "B", czech: "Asi tisíc dvě stě korun. Záleží na typu skla.", russian: "Примерно тысяча двести крон. Зависит от типа стекла.", keywords: [{ word: "skla", startIndex: 40, translation: "стекла (genitiv)", grammar: "sklo — средний род, vzor město, genitiv" }] }
            ]
          },
          {
            id: "rep_d4",
            title: "Ремонт бытовой техники",
            lines: [
              { speaker: "A", czech: "Dobrý den, nefunguje mi pračka. Můžete ji opravit?", russian: "Добрый день, у меня не работает стиральная машина. Можете починить?", keywords: [{ word: "pračka", startIndex: 24, translation: "стиральная машина", grammar: "pračka — женský род, vzor žena" }] },
              { speaker: "B", czech: "Jaký je problém? Neteče voda nebo se netočí buben?", russian: "В чём проблема? Не течёт вода или не крутится барабан?", keywords: [{ word: "buben", startIndex: 44, translation: "барабан", grammar: "buben — мужský род, vzor hrad" }] },
              { speaker: "A", czech: "Pračka se nezapne. Vůbec nereaguje.", russian: "Машина не включается. Вообще не реагирует.", keywords: [{ word: "nezapne", startIndex: 10, translation: "не включится", grammar: "zapnout se — возвратный глагол, 3-е лицо" }] },
              { speaker: "B", czech: "Musím se na to podívat. Přijedu dnes odpoledne.", russian: "Мне нужно посмотреть. Приеду сегодня после обеда.", keywords: [] },
              { speaker: "A", czech: "Kolik stojí oprava pračky?", russian: "Сколько стоит ремонт стиральной машины?", keywords: [{ word: "oprava", startIndex: 12, translation: "ремонт", grammar: "oprava — женský род, vzor žena" }] },
              { speaker: "B", czech: "Diagnostika je zdarma. Oprava od pěti set korun.", russian: "Диагностика бесплатная. Ремонт от пятисот крон.", keywords: [{ word: "zdarma", startIndex: 15, translation: "бесплатно", grammar: "zdarma — наречие" }] }
            ]
          },
          {
            id: "rep_d5",
            title: "Вызов слесаря",
            lines: [
              { speaker: "A", czech: "Dobrý den, zabouchly se mi dveře. Nemůžu se dostat dovnitř.", russian: "Добрый день, у меня захлопнулась дверь. Не могу попасть внутрь.", keywords: [{ word: "zabouchly", startIndex: 11, translation: "захлопнулись", grammar: "zabouchnout se — возвратный глагол, прошедшее время" }] },
              { speaker: "B", czech: "Jaká je vaše adresa? Přijedu co nejdříve.", russian: "Какой у вас адрес? Приеду как можно скорее.", keywords: [{ word: "nejdříve", startIndex: 32, translation: "скорее (превосходная степень)", grammar: "brzy — наречие, превосходная степень nejdříve" }] },
              { speaker: "A", czech: "Sokolská ulice číslo osm. Jak dlouho to potrvá?", russian: "Улица Сокольская, дом восемь. Сколько это займёт?", keywords: [{ word: "potrvá", startIndex: 40, translation: "займёт, продлится", grammar: "potrvat — глагол совершенного вида, 3-е лицо" }] },
              { speaker: "B", czech: "Budu tam za dvacet minut. Otevření zámku stojí osm set korun.", russian: "Буду через двадцать минут. Открытие замка стоит восемьсот крон.", keywords: [{ word: "zámku", startIndex: 35, translation: "замка (genitiv)", grammar: "zámek — мужský род, vzor hrad, genitiv" }] },
              { speaker: "A", czech: "Dobře, budu čekat dole u vchodu.", russian: "Хорошо, буду ждать внизу у входа.", keywords: [{ word: "vchodu", startIndex: 25, translation: "входа (genitiv)", grammar: "vchod — мужský род, vzor hrad, genitiv" }] },
              { speaker: "B", czech: "Budete potřebovat nový klíč? Mohu ho vyrobit na místě.", russian: "Вам понадобится новый ключ? Могу изготовить на месте.", keywords: [{ word: "vyrobit", startIndex: 37, translation: "изготовить", grammar: "vyrobit — глагол совершенного вида" }] }
            ]
          },
          {
            id: "rep_d6",
            title: "Малярные работы",
            lines: [
              { speaker: "A", czech: "Dobrý den, potřebuji vymalovat dva pokoje.", russian: "Добрый день, мне нужно покрасить две комнаты.", keywords: [{ word: "vymalovat", startIndex: 21, translation: "покрасить, побелить", grammar: "vymalovat — глагол совершенного вида" }] },
              { speaker: "B", czech: "Jakou barvu si přejete? A jaká je plocha?", russian: "Какой цвет желаете? И какая площадь?", keywords: [{ word: "plocha", startIndex: 34, translation: "площадь", grammar: "plocha — женský род, vzor žena" }] },
              { speaker: "A", czech: "Obývák bílý a ložnici světle modrou.", russian: "Гостиную белую, а спальню светло-голубую.", keywords: [{ word: "ložnici", startIndex: 14, translation: "спальню (akuzativ)", grammar: "ložnice — женský род, vzor růže, akuzativ" }] },
              { speaker: "B", czech: "Potřebuji dva dny. Barvu a materiál zajistím já.", russian: "Мне нужно два дня. Краску и материал обеспечу я.", keywords: [{ word: "materiál", startIndex: 27, translation: "материал", grammar: "materiál — мужský род, vzor hrad" }] },
              { speaker: "A", czech: "Kolik to bude celkem stát?", russian: "Сколько это будет стоить всего?", keywords: [] },
              { speaker: "B", czech: "Osm tisíc korun včetně barvy a práce.", russian: "Восемь тысяч крон включая краску и работу.", keywords: [{ word: "barvy", startIndex: 23, translation: "краски (genitiv)", grammar: "barva — женský род, vzor žena, genitiv" }] }
            ]
          },
          {
            id: "rep_d7",
            title: "Ремонт крыши",
            lines: [
              { speaker: "A", czech: "Dobrý den, potřebujeme opravit střechu. Zatéká nám do bytu.", russian: "Добрый день, нам нужно починить крышу. У нас протекает в квартиру.", keywords: [{ word: "Zatéká", startIndex: 40, translation: "протекает", grammar: "zatékat — глагол, 3-е лицо ед.ч." }] },
              { speaker: "B", czech: "Musím se nejdřív podívat na stav střechy.", russian: "Сначала мне нужно осмотреть состояние крыши.", keywords: [{ word: "stav", startIndex: 28, translation: "состояние", grammar: "stav — мужský род, vzor hrad" }] },
              { speaker: "A", czech: "Kdy můžete přijít na prohlídku?", russian: "Когда можете прийти на осмотр?", keywords: [{ word: "prohlídku", startIndex: 21, translation: "осмотр (akuzativ)", grammar: "prohlídka — женský род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Zítra dopoledne. Prohlídka je zdarma.", russian: "Завтра утром. Осмотр бесплатный.", keywords: [] },
              { speaker: "A", czech: "Jak dlouho trvá oprava střechy?", russian: "Сколько времени занимает ремонт крыши?", keywords: [{ word: "střechy", startIndex: 23, translation: "крыши (genitiv)", grammar: "střecha — женský род, vzor žena, genitiv" }] },
              { speaker: "B", czech: "Záleží na rozsahu poškození. Obvykle tři až pět dní.", russian: "Зависит от масштаба повреждения. Обычно три-пять дней.", keywords: [{ word: "poškození", startIndex: 18, translation: "повреждения (genitiv)", grammar: "poškození — средний род, vzor stavení, genitiv" }] }
            ]
          }
        ]
      },
      "driving": {
        title: "Автомобиль и вождение",
        dialogues: [
          {
            id: "drv_d1",
            title: "На заправке",
            lines: [
              { speaker: "A", czech: "Dobrý den, plnou nádrž, prosím. Natural 95.", russian: "Добрый день, полный бак, пожалуйста. Бензин 95.", keywords: [{ word: "nádrž", startIndex: 17, translation: "бак", grammar: "nádrž — женский род, vzor kost" }] },
              { speaker: "B", czech: "Chcete ještě něco? Kapalinu do ostřikovačů?", russian: "Хотите ещё что-нибудь? Жидкость для омывателей?", keywords: [{ word: "ostřikovačů", startIndex: 31, translation: "омывателей (genitiv мн.ч.)", grammar: "ostřikovač — мужской род, vzor stroj, genitiv мн.ч." }] },
              { speaker: "A", czech: "Ano, a zkontrolujte mi tlak v pneumatikách.", russian: "Да, и проверьте мне давление в шинах.", keywords: [{ word: "pneumatikách", startIndex: 30, translation: "шинах (lokál мн.ч.)", grammar: "pneumatika — женский род, vzor žena, lokál мн.ч." }] },
              { speaker: "B", czech: "Všechno je v pořádku. Celkem tisíc dvě stě korun.", russian: "Всё в порядке. Всего тысяча двести крон.", keywords: [] },
              { speaker: "A", czech: "Můžu platit kartou?", russian: "Могу заплатить картой?", keywords: [] },
              { speaker: "B", czech: "Samozřejmě. Přiložte kartu k terminálu.", russian: "Конечно. Приложите карту к терминалу.", keywords: [{ word: "terminálu", startIndex: 29, translation: "терминалу (dativ)", grammar: "terminál — мужской род, vzor hrad, dativ" }] }
            ]
          },
          {
            id: "drv_d2",
            title: "В автосервисе",
            lines: [
              { speaker: "A", czech: "Dobrý den, auto mi dělá divný zvuk při brzdění.", russian: "Добрый день, машина издаёт странный звук при торможении.", keywords: [{ word: "brzdění", startIndex: 39, translation: "торможении (lokál)", grammar: "brzdění — средний род, vzor stavení, lokál" }] },
              { speaker: "B", czech: "Kdy jste naposledy měnil brzdové destičky?", russian: "Когда вы в последний раз меняли тормозные колодки?", keywords: [{ word: "destičky", startIndex: 33, translation: "колодки (akuzativ мн.ч.)", grammar: "destička — женский род, vzor žena, akuzativ мн.ч." }] },
              { speaker: "A", czech: "Asi před rokem. A taky potřebuji vyměnit olej.", russian: "Примерно год назад. И ещё мне нужно поменять масло.", keywords: [{ word: "vyměnit", startIndex: 33, translation: "заменить", grammar: "vyměnit — глагол совершенного вида" }] },
              { speaker: "B", czech: "Podíváme se na to. Nechte auto tady, zavoláme vám.", russian: "Мы посмотрим. Оставьте машину здесь, мы вам позвоним.", keywords: [{ word: "Nechte", startIndex: 19, translation: "оставьте (императив)", grammar: "nechat — глагол, императив" }] },
              { speaker: "A", czech: "Kdy bude auto hotové?", russian: "Когда машина будет готова?", keywords: [{ word: "hotové", startIndex: 14, translation: "готово", grammar: "hotový — прилагательное, tvrdý vzor" }] },
              { speaker: "B", czech: "Zítra odpoledne. Pošleme vám cenovou nabídku předem.", russian: "Завтра после обеда. Пришлём вам смету заранее.", keywords: [{ word: "nabídku", startIndex: 37, translation: "предложение (akuzativ)", grammar: "nabídka — женский род, vzor žena, akuzativ" }] }
            ]
          },
          {
            id: "drv_d3",
            title: "Полицейская проверка",
            lines: [
              { speaker: "A", czech: "Dobrý den, silniční kontrola. Vaše doklady, prosím.", russian: "Добрый день, дорожная проверка. Ваши документы, пожалуйста.", keywords: [{ word: "silniční", startIndex: 11, translation: "дорожная", grammar: "silniční — прилагательное, jarní vzor" }] },
              { speaker: "B", czech: "Tady je řidičský průkaz a technický průkaz.", russian: "Вот водительское удостоверение и техпаспорт.", keywords: [{ word: "technický", startIndex: 26, translation: "технический", grammar: "technický — прилагательное, tvrdý vzor" }] },
              { speaker: "A", czech: "Víte, že jste překročil povolenou rychlost?", russian: "Вы знаете, что превысили допустимую скорость?", keywords: [{ word: "překročil", startIndex: 14, translation: "превысил", grammar: "překročit — глагол совершенного вида, прошедшее время" }] },
              { speaker: "B", czech: "Omlouvám se, nevšiml jsem si značky.", russian: "Извините, не заметил знак.", keywords: [{ word: "značky", startIndex: 29, translation: "знака (genitiv)", grammar: "značka — женský род, vzor žena, genitiv" }] },
              { speaker: "A", czech: "Pokuta je tisíc korun. Můžete zaplatit na místě.", russian: "Штраф тысяча крон. Можете заплатить на месте.", keywords: [{ word: "Pokuta", startIndex: 0, translation: "штраф", grammar: "pokuta — женský род, vzor žena" }] },
              { speaker: "B", czech: "Mohu platit kartou?", russian: "Могу заплатить картой?", keywords: [] }
            ]
          },
          {
            id: "drv_d4",
            title: "ДТП — обмен данными",
            lines: [
              { speaker: "A", czech: "Promiňte, narazil jste mi do auta.", russian: "Извините, вы врезались в мою машину.", keywords: [{ word: "narazil", startIndex: 10, translation: "врезался", grammar: "narazit — глагол совершенного вида, прошедшее время" }] },
              { speaker: "B", czech: "Omlouvám se. Jste v pořádku? Nikdo není zraněný?", russian: "Извините. Вы в порядке? Никто не ранен?", keywords: [{ word: "zraněný", startIndex: 40, translation: "раненый", grammar: "zraněný — причастие/прилагательное, tvrdý vzor" }] },
              { speaker: "A", czech: "Jsem v pořádku. Musíme vyplnit záznam o nehodě.", russian: "Я в порядке. Нужно заполнить протокол о ДТП.", keywords: [{ word: "nehodě", startIndex: 40, translation: "аварии (lokál)", grammar: "nehoda — женský род, vzor žena, lokál" }] },
              { speaker: "B", czech: "Ano, tady je moje pojistka a řidičský průkaz.", russian: "Да, вот моя страховка и водительское удостоверение.", keywords: [{ word: "pojistka", startIndex: 18, translation: "страховка", grammar: "pojistka — женský род, vzor žena" }] },
              { speaker: "A", czech: "Zavoláme policii nebo to vyřešíme sami?", russian: "Вызовем полицию или решим сами?", keywords: [{ word: "policii", startIndex: 9, translation: "полицию (akuzativ)", grammar: "policie — женský род, vzor růže, akuzativ" }] },
              { speaker: "B", czech: "Škoda je malá. Vyplníme záznam a nahlásíme to pojišťovně.", russian: "Ущерб небольшой. Заполним протокол и сообщим в страховую.", keywords: [{ word: "pojišťovně", startIndex: 46, translation: "страховой (dativ)", grammar: "pojišťovna — женský род, vzor žena, dativ" }] }
            ]
          },
          {
            id: "drv_d5",
            title: "Парковка",
            lines: [
              { speaker: "A", czech: "Promiňte, je tady volné parkovací místo?", russian: "Извините, тут есть свободное парковочное место?", keywords: [{ word: "parkovací", startIndex: 24, translation: "парковочное", grammar: "parkovací — прилагательное, jarní vzor" }] },
              { speaker: "B", czech: "Tady ne, ale za rohem je placené parkoviště.", russian: "Тут нет, но за углом есть платная парковка.", keywords: [{ word: "parkoviště", startIndex: 33, translation: "парковка", grammar: "parkoviště — средний род, vzor moře" }] },
              { speaker: "A", czech: "Kolik stojí hodina parkování?", russian: "Сколько стоит час парковки?", keywords: [{ word: "parkování", startIndex: 19, translation: "парковки (genitiv)", grammar: "parkování — средний род, vzor stavení" }] },
              { speaker: "B", czech: "Čtyřicet korun za hodinu. Platíte v automatu.", russian: "Сорок крон в час. Платите в автомате.", keywords: [{ word: "automatu", startIndex: 36, translation: "автомате (lokál)", grammar: "automat — мужský род, vzor hrad, lokál" }] },
              { speaker: "A", czech: "Mohu tady parkovat přes noc?", russian: "Можно тут парковаться на ночь?", keywords: [] },
              { speaker: "B", czech: "Ano, noční sazba je sto korun. Parkoviště je hlídané.", russian: "Да, ночной тариф сто крон. Парковка охраняемая.", keywords: [{ word: "hlídané", startIndex: 45, translation: "охраняемая", grammar: "hlídaný — причастие/прилагательное, tvrdý vzor" }] }
            ]
          },
          {
            id: "drv_d6",
            title: "Аренда автомобиля",
            lines: [
              { speaker: "A", czech: "Dobrý den, chtěl bych si půjčit auto na víkend.", russian: "Добрый день, я бы хотел взять машину напрокат на выходные.", keywords: [{ word: "půjčit", startIndex: 25, translation: "одолжить, взять напрокат", grammar: "půjčit — глагол совершенного вида" }] },
              { speaker: "B", czech: "Máme volnou Škodu Octavii. Vyhovuje vám?", russian: "У нас свободна Шкода Октавия. Вам подходит?", keywords: [{ word: "Vyhovuje", startIndex: 27, translation: "подходит", grammar: "vyhovovat — глагол, 3-е лицо ед.ч." }] },
              { speaker: "A", czech: "Ano, to je v pořádku. Kolik to stojí na den?", russian: "Да, хорошо. Сколько стоит в день?", keywords: [] },
              { speaker: "B", czech: "Šest set korun denně včetně pojištění.", russian: "Шестьсот крон в день включая страховку.", keywords: [{ word: "pojištění", startIndex: 28, translation: "страховки (genitiv)", grammar: "pojištění — средний род, vzor stavení, genitiv" }] },
              { speaker: "A", czech: "Jaká je kauce?", russian: "Какой залог?", keywords: [{ word: "kauce", startIndex: 8, translation: "залог", grammar: "kauce — женský род, vzor růže" }] },
              { speaker: "B", czech: "Pět tisíc korun. Vrátíme ji při vrácení auta.", russian: "Пять тысяч крон. Вернём при возврате машины.", keywords: [{ word: "vrácení", startIndex: 32, translation: "возврате (lokál)", grammar: "vrácení — средний род, vzor stavení, lokál" }] }
            ]
          },
          {
            id: "drv_d7",
            title: "Техосмотр",
            lines: [
              { speaker: "A", czech: "Dobrý den, potřebuji technickou kontrolu auta.", russian: "Добрый день, мне нужен техосмотр машины.", keywords: [{ word: "kontrolu", startIndex: 32, translation: "проверку, осмотр (akuzativ)", grammar: "kontrola — женský род, vzor žena, akuzativ" }] },
              { speaker: "B", czech: "Máte objednaný termín?", russian: "У вас записана дата?", keywords: [{ word: "objednaný", startIndex: 5, translation: "заказанный, записанный", grammar: "objednaný — причастие, tvrdý vzor" }] },
              { speaker: "A", czech: "Ano, na dnes v deset hodin. Tady je technický průkaz.", russian: "Да, на сегодня в десять часов. Вот техпаспорт.", keywords: [] },
              { speaker: "B", czech: "Nechte auto tady. Kontrola trvá asi hodinu.", russian: "Оставьте машину здесь. Проверка длится примерно час.", keywords: [{ word: "Kontrola", startIndex: 18, translation: "проверка", grammar: "kontrola — женský род, vzor žena" }] },
              { speaker: "A", czech: "Co se kontroluje?", russian: "Что проверяется?", keywords: [{ word: "kontroluje", startIndex: 6, translation: "проверяется", grammar: "kontrolovat — глагол, 3-е лицо ед.ч." }] },
              { speaker: "B", czech: "Brzdy, světla, emise a celkový stav vozidla.", russian: "Тормоза, фары, выбросы и общее состояние автомобиля.", keywords: [{ word: "vozidla", startIndex: 36, translation: "автомобиля (genitiv)", grammar: "vozidlo — средний род, vzor město, genitiv" }] }
            ]
          }
        ]
      }
    }
  };

  // Export for browser
  if (typeof window !== 'undefined') {
    window.DIALOGUES_DATA = DIALOGUES_DATA;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DIALOGUES_DATA;
  }
})();
