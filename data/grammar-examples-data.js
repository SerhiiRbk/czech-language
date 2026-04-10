// data/grammar-examples-data.js — Примеры склонений для каждого взора и падежа
// Feature: czech-a2-exam-prep

(function () {
  var GRAMMAR_EXAMPLES_DATA = {
    "pán": {
      "nominativ": [
        { word: "soused", singular: "soused", plural: "sousedi/sousedé", sentence: "Soused je doma.", sentenceRu: "Сосед дома." },
        { word: "student", singular: "student", plural: "studenti", sentence: "Student čte knihu.", sentenceRu: "Студент читает книгу." },
        { word: "doktor", singular: "doktor", plural: "doktoři", sentence: "Doktor přijde brzy.", sentenceRu: "Доктор скоро придёт." },
        { word: "Čech", singular: "Čech", plural: "Češi", sentence: "Čech mluví česky.", sentenceRu: "Чех говорит по-чешски." },
        { word: "kamarád", singular: "kamarád", plural: "kamarádi", sentence: "Kamarád mi pomáhá.", sentenceRu: "Друг мне помогает." },
        { word: "bratr", singular: "bratr", plural: "bratři/bratři", sentence: "Bratr pracuje v Praze.", sentenceRu: "Брат работает в Праге." },
        { word: "syn", singular: "syn", plural: "synové", sentence: "Syn chodí do školy.", sentenceRu: "Сын ходит в школу." }
      ],
      "genitiv": [
        { word: "soused", singular: "souseda", plural: "sousedů", sentence: "Dům souseda je velký.", sentenceRu: "Дом соседа большой." },
        { word: "student", singular: "studenta", plural: "studentů", sentence: "Kniha studenta leží na stole.", sentenceRu: "Книга студента лежит на столе." },
        { word: "doktor", singular: "doktora", plural: "doktorů", sentence: "Ordinace doktora je zavřená.", sentenceRu: "Кабинет доктора закрыт." },
        { word: "Čech", singular: "Čecha", plural: "Čechů", sentence: "Jazyk Čechů je krásný.", sentenceRu: "Язык чехов красивый." },
        { word: "kamarád", singular: "kamaráda", plural: "kamarádů", sentence: "Auto kamaráda je nové.", sentenceRu: "Машина друга новая." },
        { word: "bratr", singular: "bratra", plural: "bratrů", sentence: "Byt bratra je malý.", sentenceRu: "Квартира брата маленькая." },
        { word: "syn", singular: "syna", plural: "synů", sentence: "Škola syna je daleko.", sentenceRu: "Школа сына далеко." }
      ],
      "dativ": [
        { word: "soused", singular: "sousedovi", plural: "sousedům", sentence: "Dám to sousedovi.", sentenceRu: "Я дам это соседу." },
        { word: "student", singular: "studentovi", plural: "studentům", sentence: "Učitel vysvětluje studentovi.", sentenceRu: "Учитель объясняет студенту." },
        { word: "doktor", singular: "doktorovi", plural: "doktorům", sentence: "Řekni to doktorovi.", sentenceRu: "Скажи это доктору." },
        { word: "Čech", singular: "Čechovi", plural: "Čechům", sentence: "Pomáhám Čechovi s ruštinou.", sentenceRu: "Помогаю чеху с русским." },
        { word: "kamarád", singular: "kamarádovi", plural: "kamarádům", sentence: "Volám kamarádovi.", sentenceRu: "Звоню другу." },
        { word: "bratr", singular: "bratrovi", plural: "bratrům", sentence: "Píšu bratrovi dopis.", sentenceRu: "Пишу брату письмо." },
        { word: "syn", singular: "synovi", plural: "synům", sentence: "Koupím synovi dárek.", sentenceRu: "Куплю сыну подарок." }
      ],
      "akuzativ": [
        { word: "soused", singular: "souseda", plural: "sousedy", sentence: "Vidím souseda na ulici.", sentenceRu: "Вижу соседа на улице." },
        { word: "student", singular: "studenta", plural: "studenty", sentence: "Znám toho studenta.", sentenceRu: "Знаю этого студента." },
        { word: "doktor", singular: "doktora", plural: "doktory", sentence: "Hledám doktora.", sentenceRu: "Ищу доктора." },
        { word: "Čech", singular: "Čecha", plural: "Čechy", sentence: "Potkala jsem Čecha v Berlíně.", sentenceRu: "Я встретила чеха в Берлине." },
        { word: "kamarád", singular: "kamaráda", plural: "kamarády", sentence: "Navštívím kamaráda.", sentenceRu: "Навещу друга." },
        { word: "bratr", singular: "bratra", plural: "bratry", sentence: "Čekám na bratra.", sentenceRu: "Жду брата." },
        { word: "syn", singular: "syna", plural: "syny", sentence: "Vezmu syna do parku.", sentenceRu: "Возьму сына в парк." }
      ],
      "vokativ": [
        { word: "soused", singular: "sousede!", plural: "sousedi!", sentence: "Sousede, pojďte sem!", sentenceRu: "Сосед, идите сюда!" },
        { word: "student", singular: "studente!", plural: "studenti!", sentence: "Studente, poslouchejte!", sentenceRu: "Студент, слушайте!" },
        { word: "doktor", singular: "doktore!", plural: "doktoři!", sentence: "Doktore, pomozte mi!", sentenceRu: "Доктор, помогите мне!" },
        { word: "Čech", singular: "Čechu!", plural: "Češi!", sentence: "Čechu, odkud jste?", sentenceRu: "Чех, откуда вы?" },
        { word: "kamarád", singular: "kamaráde!", plural: "kamarádi!", sentence: "Kamaráde, počkej!", sentenceRu: "Друг, подожди!" },
        { word: "bratr", singular: "bratře!", plural: "bratři!", sentence: "Bratře, zavolej mi!", sentenceRu: "Брат, позвони мне!" },
        { word: "syn", singular: "synu!", plural: "synové!", sentence: "Synu, pojď domů!", sentenceRu: "Сын, иди домой!" }
      ],
      "lokál": [
        { word: "soused", singular: "sousedovi", plural: "sousedech", sentence: "Mluvíme o sousedovi.", sentenceRu: "Мы говорим о соседе." },
        { word: "student", singular: "studentovi", plural: "studentech", sentence: "Přemýšlím o studentovi.", sentenceRu: "Думаю о студенте." },
        { word: "doktor", singular: "doktorovi", plural: "doktorech", sentence: "Čtu o doktorovi.", sentenceRu: "Читаю о докторе." },
        { word: "Čech", singular: "Čechovi", plural: "Češích", sentence: "Vím o Čechovi hodně.", sentenceRu: "Знаю о чехе много." },
        { word: "kamarád", singular: "kamarádovi", plural: "kamarádech", sentence: "Vyprávím o kamarádovi.", sentenceRu: "Рассказываю о друге." },
        { word: "bratr", singular: "bratrovi", plural: "bratrech", sentence: "Myslím na bratrovi.", sentenceRu: "Думаю о брате." },
        { word: "syn", singular: "synovi", plural: "synech", sentence: "Mluvím o synovi.", sentenceRu: "Говорю о сыне." }
      ],
      "instrumentál": [
        { word: "soused", singular: "sousedem", plural: "sousedy", sentence: "Mluvím se sousedem.", sentenceRu: "Разговариваю с соседом." },
        { word: "student", singular: "studentem", plural: "studenty", sentence: "Sedím vedle studenta.", sentenceRu: "Сижу рядом со студентом." },
        { word: "doktor", singular: "doktorem", plural: "doktory", sentence: "Jdu k lékaři s doktorem.", sentenceRu: "Иду к врачу с доктором." },
        { word: "Čech", singular: "Čechem", plural: "Čechy", sentence: "Pracuji s Čechem.", sentenceRu: "Работаю с чехом." },
        { word: "kamarád", singular: "kamarádem", plural: "kamarády", sentence: "Hraji fotbal s kamarádem.", sentenceRu: "Играю в футбол с другом." },
        { word: "bratr", singular: "bratrem", plural: "bratry", sentence: "Bydlím s bratrem.", sentenceRu: "Живу с братом." },
        { word: "syn", singular: "synem", plural: "syny", sentence: "Jdu na procházku se synem.", sentenceRu: "Иду на прогулку с сыном." }
      ]
    },
    "muž": {
      "nominativ": [
        { word: "učitel", singular: "učitel", plural: "učitelé", sentence: "Učitel vysvětluje gramatiku.", sentenceRu: "Учитель объясняет грамматику." },
        { word: "přítel", singular: "přítel", plural: "přátelé", sentence: "Přítel přijde večer.", sentenceRu: "Друг придёт вечером." },
        { word: "prodavač", singular: "prodavač", plural: "prodavači", sentence: "Prodavač je milý.", sentenceRu: "Продавец милый." },
        { word: "řidič", singular: "řidič", plural: "řidiči", sentence: "Řidič zastavil autobus.", sentenceRu: "Водитель остановил автобус." },
        { word: "lékař", singular: "lékař", plural: "lékaři", sentence: "Lékař mě vyšetřil.", sentenceRu: "Врач меня осмотрел." },
        { word: "malíř", singular: "malíř", plural: "malíři", sentence: "Malíř maluje obraz.", sentenceRu: "Художник рисует картину." },
        { word: "otec", singular: "otec", plural: "otcové", sentence: "Otec vaří oběd.", sentenceRu: "Отец готовит обед." }
      ],
      "genitiv": [
        { word: "učitel", singular: "učitele", plural: "učitelů", sentence: "Třída učitele je velká.", sentenceRu: "Класс учителя большой." },
        { word: "přítel", singular: "přítele", plural: "přátel", sentence: "Dům přítele je blízko.", sentenceRu: "Дом друга близко." },
        { word: "prodavač", singular: "prodavače", plural: "prodavačů", sentence: "Obchod prodavače je zavřený.", sentenceRu: "Магазин продавца закрыт." },
        { word: "řidič", singular: "řidiče", plural: "řidičů", sentence: "Průkaz řidiče je platný.", sentenceRu: "Удостоверение водителя действительно." },
        { word: "lékař", singular: "lékaře", plural: "lékařů", sentence: "Ordinace lékaře je v centru.", sentenceRu: "Кабинет врача в центре." },
        { word: "malíř", singular: "malíře", plural: "malířů", sentence: "Obraz malíře je krásný.", sentenceRu: "Картина художника красивая." },
        { word: "otec", singular: "otce", plural: "otců", sentence: "Auto otce je staré.", sentenceRu: "Машина отца старая." }
      ],
      "dativ": [
        { word: "učitel", singular: "učiteli", plural: "učitelům", sentence: "Dám úkol učiteli.", sentenceRu: "Дам задание учителю." },
        { word: "přítel", singular: "příteli", plural: "přátelům", sentence: "Napíšu příteli zprávu.", sentenceRu: "Напишу другу сообщение." },
        { word: "prodavač", singular: "prodavači", plural: "prodavačům", sentence: "Zaplatím prodavači.", sentenceRu: "Заплачу продавцу." },
        { word: "řidič", singular: "řidiči", plural: "řidičům", sentence: "Řekni to řidiči.", sentenceRu: "Скажи это водителю." },
        { word: "lékař", singular: "lékaři", plural: "lékařům", sentence: "Zavolám lékaři.", sentenceRu: "Позвоню врачу." },
        { word: "malíř", singular: "malíři", plural: "malířům", sentence: "Objednal jsem malíři barvy.", sentenceRu: "Заказал художнику краски." },
        { word: "otec", singular: "otci", plural: "otcům", sentence: "Koupím otci knihu.", sentenceRu: "Куплю отцу книгу." }
      ],
      "akuzativ": [
        { word: "učitel", singular: "učitele", plural: "učitele", sentence: "Vidím učitele ve škole.", sentenceRu: "Вижу учителя в школе." },
        { word: "přítel", singular: "přítele", plural: "přátele", sentence: "Navštívím přítele.", sentenceRu: "Навещу друга." },
        { word: "prodavač", singular: "prodavače", plural: "prodavače", sentence: "Hledám prodavače.", sentenceRu: "Ищу продавца." },
        { word: "řidič", singular: "řidiče", plural: "řidiče", sentence: "Zavolej řidiče.", sentenceRu: "Позови водителя." },
        { word: "lékař", singular: "lékaře", plural: "lékaře", sentence: "Potřebuji lékaře.", sentenceRu: "Мне нужен врач." },
        { word: "malíř", singular: "malíře", plural: "malíře", sentence: "Znám toho malíře.", sentenceRu: "Знаю этого художника." },
        { word: "otec", singular: "otce", plural: "otce", sentence: "Čekám na otce.", sentenceRu: "Жду отца." }
      ],
      "vokativ": [
        { word: "učitel", singular: "učiteli!", plural: "učitelé!", sentence: "Učiteli, mám otázku!", sentenceRu: "Учитель, у меня вопрос!" },
        { word: "přítel", singular: "příteli!", plural: "přátelé!", sentence: "Příteli, pomoz mi!", sentenceRu: "Друг, помоги мне!" },
        { word: "prodavač", singular: "prodavači!", plural: "prodavači!", sentence: "Prodavači, kolik to stojí?", sentenceRu: "Продавец, сколько это стоит?" },
        { word: "řidič", singular: "řidiči!", plural: "řidiči!", sentence: "Řidiči, zastavte prosím!", sentenceRu: "Водитель, остановите, пожалуйста!" },
        { word: "lékař", singular: "lékaři!", plural: "lékaři!", sentence: "Lékaři, bolí mě hlava!", sentenceRu: "Доктор, у меня болит голова!" },
        { word: "malíř", singular: "malíři!", plural: "malíři!", sentence: "Malíři, ukažte mi obraz!", sentenceRu: "Художник, покажите мне картину!" },
        { word: "otec", singular: "otče!", plural: "otcové!", sentence: "Otče, pojď sem!", sentenceRu: "Отец, иди сюда!" }
      ],
      "lokál": [
        { word: "učitel", singular: "učiteli", plural: "učitelích", sentence: "Mluvíme o učiteli.", sentenceRu: "Мы говорим об учителе." },
        { word: "přítel", singular: "příteli", plural: "přátelích", sentence: "Vyprávím o příteli.", sentenceRu: "Рассказываю о друге." },
        { word: "prodavač", singular: "prodavači", plural: "prodavačích", sentence: "Čtu o prodavači.", sentenceRu: "Читаю о продавце." },
        { word: "řidič", singular: "řidiči", plural: "řidičích", sentence: "Slyšel jsem o řidiči.", sentenceRu: "Слышал о водителе." },
        { word: "lékař", singular: "lékaři", plural: "lékařích", sentence: "Přemýšlím o lékaři.", sentenceRu: "Думаю о враче." },
        { word: "malíř", singular: "malíři", plural: "malířích", sentence: "Vím o malíři hodně.", sentenceRu: "Знаю о художнике много." },
        { word: "otec", singular: "otci", plural: "otcích", sentence: "Mluvím o otci.", sentenceRu: "Говорю об отце." }
      ],
      "instrumentál": [
        { word: "učitel", singular: "učitelem", plural: "učiteli", sentence: "Mluvím s učitelem.", sentenceRu: "Разговариваю с учителем." },
        { word: "přítel", singular: "přítelem", plural: "přáteli", sentence: "Jdu s přítelem do kina.", sentenceRu: "Иду с другом в кино." },
        { word: "prodavač", singular: "prodavačem", plural: "prodavači", sentence: "Jednám s prodavačem.", sentenceRu: "Договариваюсь с продавцом." },
        { word: "řidič", singular: "řidičem", plural: "řidiči", sentence: "Jedu s řidičem.", sentenceRu: "Еду с водителем." },
        { word: "lékař", singular: "lékařem", plural: "lékaři", sentence: "Konzultuji s lékařem.", sentenceRu: "Консультируюсь с врачом." },
        { word: "malíř", singular: "malířem", plural: "malíři", sentence: "Pracuji s malířem.", sentenceRu: "Работаю с художником." },
        { word: "otec", singular: "otcem", plural: "otci", sentence: "Bydlím s otcem.", sentenceRu: "Живу с отцом." }
      ]
    },
    "hrad": {
      "nominativ": [
        { word: "obchod", singular: "obchod", plural: "obchody", sentence: "Obchod je otevřený.", sentenceRu: "Магазин открыт." },
        { word: "dům", singular: "dům", plural: "domy", sentence: "Dům je starý.", sentenceRu: "Дом старый." },
        { word: "stůl", singular: "stůl", plural: "stoly", sentence: "Stůl je v kuchyni.", sentenceRu: "Стол на кухне." },
        { word: "vlak", singular: "vlak", plural: "vlaky", sentence: "Vlak přijíždí v osm.", sentenceRu: "Поезд приезжает в восемь." },
        { word: "telefon", singular: "telefon", plural: "telefony", sentence: "Telefon zvoní.", sentenceRu: "Телефон звонит." },
        { word: "les", singular: "les", plural: "lesy", sentence: "Les je krásný na podzim.", sentenceRu: "Лес красивый осенью." },
        { word: "jazyk", singular: "jazyk", plural: "jazyky", sentence: "Jazyk je těžký.", sentenceRu: "Язык трудный." }
      ],
      "genitiv": [
        { word: "obchod", singular: "obchodu", plural: "obchodů", sentence: "Dveře obchodu jsou zavřené.", sentenceRu: "Двери магазина закрыты." },
        { word: "dům", singular: "domu", plural: "domů", sentence: "Střecha domu je červená.", sentenceRu: "Крыша дома красная." },
        { word: "stůl", singular: "stolu", plural: "stolů", sentence: "Noha stolu je zlomená.", sentenceRu: "Ножка стола сломана." },
        { word: "vlak", singular: "vlaku", plural: "vlaků", sentence: "Příjezd vlaku je v deset.", sentenceRu: "Прибытие поезда в десять." },
        { word: "telefon", singular: "telefonu", plural: "telefonů", sentence: "Displej telefonu je rozbitý.", sentenceRu: "Экран телефона разбит." },
        { word: "les", singular: "lesa", plural: "lesů", sentence: "Okraj lesa je blízko.", sentenceRu: "Край леса близко." },
        { word: "jazyk", singular: "jazyka", plural: "jazyků", sentence: "Studium jazyka je důležité.", sentenceRu: "Изучение языка важно." }
      ],
      "dativ": [
        { word: "obchod", singular: "obchodu", plural: "obchodům", sentence: "Jdu k obchodu.", sentenceRu: "Иду к магазину." },
        { word: "dům", singular: "domu", plural: "domům", sentence: "Blížím se k domu.", sentenceRu: "Приближаюсь к дому." },
        { word: "stůl", singular: "stolu", plural: "stolům", sentence: "Přistoupil ke stolu.", sentenceRu: "Подошёл к столу." },
        { word: "vlak", singular: "vlaku", plural: "vlakům", sentence: "Běžím k vlaku.", sentenceRu: "Бегу к поезду." },
        { word: "telefon", singular: "telefonu", plural: "telefonům", sentence: "Vrátím se k telefonu.", sentenceRu: "Вернусь к телефону." },
        { word: "les", singular: "lesu", plural: "lesům", sentence: "Jdeme k lesu.", sentenceRu: "Идём к лесу." },
        { word: "jazyk", singular: "jazyku", plural: "jazykům", sentence: "Věnuji se jazyku.", sentenceRu: "Занимаюсь языком." }
      ],
      "akuzativ": [
        { word: "obchod", singular: "obchod", plural: "obchody", sentence: "Vidím obchod na rohu.", sentenceRu: "Вижу магазин на углу." },
        { word: "dům", singular: "dům", plural: "domy", sentence: "Kupujeme dům.", sentenceRu: "Покупаем дом." },
        { word: "stůl", singular: "stůl", plural: "stoly", sentence: "Koupil jsem nový stůl.", sentenceRu: "Купил новый стол." },
        { word: "vlak", singular: "vlak", plural: "vlaky", sentence: "Čekám na vlak.", sentenceRu: "Жду поезд." },
        { word: "telefon", singular: "telefon", plural: "telefony", sentence: "Ztratil jsem telefon.", sentenceRu: "Потерял телефон." },
        { word: "les", singular: "les", plural: "lesy", sentence: "Vidím les z okna.", sentenceRu: "Вижу лес из окна." },
        { word: "jazyk", singular: "jazyk", plural: "jazyky", sentence: "Studuji cizí jazyk.", sentenceRu: "Изучаю иностранный язык." }
      ],
      "vokativ": [
        { word: "obchod", singular: "obchode!", plural: "obchody!", sentence: "Obchode, otevři se!", sentenceRu: "Магазин, откройся!" },
        { word: "dům", singular: "dome!", plural: "domy!", sentence: "Dome, stůj pevně!", sentenceRu: "Дом, стой крепко!" },
        { word: "stůl", singular: "stole!", plural: "stoly!", sentence: "Stole, vydrž!", sentenceRu: "Стол, держись!" },
        { word: "vlak", singular: "vlaku!", plural: "vlaky!", sentence: "Vlaku, počkej!", sentenceRu: "Поезд, подожди!" },
        { word: "telefon", singular: "telefone!", plural: "telefony!", sentence: "Telefone, nezvoň!", sentenceRu: "Телефон, не звони!" },
        { word: "les", singular: "lese!", plural: "lesy!", sentence: "Lese, jsi krásný!", sentenceRu: "Лес, ты красивый!" },
        { word: "jazyk", singular: "jazyku!", plural: "jazyky!", sentence: "Jazyku, proč jsi tak těžký?", sentenceRu: "Язык, почему ты такой трудный?" }
      ],
      "lokál": [
        { word: "obchod", singular: "obchodě/obchodu", plural: "obchodech", sentence: "Jsem v obchodě.", sentenceRu: "Я в магазине." },
        { word: "dům", singular: "domě/domu", plural: "domech", sentence: "Bydlím v tomto domě.", sentenceRu: "Живу в этом доме." },
        { word: "stůl", singular: "stole/stolu", plural: "stolech", sentence: "Kniha je na stole.", sentenceRu: "Книга на столе." },
        { word: "vlak", singular: "vlaku", plural: "vlacích", sentence: "Sedím ve vlaku.", sentenceRu: "Сижу в поезде." },
        { word: "telefon", singular: "telefonu", plural: "telefonech", sentence: "Mám to v telefonu.", sentenceRu: "У меня это в телефоне." },
        { word: "les", singular: "lese/lesu", plural: "lesích", sentence: "Chodíme v lese.", sentenceRu: "Гуляем в лесу." },
        { word: "jazyk", singular: "jazyce/jazyku", plural: "jazycích", sentence: "Mluvím v cizím jazyce.", sentenceRu: "Говорю на иностранном языке." }
      ],
      "instrumentál": [
        { word: "obchod", singular: "obchodem", plural: "obchody", sentence: "Jdu za obchodem.", sentenceRu: "Иду за магазином." },
        { word: "dům", singular: "domem", plural: "domy", sentence: "Za domem je zahrada.", sentenceRu: "За домом сад." },
        { word: "stůl", singular: "stolem", plural: "stoly", sentence: "Sedím za stolem.", sentenceRu: "Сижу за столом." },
        { word: "vlak", singular: "vlakem", plural: "vlaky", sentence: "Jedu vlakem do Brna.", sentenceRu: "Еду поездом в Брно." },
        { word: "telefon", singular: "telefonem", plural: "telefony", sentence: "Platím telefonem.", sentenceRu: "Плачу телефоном." },
        { word: "les", singular: "lesem", plural: "lesy", sentence: "Cesta vede lesem.", sentenceRu: "Дорога ведёт через лес." },
        { word: "jazyk", singular: "jazykem", plural: "jazyky", sentence: "Mluví plynně dvěma jazyky.", sentenceRu: "Говорит свободно на двух языках." }
      ]
    },
    "stroj": {
      "nominativ": [
        { word: "počítač", singular: "počítač", plural: "počítače", sentence: "Počítač je na stole.", sentenceRu: "Компьютер на столе." },
        { word: "klíč", singular: "klíč", plural: "klíče", sentence: "Klíč je v kapse.", sentenceRu: "Ключ в кармане." },
        { word: "nůž", singular: "nůž", plural: "nože", sentence: "Nůž je ostrý.", sentenceRu: "Нож острый." },
        { word: "koš", singular: "koš", plural: "koše", sentence: "Koš je plný.", sentenceRu: "Корзина полная." },
        { word: "pokoj", singular: "pokoj", plural: "pokoje", sentence: "Pokoj je čistý.", sentenceRu: "Комната чистая." },
        { word: "míč", singular: "míč", plural: "míče", sentence: "Míč leží na trávě.", sentenceRu: "Мяч лежит на траве." },
        { word: "déšť", singular: "déšť", plural: "deště", sentence: "Déšť padá celý den.", sentenceRu: "Дождь идёт весь день." }
      ],
      "genitiv": [
        { word: "počítač", singular: "počítače", plural: "počítačů", sentence: "Obrazovka počítače je velká.", sentenceRu: "Экран компьютера большой." },
        { word: "klíč", singular: "klíče", plural: "klíčů", sentence: "Nemám klíče od domu.", sentenceRu: "У меня нет ключей от дома." },
        { word: "nůž", singular: "nože", plural: "nožů", sentence: "Ostří nože je tupé.", sentenceRu: "Лезвие ножа тупое." },
        { word: "koš", singular: "koše", plural: "košů", sentence: "Obsah koše je prázdný.", sentenceRu: "Содержимое корзины пустое." },
        { word: "pokoj", singular: "pokoje", plural: "pokojů", sentence: "Okno pokoje je otevřené.", sentenceRu: "Окно комнаты открыто." },
        { word: "míč", singular: "míče", plural: "míčů", sentence: "Barva míče je červená.", sentenceRu: "Цвет мяча красный." },
        { word: "déšť", singular: "deště", plural: "dešťů", sentence: "Zvuk deště je příjemný.", sentenceRu: "Звук дождя приятный." }
      ],
      "dativ": [
        { word: "počítač", singular: "počítači", plural: "počítačům", sentence: "Přistoupím k počítači.", sentenceRu: "Подойду к компьютеру." },
        { word: "klíč", singular: "klíči", plural: "klíčům", sentence: "Přidám kroužek ke klíči.", sentenceRu: "Добавлю кольцо к ключу." },
        { word: "nůž", singular: "noži", plural: "nožům", sentence: "Dej pozor k noži.", sentenceRu: "Будь осторожен с ножом." },
        { word: "koš", singular: "koši", plural: "košům", sentence: "Jdu ke koši.", sentenceRu: "Иду к корзине." },
        { word: "pokoj", singular: "pokoji", plural: "pokojům", sentence: "Jdu k pokoji.", sentenceRu: "Иду к комнате." },
        { word: "míč", singular: "míči", plural: "míčům", sentence: "Běžím k míči.", sentenceRu: "Бегу к мячу." },
        { word: "déšť", singular: "dešti", plural: "dešťům", sentence: "Navzdory dešti jdeme ven.", sentenceRu: "Несмотря на дождь, идём гулять." }
      ],
      "akuzativ": [
        { word: "počítač", singular: "počítač", plural: "počítače", sentence: "Koupil jsem nový počítač.", sentenceRu: "Купил новый компьютер." },
        { word: "klíč", singular: "klíč", plural: "klíče", sentence: "Hledám klíč.", sentenceRu: "Ищу ключ." },
        { word: "nůž", singular: "nůž", plural: "nože", sentence: "Podej mi nůž.", sentenceRu: "Подай мне нож." },
        { word: "koš", singular: "koš", plural: "koše", sentence: "Hoď to do koše.", sentenceRu: "Брось это в корзину." },
        { word: "pokoj", singular: "pokoj", plural: "pokoje", sentence: "Uklízím pokoj.", sentenceRu: "Убираю комнату." },
        { word: "míč", singular: "míč", plural: "míče", sentence: "Kopni míč.", sentenceRu: "Пни мяч." },
        { word: "déšť", singular: "déšť", plural: "deště", sentence: "Nemám rád déšť.", sentenceRu: "Не люблю дождь." }
      ],
      "vokativ": [
        { word: "počítač", singular: "počítači!", plural: "počítače!", sentence: "Počítači, funguj!", sentenceRu: "Компьютер, работай!" },
        { word: "klíč", singular: "klíči!", plural: "klíče!", sentence: "Klíči, kde jsi?", sentenceRu: "Ключ, где ты?" },
        { word: "nůž", singular: "noži!", plural: "nože!", sentence: "Noži, buď ostrý!", sentenceRu: "Нож, будь острым!" },
        { word: "koš", singular: "koši!", plural: "koše!", sentence: "Koši, nepadej!", sentenceRu: "Корзина, не падай!" },
        { word: "pokoj", singular: "pokoji!", plural: "pokoje!", sentence: "Pokoji, jsi malý!", sentenceRu: "Комната, ты маленькая!" },
        { word: "míč", singular: "míči!", plural: "míče!", sentence: "Míči, leť dál!", sentenceRu: "Мяч, лети дальше!" },
        { word: "déšť", singular: "dešti!", plural: "deště!", sentence: "Dešti, přestaň!", sentenceRu: "Дождь, перестань!" }
      ],
      "lokál": [
        { word: "počítač", singular: "počítači", plural: "počítačích", sentence: "Pracuji na počítači.", sentenceRu: "Работаю на компьютере." },
        { word: "klíč", singular: "klíči", plural: "klíčích", sentence: "Visí to na klíči.", sentenceRu: "Это висит на ключе." },
        { word: "nůž", singular: "noži", plural: "nožích", sentence: "Na noži je maslo.", sentenceRu: "На ноже масло." },
        { word: "koš", singular: "koši", plural: "koších", sentence: "V koši je odpad.", sentenceRu: "В корзине мусор." },
        { word: "pokoj", singular: "pokoji", plural: "pokojích", sentence: "Jsem v pokoji.", sentenceRu: "Я в комнате." },
        { word: "míč", singular: "míči", plural: "míčích", sentence: "Na míči je bláto.", sentenceRu: "На мяче грязь." },
        { word: "déšť", singular: "dešti", plural: "deštích", sentence: "Stojím v dešti.", sentenceRu: "Стою под дождём." }
      ],
      "instrumentál": [
        { word: "počítač", singular: "počítačem", plural: "počítači", sentence: "Pracuji s počítačem.", sentenceRu: "Работаю с компьютером." },
        { word: "klíč", singular: "klíčem", plural: "klíči", sentence: "Otevřu dveře klíčem.", sentenceRu: "Открою дверь ключом." },
        { word: "nůž", singular: "nožem", plural: "noži", sentence: "Krájím chleba nožem.", sentenceRu: "Режу хлеб ножом." },
        { word: "koš", singular: "košem", plural: "koši", sentence: "Jdu s košem na trh.", sentenceRu: "Иду с корзиной на рынок." },
        { word: "pokoj", singular: "pokojem", plural: "pokoji", sentence: "Jsem spokojen s pokojem.", sentenceRu: "Доволен комнатой." },
        { word: "míč", singular: "míčem", plural: "míči", sentence: "Hraji si s míčem.", sentenceRu: "Играю с мячом." },
        { word: "déšť", singular: "deštěm", plural: "dešti", sentence: "Přišel jsem s deštěm.", sentenceRu: "Пришёл вместе с дождём." }
      ]
    },
    "předseda": {
      "nominativ": [
        { word: "kolega", singular: "kolega", plural: "kolegové", sentence: "Kolega pracuje vedle mě.", sentenceRu: "Коллега работает рядом со мной." },
        { word: "starosta", singular: "starosta", plural: "starostové", sentence: "Starosta řídí město.", sentenceRu: "Староста управляет городом." },
        { word: "turista", singular: "turista", plural: "turisté", sentence: "Turista fotografuje Prahu.", sentenceRu: "Турист фотографирует Прагу." },
        { word: "houslista", singular: "houslista", plural: "houslisté", sentence: "Houslista hraje krásně.", sentenceRu: "Скрипач играет красиво." },
        { word: "fotbalista", singular: "fotbalista", plural: "fotbalisté", sentence: "Fotbalista běží rychle.", sentenceRu: "Футболист бежит быстро." },
        { word: "pianista", singular: "pianista", plural: "pianisté", sentence: "Pianista cvičí každý den.", sentenceRu: "Пианист занимается каждый день." },
        { word: "cyklista", singular: "cyklista", plural: "cyklisté", sentence: "Cyklista jede po silnici.", sentenceRu: "Велосипедист едет по дороге." }
      ],
      "genitiv": [
        { word: "kolega", singular: "kolegy", plural: "kolegů", sentence: "Kancelář kolegy je velká.", sentenceRu: "Кабинет коллеги большой." },
        { word: "starosta", singular: "starosty", plural: "starostů", sentence: "Rozhodnutí starosty je důležité.", sentenceRu: "Решение старосты важное." },
        { word: "turista", singular: "turisty", plural: "turistů", sentence: "Batoh turisty je těžký.", sentenceRu: "Рюкзак туриста тяжёлый." },
        { word: "houslista", singular: "houslisty", plural: "houslistů", sentence: "Koncert houslisty byl skvělý.", sentenceRu: "Концерт скрипача был отличный." },
        { word: "fotbalista", singular: "fotbalisty", plural: "fotbalistů", sentence: "Gól fotbalisty byl krásný.", sentenceRu: "Гол футболиста был красивый." },
        { word: "pianista", singular: "pianisty", plural: "pianistů", sentence: "Vystoupení pianisty se líbilo.", sentenceRu: "Выступление пианиста понравилось." },
        { word: "cyklista", singular: "cyklisty", plural: "cyklistů", sentence: "Kolo cyklisty je nové.", sentenceRu: "Велосипед велосипедиста новый." }
      ],
      "dativ": [
        { word: "kolega", singular: "kolegovi", plural: "kolegům", sentence: "Pomáhám kolegovi.", sentenceRu: "Помогаю коллеге." },
        { word: "starosta", singular: "starostovi", plural: "starostům", sentence: "Napíšu starostovi dopis.", sentenceRu: "Напишу старосте письмо." },
        { word: "turista", singular: "turistovi", plural: "turistům", sentence: "Ukážu turistovi cestu.", sentenceRu: "Покажу туристу дорогу." },
        { word: "houslista", singular: "houslistovi", plural: "houslistům", sentence: "Tleskám houslistovi.", sentenceRu: "Аплодирую скрипачу." },
        { word: "fotbalista", singular: "fotbalistovi", plural: "fotbalistům", sentence: "Fandím fotbalistovi.", sentenceRu: "Болею за футболиста." },
        { word: "pianista", singular: "pianistovi", plural: "pianistům", sentence: "Gratuluju pianistovi.", sentenceRu: "Поздравляю пианиста." },
        { word: "cyklista", singular: "cyklistovi", plural: "cyklistům", sentence: "Dám cyklistovi vodu.", sentenceRu: "Дам велосипедисту воду." }
      ],
      "akuzativ": [
        { word: "kolega", singular: "kolegu", plural: "kolegy", sentence: "Vidím kolegu v kanceláři.", sentenceRu: "Вижу коллегу в офисе." },
        { word: "starosta", singular: "starostu", plural: "starosty", sentence: "Znám starostu osobně.", sentenceRu: "Знаю старосту лично." },
        { word: "turista", singular: "turistu", plural: "turisty", sentence: "Potkali jsme turistu.", sentenceRu: "Мы встретили туриста." },
        { word: "houslista", singular: "houslistu", plural: "houslisty", sentence: "Slyšel jsem houslistu.", sentenceRu: "Слышал скрипача." },
        { word: "fotbalista", singular: "fotbalistu", plural: "fotbalisty", sentence: "Obdivuji fotbalistu.", sentenceRu: "Восхищаюсь футболистом." },
        { word: "pianista", singular: "pianistu", plural: "pianisty", sentence: "Pozval jsem pianistu.", sentenceRu: "Пригласил пианиста." },
        { word: "cyklista", singular: "cyklistu", plural: "cyklisty", sentence: "Vidím cyklistu na silnici.", sentenceRu: "Вижу велосипедиста на дороге." }
      ],
      "vokativ": [
        { word: "kolega", singular: "kolego!", plural: "kolegové!", sentence: "Kolego, pojď na oběd!", sentenceRu: "Коллега, пойдём на обед!" },
        { word: "starosta", singular: "starosto!", plural: "starostové!", sentence: "Starosto, pomozte nám!", sentenceRu: "Староста, помогите нам!" },
        { word: "turista", singular: "turisto!", plural: "turisté!", sentence: "Turisto, pozor na auto!", sentenceRu: "Турист, осторожно, машина!" },
        { word: "houslista", singular: "houslisto!", plural: "houslisté!", sentence: "Houslisto, zahrajte nám!", sentenceRu: "Скрипач, сыграйте нам!" },
        { word: "fotbalista", singular: "fotbalisto!", plural: "fotbalisté!", sentence: "Fotbalisto, střílej!", sentenceRu: "Футболист, стреляй!" },
        { word: "pianista", singular: "pianisto!", plural: "pianisté!", sentence: "Pianisto, zahrajte!", sentenceRu: "Пианист, сыграйте!" },
        { word: "cyklista", singular: "cyklisto!", plural: "cyklisté!", sentence: "Cyklisto, dej pozor!", sentenceRu: "Велосипедист, будь осторожен!" }
      ],
      "lokál": [
        { word: "kolega", singular: "kolegovi", plural: "kolezích", sentence: "Mluvím o kolegovi.", sentenceRu: "Говорю о коллеге." },
        { word: "starosta", singular: "starostovi", plural: "starostech", sentence: "Čtu o starostovi.", sentenceRu: "Читаю о старосте." },
        { word: "turista", singular: "turistovi", plural: "turistech", sentence: "Slyšel jsem o turistovi.", sentenceRu: "Слышал о туристе." },
        { word: "houslista", singular: "houslistovi", plural: "houslistech", sentence: "Vím o houslistovi.", sentenceRu: "Знаю о скрипаче." },
        { word: "fotbalista", singular: "fotbalistovi", plural: "fotbalistech", sentence: "Píšou o fotbalistovi.", sentenceRu: "Пишут о футболисте." },
        { word: "pianista", singular: "pianistovi", plural: "pianistech", sentence: "Čtu o pianistovi.", sentenceRu: "Читаю о пианисте." },
        { word: "cyklista", singular: "cyklistovi", plural: "cyklistech", sentence: "Mluvíme o cyklistovi.", sentenceRu: "Говорим о велосипедисте." }
      ],
      "instrumentál": [
        { word: "kolega", singular: "kolegou", plural: "kolegy", sentence: "Pracuji s kolegou.", sentenceRu: "Работаю с коллегой." },
        { word: "starosta", singular: "starostou", plural: "starosty", sentence: "Jednám se starostou.", sentenceRu: "Веду переговоры со старостой." },
        { word: "turista", singular: "turistou", plural: "turisty", sentence: "Mluvím s turistou.", sentenceRu: "Разговариваю с туристом." },
        { word: "houslista", singular: "houslistou", plural: "houslisty", sentence: "Hraji s houslistou.", sentenceRu: "Играю со скрипачом." },
        { word: "fotbalista", singular: "fotbalistou", plural: "fotbalisty", sentence: "Trénuji s fotbalistou.", sentenceRu: "Тренируюсь с футболистом." },
        { word: "pianista", singular: "pianistou", plural: "pianisty", sentence: "Vystupuji s pianistou.", sentenceRu: "Выступаю с пианистом." },
        { word: "cyklista", singular: "cyklistou", plural: "cyklisty", sentence: "Jedu s cyklistou.", sentenceRu: "Еду с велосипедистом." }
      ]
    },
    "soudce": {
      "nominativ": [
        { word: "správce", singular: "správce", plural: "správci/správcové", sentence: "Správce domu je přísný.", sentenceRu: "Управляющий дома строгий." },
        { word: "zástupce", singular: "zástupce", plural: "zástupci", sentence: "Zástupce ředitele je tady.", sentenceRu: "Заместитель директора здесь." },
        { word: "vůdce", singular: "vůdce", plural: "vůdci/vůdcové", sentence: "Vůdce skupiny rozhoduje.", sentenceRu: "Лидер группы решает." },
        { word: "dárce", singular: "dárce", plural: "dárci", sentence: "Dárce krve pomáhá lidem.", sentenceRu: "Донор крови помогает людям." },
        { word: "obránce", singular: "obránce", plural: "obránci", sentence: "Obránce hraje dobře.", sentenceRu: "Защитник играет хорошо." },
        { word: "rádce", singular: "rádce", plural: "rádci/rádcové", sentence: "Rádce mi poradil.", sentenceRu: "Советник мне посоветовал." },
        { word: "tvůrce", singular: "tvůrce", plural: "tvůrci", sentence: "Tvůrce filmu je známý.", sentenceRu: "Создатель фильма известный." }
      ],
      "genitiv": [
        { word: "správce", singular: "správce", plural: "správců", sentence: "Byt správce je v přízemí.", sentenceRu: "Квартира управляющего на первом этаже." },
        { word: "zástupce", singular: "zástupce", plural: "zástupců", sentence: "Kancelář zástupce je zavřená.", sentenceRu: "Кабинет заместителя закрыт." },
        { word: "vůdce", singular: "vůdce", plural: "vůdců", sentence: "Rozhodnutí vůdce je konečné.", sentenceRu: "Решение лидера окончательное." },
        { word: "dárce", singular: "dárce", plural: "dárců", sentence: "Jméno dárce je tajné.", sentenceRu: "Имя донора секретное." },
        { word: "obránce", singular: "obránce", plural: "obránců", sentence: "Chyba obránce stála gól.", sentenceRu: "Ошибка защитника стоила гол." },
        { word: "rádce", singular: "rádce", plural: "rádců", sentence: "Rada rádce byla dobrá.", sentenceRu: "Совет советника был хорошим." },
        { word: "tvůrce", singular: "tvůrce", plural: "tvůrců", sentence: "Dílo tvůrce je originální.", sentenceRu: "Произведение создателя оригинальное." }
      ],
      "dativ": [
        { word: "správce", singular: "správci", plural: "správcům", sentence: "Zavolám správci.", sentenceRu: "Позвоню управляющему." },
        { word: "zástupce", singular: "zástupci", plural: "zástupcům", sentence: "Napíšu zástupci.", sentenceRu: "Напишу заместителю." },
        { word: "vůdce", singular: "vůdci", plural: "vůdcům", sentence: "Důvěřuji vůdci.", sentenceRu: "Доверяю лидеру." },
        { word: "dárce", singular: "dárci", plural: "dárcům", sentence: "Děkuji dárci.", sentenceRu: "Благодарю донора." },
        { word: "obránce", singular: "obránci", plural: "obráncům", sentence: "Přihrál obránci.", sentenceRu: "Передал защитнику." },
        { word: "rádce", singular: "rádci", plural: "rádcům", sentence: "Naslouchám rádci.", sentenceRu: "Слушаю советника." },
        { word: "tvůrce", singular: "tvůrci", plural: "tvůrcům", sentence: "Gratuluju tvůrci.", sentenceRu: "Поздравляю создателя." }
      ],
      "akuzativ": [
        { word: "správce", singular: "správce", plural: "správce", sentence: "Hledám správce domu.", sentenceRu: "Ищу управляющего дома." },
        { word: "zástupce", singular: "zástupce", plural: "zástupce", sentence: "Potřebuji zástupce.", sentenceRu: "Мне нужен заместитель." },
        { word: "vůdce", singular: "vůdce", plural: "vůdce", sentence: "Volíme nového vůdce.", sentenceRu: "Выбираем нового лидера." },
        { word: "dárce", singular: "dárce", plural: "dárce", sentence: "Hledáme dárce krve.", sentenceRu: "Ищем донора крови." },
        { word: "obránce", singular: "obránce", plural: "obránce", sentence: "Trenér chválí obránce.", sentenceRu: "Тренер хвалит защитника." },
        { word: "rádce", singular: "rádce", plural: "rádce", sentence: "Potřebuji dobrého rádce.", sentenceRu: "Мне нужен хороший советник." },
        { word: "tvůrce", singular: "tvůrce", plural: "tvůrce", sentence: "Znám tvůrce tohoto filmu.", sentenceRu: "Знаю создателя этого фильма." }
      ],
      "vokativ": [
        { word: "správce", singular: "správče!", plural: "správci!", sentence: "Správče, otevřete dveře!", sentenceRu: "Управляющий, откройте дверь!" },
        { word: "zástupce", singular: "zástupče!", plural: "zástupci!", sentence: "Zástupče, podepište to!", sentenceRu: "Заместитель, подпишите это!" },
        { word: "vůdce", singular: "vůdče!", plural: "vůdci!", sentence: "Vůdče, veď nás!", sentenceRu: "Лидер, веди нас!" },
        { word: "dárce", singular: "dárče!", plural: "dárci!", sentence: "Dárče, děkujeme vám!", sentenceRu: "Донор, благодарим вас!" },
        { word: "obránce", singular: "obránče!", plural: "obránci!", sentence: "Obránče, braň bránu!", sentenceRu: "Защитник, защищай ворота!" },
        { word: "rádce", singular: "rádče!", plural: "rádci!", sentence: "Rádče, poraďte mi!", sentenceRu: "Советник, посоветуйте мне!" },
        { word: "tvůrce", singular: "tvůrče!", plural: "tvůrci!", sentence: "Tvůrče, ukažte nám dílo!", sentenceRu: "Создатель, покажите нам произведение!" }
      ],
      "lokál": [
        { word: "správce", singular: "správci", plural: "správcích", sentence: "Mluvíme o správci.", sentenceRu: "Говорим об управляющем." },
        { word: "zástupce", singular: "zástupci", plural: "zástupcích", sentence: "Jednáme o zástupci.", sentenceRu: "Обсуждаем заместителя." },
        { word: "vůdce", singular: "vůdci", plural: "vůdcích", sentence: "Čtu o vůdci.", sentenceRu: "Читаю о лидере." },
        { word: "dárce", singular: "dárci", plural: "dárcích", sentence: "Vím o dárci.", sentenceRu: "Знаю о доноре." },
        { word: "obránce", singular: "obránci", plural: "obráncích", sentence: "Píšou o obránci.", sentenceRu: "Пишут о защитнике." },
        { word: "rádce", singular: "rádci", plural: "rádcích", sentence: "Přemýšlím o rádci.", sentenceRu: "Думаю о советнике." },
        { word: "tvůrce", singular: "tvůrci", plural: "tvůrcích", sentence: "Mluvím o tvůrci.", sentenceRu: "Говорю о создателе." }
      ],
      "instrumentál": [
        { word: "správce", singular: "správcem", plural: "správci", sentence: "Jednám se správcem.", sentenceRu: "Веду переговоры с управляющим." },
        { word: "zástupce", singular: "zástupcem", plural: "zástupci", sentence: "Mluvím se zástupcem.", sentenceRu: "Разговариваю с заместителем." },
        { word: "vůdce", singular: "vůdcem", plural: "vůdci", sentence: "Jdu s vůdcem.", sentenceRu: "Иду с лидером." },
        { word: "dárce", singular: "dárcem", plural: "dárci", sentence: "Setkali jsme se s dárcem.", sentenceRu: "Мы встретились с донором." },
        { word: "obránce", singular: "obráncem", plural: "obránci", sentence: "Hraji s obráncem.", sentenceRu: "Играю с защитником." },
        { word: "rádce", singular: "rádcem", plural: "rádci", sentence: "Konzultuji s rádcem.", sentenceRu: "Консультируюсь с советником." },
        { word: "tvůrce", singular: "tvůrcem", plural: "tvůrci", sentence: "Spolupracuji s tvůrcem.", sentenceRu: "Сотрудничаю с создателем." }
      ]
    },
    "žena": {
      "nominativ": [
        { word: "žena", singular: "žena", plural: "ženy", sentence: "Žena čte noviny.", sentenceRu: "Женщина читает газету." },
        { word: "sestra", singular: "sestra", plural: "sestry", sentence: "Sestra pracuje v nemocnici.", sentenceRu: "Сестра работает в больнице." },
        { word: "škola", singular: "škola", plural: "školy", sentence: "Škola je blízko.", sentenceRu: "Школа близко." },
        { word: "kniha", singular: "kniha", plural: "knihy", sentence: "Kniha je zajímavá.", sentenceRu: "Книга интересная." },
        { word: "hora", singular: "hora", plural: "hory", sentence: "Hora je vysoká.", sentenceRu: "Гора высокая." },
        { word: "cesta", singular: "cesta", plural: "cesty", sentence: "Cesta je dlouhá.", sentenceRu: "Дорога длинная." },
        { word: "ruka", singular: "ruka", plural: "ruce", sentence: "Ruka je čistá.", sentenceRu: "Рука чистая." }
      ],
      "genitiv": [
        { word: "žena", singular: "ženy", plural: "žen", sentence: "Kabelka ženy je na stole.", sentenceRu: "Сумка женщины на столе." },
        { word: "sestra", singular: "sestry", plural: "sester", sentence: "Byt sestry je velký.", sentenceRu: "Квартира сестры большая." },
        { word: "škola", singular: "školy", plural: "škol", sentence: "Ředitel školy je nový.", sentenceRu: "Директор школы новый." },
        { word: "kniha", singular: "knihy", plural: "knih", sentence: "Autor knihy je známý.", sentenceRu: "Автор книги известный." },
        { word: "hora", singular: "hory", plural: "hor", sentence: "Vrchol hory je v mracích.", sentenceRu: "Вершина горы в облаках." },
        { word: "cesta", singular: "cesty", plural: "cest", sentence: "Konec cesty je blízko.", sentenceRu: "Конец дороги близко." },
        { word: "ruka", singular: "ruky", plural: "rukou", sentence: "Prsty ruky jsou dlouhé.", sentenceRu: "Пальцы руки длинные." }
      ],
      "dativ": [
        { word: "žena", singular: "ženě", plural: "ženám", sentence: "Dám to ženě.", sentenceRu: "Дам это женщине." },
        { word: "sestra", singular: "sestře", plural: "sestrám", sentence: "Volám sestře.", sentenceRu: "Звоню сестре." },
        { word: "škola", singular: "škole", plural: "školám", sentence: "Jdu ke škole.", sentenceRu: "Иду к школе." },
        { word: "kniha", singular: "knize", plural: "knihám", sentence: "Věnuji se knize.", sentenceRu: "Посвящаю себя книге." },
        { word: "hora", singular: "hoře", plural: "horám", sentence: "Blížíme se k hoře.", sentenceRu: "Приближаемся к горе." },
        { word: "cesta", singular: "cestě", plural: "cestám", sentence: "Jdu po cestě.", sentenceRu: "Иду по дороге." },
        { word: "ruka", singular: "ruce", plural: "rukám", sentence: "Podej to k ruce.", sentenceRu: "Подай это к руке." }
      ],
      "akuzativ": [
        { word: "žena", singular: "ženu", plural: "ženy", sentence: "Vidím ženu na ulici.", sentenceRu: "Вижу женщину на улице." },
        { word: "sestra", singular: "sestru", plural: "sestry", sentence: "Navštívím sestru.", sentenceRu: "Навещу сестру." },
        { word: "škola", singular: "školu", plural: "školy", sentence: "Hledám školu.", sentenceRu: "Ищу школу." },
        { word: "kniha", singular: "knihu", plural: "knihy", sentence: "Čtu knihu.", sentenceRu: "Читаю книгу." },
        { word: "hora", singular: "horu", plural: "hory", sentence: "Vidím horu z okna.", sentenceRu: "Вижу гору из окна." },
        { word: "cesta", singular: "cestu", plural: "cesty", sentence: "Znám tuto cestu.", sentenceRu: "Знаю эту дорогу." },
        { word: "ruka", singular: "ruku", plural: "ruce", sentence: "Podej mi ruku.", sentenceRu: "Подай мне руку." }
      ],
      "vokativ": [
        { word: "žena", singular: "ženo!", plural: "ženy!", sentence: "Ženo, pojď sem!", sentenceRu: "Женщина, иди сюда!" },
        { word: "sestra", singular: "sestro!", plural: "sestry!", sentence: "Sestro, pomoz mi!", sentenceRu: "Сестра, помоги мне!" },
        { word: "škola", singular: "školo!", plural: "školy!", sentence: "Školo, jsi krásná!", sentenceRu: "Школа, ты красивая!" },
        { word: "kniha", singular: "kniho!", plural: "knihy!", sentence: "Kniho, jsi zajímavá!", sentenceRu: "Книга, ты интересная!" },
        { word: "hora", singular: "horo!", plural: "hory!", sentence: "Horo, jsi vysoká!", sentenceRu: "Гора, ты высокая!" },
        { word: "cesta", singular: "cesto!", plural: "cesty!", sentence: "Cesto, kam vedeš?", sentenceRu: "Дорога, куда ведёшь?" },
        { word: "ruka", singular: "ruko!", plural: "ruce!", sentence: "Ruko, drž pevně!", sentenceRu: "Рука, держи крепко!" }
      ],
      "lokál": [
        { word: "žena", singular: "ženě", plural: "ženách", sentence: "Mluvím o ženě.", sentenceRu: "Говорю о женщине." },
        { word: "sestra", singular: "sestře", plural: "sestrách", sentence: "Přemýšlím o sestře.", sentenceRu: "Думаю о сестре." },
        { word: "škola", singular: "škole", plural: "školách", sentence: "Jsem ve škole.", sentenceRu: "Я в школе." },
        { word: "kniha", singular: "knize", plural: "knihách", sentence: "Čtu o tom v knize.", sentenceRu: "Читаю об этом в книге." },
        { word: "hora", singular: "hoře", plural: "horách", sentence: "Jsme na hoře.", sentenceRu: "Мы на горе." },
        { word: "cesta", singular: "cestě", plural: "cestách", sentence: "Stojím na cestě.", sentenceRu: "Стою на дороге." },
        { word: "ruka", singular: "ruce", plural: "rukou", sentence: "Mám to v ruce.", sentenceRu: "У меня это в руке." }
      ],
      "instrumentál": [
        { word: "žena", singular: "ženou", plural: "ženami", sentence: "Mluvím se ženou.", sentenceRu: "Разговариваю с женщиной." },
        { word: "sestra", singular: "sestrou", plural: "sestrami", sentence: "Jdu se sestrou.", sentenceRu: "Иду с сестрой." },
        { word: "škola", singular: "školou", plural: "školami", sentence: "Za školou je park.", sentenceRu: "За школой парк." },
        { word: "kniha", singular: "knihou", plural: "knihami", sentence: "Přišel s knihou.", sentenceRu: "Пришёл с книгой." },
        { word: "hora", singular: "horou", plural: "horami", sentence: "Cesta vede za horou.", sentenceRu: "Дорога ведёт за гору." },
        { word: "cesta", singular: "cestou", plural: "cestami", sentence: "Jdu touto cestou.", sentenceRu: "Иду этой дорогой." },
        { word: "ruka", singular: "rukou", plural: "rukama", sentence: "Mávám rukou.", sentenceRu: "Машу рукой." }
      ]
    },
    "růže": {
      "nominativ": [
        { word: "ulice", singular: "ulice", plural: "ulice", sentence: "Ulice je široká.", sentenceRu: "Улица широкая." },
        { word: "restaurace", singular: "restaurace", plural: "restaurace", sentence: "Restaurace je otevřená.", sentenceRu: "Ресторан открыт." },
        { word: "stanice", singular: "stanice", plural: "stanice", sentence: "Stanice je blízko.", sentenceRu: "Станция близко." },
        { word: "kancelář", singular: "kancelář", plural: "kanceláře", sentence: "Kancelář je v centru.", sentenceRu: "Офис в центре." },
        { word: "přítelkyně", singular: "přítelkyně", plural: "přítelkyně", sentence: "Přítelkyně přijde zítra.", sentenceRu: "Подруга придёт завтра." },
        { word: "tabule", singular: "tabule", plural: "tabule", sentence: "Tabule je čistá.", sentenceRu: "Доска чистая." },
        { word: "země", singular: "země", plural: "země", sentence: "Země je mokrá.", sentenceRu: "Земля мокрая." }
      ],
      "genitiv": [
        { word: "ulice", singular: "ulice", plural: "ulic", sentence: "Konec ulice je tam.", sentenceRu: "Конец улицы там." },
        { word: "restaurace", singular: "restaurace", plural: "restaurací", sentence: "Menu restaurace je dobré.", sentenceRu: "Меню ресторана хорошее." },
        { word: "stanice", singular: "stanice", plural: "stanic", sentence: "Název stanice je dlouhý.", sentenceRu: "Название станции длинное." },
        { word: "kancelář", singular: "kanceláře", plural: "kanceláří", sentence: "Dveře kanceláře jsou zavřené.", sentenceRu: "Двери офиса закрыты." },
        { word: "přítelkyně", singular: "přítelkyně", plural: "přítelkyň", sentence: "Dům přítelkyně je daleko.", sentenceRu: "Дом подруги далеко." },
        { word: "tabule", singular: "tabule", plural: "tabulí", sentence: "Barva tabule je zelená.", sentenceRu: "Цвет доски зелёный." },
        { word: "země", singular: "země", plural: "zemí", sentence: "Povrch země je tvrdý.", sentenceRu: "Поверхность земли твёрдая." }
      ],
      "dativ": [
        { word: "ulice", singular: "ulici", plural: "ulicím", sentence: "Jdu k ulici.", sentenceRu: "Иду к улице." },
        { word: "restaurace", singular: "restauraci", plural: "restauracím", sentence: "Blížím se k restauraci.", sentenceRu: "Приближаюсь к ресторану." },
        { word: "stanice", singular: "stanici", plural: "stanicím", sentence: "Jdu ke stanici.", sentenceRu: "Иду к станции." },
        { word: "kancelář", singular: "kanceláři", plural: "kancelářím", sentence: "Jdu ke kanceláři.", sentenceRu: "Иду к офису." },
        { word: "přítelkyně", singular: "přítelkyni", plural: "přítelkyním", sentence: "Volám přítelkyni.", sentenceRu: "Звоню подруге." },
        { word: "tabule", singular: "tabuli", plural: "tabulím", sentence: "Jdu k tabuli.", sentenceRu: "Иду к доске." },
        { word: "země", singular: "zemi", plural: "zemím", sentence: "Blížíme se k zemi.", sentenceRu: "Приближаемся к земле." }
      ],
      "akuzativ": [
        { word: "ulice", singular: "ulici", plural: "ulice", sentence: "Vidím ulici z okna.", sentenceRu: "Вижу улицу из окна." },
        { word: "restaurace", singular: "restauraci", plural: "restaurace", sentence: "Hledám restauraci.", sentenceRu: "Ищу ресторан." },
        { word: "stanice", singular: "stanici", plural: "stanice", sentence: "Hledám stanici metra.", sentenceRu: "Ищу станцию метро." },
        { word: "kancelář", singular: "kancelář", plural: "kanceláře", sentence: "Uklízím kancelář.", sentenceRu: "Убираю офис." },
        { word: "přítelkyně", singular: "přítelkyni", plural: "přítelkyně", sentence: "Navštívím přítelkyni.", sentenceRu: "Навещу подругу." },
        { word: "tabule", singular: "tabuli", plural: "tabule", sentence: "Vidím tabuli.", sentenceRu: "Вижу доску." },
        { word: "země", singular: "zemi", plural: "země", sentence: "Miluji tuto zemi.", sentenceRu: "Люблю эту страну." }
      ],
      "vokativ": [
        { word: "ulice", singular: "ulice!", plural: "ulice!", sentence: "Ulice, jsi krásná!", sentenceRu: "Улица, ты красивая!" },
        { word: "restaurace", singular: "restaurace!", plural: "restaurace!", sentence: "Restaurace, otevři se!", sentenceRu: "Ресторан, откройся!" },
        { word: "stanice", singular: "stanice!", plural: "stanice!", sentence: "Stanice, kde jsi?", sentenceRu: "Станция, где ты?" },
        { word: "kancelář", singular: "kanceláři!", plural: "kanceláře!", sentence: "Kanceláři, jsi malá!", sentenceRu: "Офис, ты маленький!" },
        { word: "přítelkyně", singular: "přítelkyně!", plural: "přítelkyně!", sentence: "Přítelkyně, pojď sem!", sentenceRu: "Подруга, иди сюда!" },
        { word: "tabule", singular: "tabule!", plural: "tabule!", sentence: "Tabule, buď čistá!", sentenceRu: "Доска, будь чистой!" },
        { word: "země", singular: "země!", plural: "země!", sentence: "Země, jsi krásná!", sentenceRu: "Земля, ты красивая!" }
      ],
      "lokál": [
        { word: "ulice", singular: "ulici", plural: "ulicích", sentence: "Stojím na ulici.", sentenceRu: "Стою на улице." },
        { word: "restaurace", singular: "restauraci", plural: "restauracích", sentence: "Jsem v restauraci.", sentenceRu: "Я в ресторане." },
        { word: "stanice", singular: "stanici", plural: "stanicích", sentence: "Čekám na stanici.", sentenceRu: "Жду на станции." },
        { word: "kancelář", singular: "kanceláři", plural: "kancelářích", sentence: "Pracuji v kanceláři.", sentenceRu: "Работаю в офисе." },
        { word: "přítelkyně", singular: "přítelkyni", plural: "přítelkyních", sentence: "Mluvím o přítelkyni.", sentenceRu: "Говорю о подруге." },
        { word: "tabule", singular: "tabuli", plural: "tabulích", sentence: "Píšu na tabuli.", sentenceRu: "Пишу на доске." },
        { word: "země", singular: "zemi", plural: "zemích", sentence: "Žiji v cizí zemi.", sentenceRu: "Живу в чужой стране." }
      ],
      "instrumentál": [
        { word: "ulice", singular: "ulicí", plural: "ulicemi", sentence: "Jdu ulicí.", sentenceRu: "Иду по улице." },
        { word: "restaurace", singular: "restaurací", plural: "restauracemi", sentence: "Za restaurací je park.", sentenceRu: "За рестораном парк." },
        { word: "stanice", singular: "stanicí", plural: "stanicemi", sentence: "Jdu za stanicí.", sentenceRu: "Иду за станцию." },
        { word: "kancelář", singular: "kanceláří", plural: "kancelářemi", sentence: "Za kanceláří je sklad.", sentenceRu: "За офисом склад." },
        { word: "přítelkyně", singular: "přítelkyní", plural: "přítelkyněmi", sentence: "Jdu s přítelkyní.", sentenceRu: "Иду с подругой." },
        { word: "tabule", singular: "tabulí", plural: "tabulemi", sentence: "Za tabulí stojí učitel.", sentenceRu: "За доской стоит учитель." },
        { word: "země", singular: "zemí", plural: "zeměmi", sentence: "Mezi zeměmi je hranice.", sentenceRu: "Между странами граница." }
      ]
    },
    "píseň": {
      "nominativ": [
        { word: "píseň", singular: "píseň", plural: "písně", sentence: "Píseň je krásná.", sentenceRu: "Песня красивая." },
        { word: "báseň", singular: "báseň", plural: "básně", sentence: "Báseň je krátká.", sentenceRu: "Стихотворение короткое." },
        { word: "daň", singular: "daň", plural: "daně", sentence: "Daň je vysoká.", sentenceRu: "Налог высокий." },
        { word: "tramvaj", singular: "tramvaj", plural: "tramvaje", sentence: "Tramvaj jede pomalu.", sentenceRu: "Трамвай едет медленно." },
        { word: "skříň", singular: "skříň", plural: "skříně", sentence: "Skříň je v ložnici.", sentenceRu: "Шкаф в спальне." },
        { word: "postel", singular: "postel", plural: "postele", sentence: "Postel je pohodlná.", sentenceRu: "Кровать удобная." },
        { word: "sůl", singular: "sůl", plural: "soli", sentence: "Sůl je na stole.", sentenceRu: "Соль на столе." }
      ],
      "genitiv": [
        { word: "píseň", singular: "písně", plural: "písní", sentence: "Text písně je hezký.", sentenceRu: "Текст песни красивый." },
        { word: "báseň", singular: "básně", plural: "básní", sentence: "Autor básně je slavný.", sentenceRu: "Автор стихотворения знаменитый." },
        { word: "daň", singular: "daně", plural: "daní", sentence: "Výše daně se změnila.", sentenceRu: "Размер налога изменился." },
        { word: "tramvaj", singular: "tramvaje", plural: "tramvají", sentence: "Zastávka tramvaje je tam.", sentenceRu: "Остановка трамвая там." },
        { word: "skříň", singular: "skříně", plural: "skříní", sentence: "Dveře skříně jsou otevřené.", sentenceRu: "Двери шкафа открыты." },
        { word: "postel", singular: "postele", plural: "postelí", sentence: "Okraj postele je tvrdý.", sentenceRu: "Край кровати твёрдый." },
        { word: "sůl", singular: "soli", plural: "solí", sentence: "Trochu soli stačí.", sentenceRu: "Немного соли достаточно." }
      ],
      "dativ": [
        { word: "píseň", singular: "písni", plural: "písním", sentence: "Naslouchám písni.", sentenceRu: "Слушаю песню." },
        { word: "báseň", singular: "básni", plural: "básním", sentence: "Věnuji se básni.", sentenceRu: "Посвящаю себя стихотворению." },
        { word: "daň", singular: "dani", plural: "daním", sentence: "Podléhá dani.", sentenceRu: "Подлежит налогу." },
        { word: "tramvaj", singular: "tramvaji", plural: "tramvajím", sentence: "Běžím k tramvaji.", sentenceRu: "Бегу к трамваю." },
        { word: "skříň", singular: "skříni", plural: "skříním", sentence: "Jdu ke skříni.", sentenceRu: "Иду к шкафу." },
        { word: "postel", singular: "posteli", plural: "postelím", sentence: "Jdu k posteli.", sentenceRu: "Иду к кровати." },
        { word: "sůl", singular: "soli", plural: "solím", sentence: "Přidej k soli pepř.", sentenceRu: "Добавь к соли перец." }
      ],
      "akuzativ": [
        { word: "píseň", singular: "píseň", plural: "písně", sentence: "Zpívám píseň.", sentenceRu: "Пою песню." },
        { word: "báseň", singular: "báseň", plural: "básně", sentence: "Čtu báseň.", sentenceRu: "Читаю стихотворение." },
        { word: "daň", singular: "daň", plural: "daně", sentence: "Platím daň.", sentenceRu: "Плачу налог." },
        { word: "tramvaj", singular: "tramvaj", plural: "tramvaje", sentence: "Čekám na tramvaj.", sentenceRu: "Жду трамвай." },
        { word: "skříň", singular: "skříň", plural: "skříně", sentence: "Koupili jsme skříň.", sentenceRu: "Купили шкаф." },
        { word: "postel", singular: "postel", plural: "postele", sentence: "Stelu postel.", sentenceRu: "Застилаю кровать." },
        { word: "sůl", singular: "sůl", plural: "soli", sentence: "Kup sůl.", sentenceRu: "Купи соль." }
      ],
      "vokativ": [
        { word: "píseň", singular: "písni!", plural: "písně!", sentence: "Písni, zní krásně!", sentenceRu: "Песня, звучишь красиво!" },
        { word: "báseň", singular: "básni!", plural: "básně!", sentence: "Básni, jsi krásná!", sentenceRu: "Стихотворение, ты красивое!" },
        { word: "daň", singular: "dani!", plural: "daně!", sentence: "Dani, jsi vysoká!", sentenceRu: "Налог, ты высокий!" },
        { word: "tramvaj", singular: "tramvaji!", plural: "tramvaje!", sentence: "Tramvaji, počkej!", sentenceRu: "Трамвай, подожди!" },
        { word: "skříň", singular: "skříni!", plural: "skříně!", sentence: "Skříni, nepadej!", sentenceRu: "Шкаф, не падай!" },
        { word: "postel", singular: "posteli!", plural: "postele!", sentence: "Posteli, jsi pohodlná!", sentenceRu: "Кровать, ты удобная!" },
        { word: "sůl", singular: "soli!", plural: "soli!", sentence: "Soli, kde jsi?", sentenceRu: "Соль, где ты?" }
      ],
      "lokál": [
        { word: "píseň", singular: "písni", plural: "písních", sentence: "Mluvím o písni.", sentenceRu: "Говорю о песне." },
        { word: "báseň", singular: "básni", plural: "básních", sentence: "Přemýšlím o básni.", sentenceRu: "Думаю о стихотворении." },
        { word: "daň", singular: "dani", plural: "daních", sentence: "Mluvíme o dani.", sentenceRu: "Говорим о налоге." },
        { word: "tramvaj", singular: "tramvaji", plural: "tramvajích", sentence: "Sedím v tramvaji.", sentenceRu: "Сижу в трамвае." },
        { word: "skříň", singular: "skříni", plural: "skříních", sentence: "Oblečení je ve skříni.", sentenceRu: "Одежда в шкафу." },
        { word: "postel", singular: "posteli", plural: "postelích", sentence: "Ležím v posteli.", sentenceRu: "Лежу в кровати." },
        { word: "sůl", singular: "soli", plural: "solích", sentence: "V soli je jód.", sentenceRu: "В соли есть йод." }
      ],
      "instrumentál": [
        { word: "píseň", singular: "písní", plural: "písněmi", sentence: "Začínáme písní.", sentenceRu: "Начинаем с песни." },
        { word: "báseň", singular: "básní", plural: "básněmi", sentence: "Končíme básní.", sentenceRu: "Заканчиваем стихотворением." },
        { word: "daň", singular: "daní", plural: "daněmi", sentence: "Problém s daní je vážný.", sentenceRu: "Проблема с налогом серьёзная." },
        { word: "tramvaj", singular: "tramvají", plural: "tramvajemi", sentence: "Jedu tramvají.", sentenceRu: "Еду на трамвае." },
        { word: "skříň", singular: "skříní", plural: "skříněmi", sentence: "Za skříní je zeď.", sentenceRu: "За шкафом стена." },
        { word: "postel", singular: "postelí", plural: "postelemi", sentence: "Pod postelí je krabice.", sentenceRu: "Под кроватью коробка." },
        { word: "sůl", singular: "solí", plural: "solemi", sentence: "Dochutím to solí.", sentenceRu: "Приправлю это солью." }
      ]
    },
    "kost": {
      "nominativ": [
        { word: "kost", singular: "kost", plural: "kosti", sentence: "Kost je tvrdá.", sentenceRu: "Кость твёрдая." },
        { word: "radost", singular: "radost", plural: "radosti", sentence: "Radost je velká.", sentenceRu: "Радость большая." },
        { word: "nemoc", singular: "nemoc", plural: "nemoci", sentence: "Nemoc je vážná.", sentenceRu: "Болезнь серьёзная." },
        { word: "věc", singular: "věc", plural: "věci", sentence: "Věc je důležitá.", sentenceRu: "Вещь важная." },
        { word: "noc", singular: "noc", plural: "noci", sentence: "Noc je tichá.", sentenceRu: "Ночь тихая." },
        { word: "pomoc", singular: "pomoc", plural: "pomoci", sentence: "Pomoc přišla včas.", sentenceRu: "Помощь пришла вовремя." },
        { word: "odpověď", singular: "odpověď", plural: "odpovědi", sentence: "Odpověď je správná.", sentenceRu: "Ответ правильный." }
      ],
      "genitiv": [
        { word: "kost", singular: "kosti", plural: "kostí", sentence: "Tvar kosti je zvláštní.", sentenceRu: "Форма кости необычная." },
        { word: "radost", singular: "radosti", plural: "radostí", sentence: "Plný radosti.", sentenceRu: "Полный радости." },
        { word: "nemoc", singular: "nemoci", plural: "nemocí", sentence: "Příznaky nemoci jsou jasné.", sentenceRu: "Симптомы болезни ясные." },
        { word: "věc", singular: "věci", plural: "věcí", sentence: "Cena věci je vysoká.", sentenceRu: "Цена вещи высокая." },
        { word: "noc", singular: "noci", plural: "nocí", sentence: "Uprostřed noci se probudil.", sentenceRu: "Посреди ночи проснулся." },
        { word: "pomoc", singular: "pomoci", plural: "pomocí", sentence: "Bez pomoci to nejde.", sentenceRu: "Без помощи не получится." },
        { word: "odpověď", singular: "odpovědi", plural: "odpovědí", sentence: "Čekám na odpovědi.", sentenceRu: "Жду ответов." }
      ],
      "dativ": [
        { word: "kost", singular: "kosti", plural: "kostem", sentence: "Pes běží ke kosti.", sentenceRu: "Собака бежит к кости." },
        { word: "radost", singular: "radosti", plural: "radostem", sentence: "K radosti všech přišel.", sentenceRu: "К радости всех пришёл." },
        { word: "nemoc", singular: "nemoci", plural: "nemocem", sentence: "Podlehl nemoci.", sentenceRu: "Поддался болезни." },
        { word: "věc", singular: "věci", plural: "věcem", sentence: "Věnuji se důležité věci.", sentenceRu: "Занимаюсь важной вещью." },
        { word: "noc", singular: "noci", plural: "nocem", sentence: "Blíží se k noci.", sentenceRu: "Приближается к ночи." },
        { word: "pomoc", singular: "pomoci", plural: "pomocem", sentence: "Díky pomoci přátel.", sentenceRu: "Благодаря помощи друзей." },
        { word: "odpověď", singular: "odpovědi", plural: "odpovědím", sentence: "Blížím se k odpovědi.", sentenceRu: "Приближаюсь к ответу." }
      ],
      "akuzativ": [
        { word: "kost", singular: "kost", plural: "kosti", sentence: "Pes našel kost.", sentenceRu: "Собака нашла кость." },
        { word: "radost", singular: "radost", plural: "radosti", sentence: "Cítím radost.", sentenceRu: "Чувствую радость." },
        { word: "nemoc", singular: "nemoc", plural: "nemoci", sentence: "Překonal nemoc.", sentenceRu: "Преодолел болезнь." },
        { word: "věc", singular: "věc", plural: "věci", sentence: "Ztratil jsem věc.", sentenceRu: "Потерял вещь." },
        { word: "noc", singular: "noc", plural: "noci", sentence: "Přečkali jsme noc.", sentenceRu: "Пережили ночь." },
        { word: "pomoc", singular: "pomoc", plural: "pomoci", sentence: "Potřebuji pomoc.", sentenceRu: "Мне нужна помощь." },
        { word: "odpověď", singular: "odpověď", plural: "odpovědi", sentence: "Znám odpověď.", sentenceRu: "Знаю ответ." }
      ],
      "vokativ": [
        { word: "kost", singular: "kosti!", plural: "kosti!", sentence: "Kosti, jsi tvrdá!", sentenceRu: "Кость, ты твёрдая!" },
        { word: "radost", singular: "radosti!", plural: "radosti!", sentence: "Radosti, kde jsi?", sentenceRu: "Радость, где ты?" },
        { word: "nemoc", singular: "nemoci!", plural: "nemoci!", sentence: "Nemoci, odejdi!", sentenceRu: "Болезнь, уходи!" },
        { word: "věc", singular: "věci!", plural: "věci!", sentence: "Věci, kde jsi?", sentenceRu: "Вещь, где ты?" },
        { word: "noc", singular: "noci!", plural: "noci!", sentence: "Noci, jsi krásná!", sentenceRu: "Ночь, ты красивая!" },
        { word: "pomoc", singular: "pomoci!", plural: "pomoci!", sentence: "Pomoci, přijď!", sentenceRu: "Помощь, приди!" },
        { word: "odpověď", singular: "odpovědi!", plural: "odpovědi!", sentence: "Odpovědi, ukaž se!", sentenceRu: "Ответ, покажись!" }
      ],
      "lokál": [
        { word: "kost", singular: "kosti", plural: "kostech", sentence: "Mluvíme o kosti.", sentenceRu: "Говорим о кости." },
        { word: "radost", singular: "radosti", plural: "radostech", sentence: "Mluvím o radosti.", sentenceRu: "Говорю о радости." },
        { word: "nemoc", singular: "nemoci", plural: "nemocech", sentence: "Čtu o nemoci.", sentenceRu: "Читаю о болезни." },
        { word: "věc", singular: "věci", plural: "věcech", sentence: "Přemýšlím o věci.", sentenceRu: "Думаю о вещи." },
        { word: "noc", singular: "noci", plural: "nocích", sentence: "V noci je ticho.", sentenceRu: "Ночью тихо." },
        { word: "pomoc", singular: "pomoci", plural: "pomocech", sentence: "Mluvíme o pomoci.", sentenceRu: "Говорим о помощи." },
        { word: "odpověď", singular: "odpovědi", plural: "odpovědích", sentence: "Přemýšlím o odpovědi.", sentenceRu: "Думаю об ответе." }
      ],
      "instrumentál": [
        { word: "kost", singular: "kostí", plural: "kostmi", sentence: "Pes si hraje s kostí.", sentenceRu: "Собака играет с костью." },
        { word: "radost", singular: "radostí", plural: "radostmi", sentence: "S radostí přijímám.", sentenceRu: "С радостью принимаю." },
        { word: "nemoc", singular: "nemocí", plural: "nemocemi", sentence: "Trpí nemocí.", sentenceRu: "Страдает болезнью." },
        { word: "věc", singular: "věcí", plural: "věcmi", sentence: "Zabývám se touto věcí.", sentenceRu: "Занимаюсь этой вещью." },
        { word: "noc", singular: "nocí", plural: "nocemi", sentence: "Přišel nocí.", sentenceRu: "Пришёл ночью." },
        { word: "pomoc", singular: "pomocí", plural: "pomocemi", sentence: "S pomocí přátel to zvládnu.", sentenceRu: "С помощью друзей справлюсь." },
        { word: "odpověď", singular: "odpovědí", plural: "odpověďmi", sentence: "Jsem spokojen s odpovědí.", sentenceRu: "Доволен ответом." }
      ]
    },
    "město": {
      "nominativ": [
        { word: "město", singular: "město", plural: "města", sentence: "Město je krásné.", sentenceRu: "Город красивый." },
        { word: "auto", singular: "auto", plural: "auta", sentence: "Auto stojí na ulici.", sentenceRu: "Машина стоит на улице." },
        { word: "okno", singular: "okno", plural: "okna", sentence: "Okno je otevřené.", sentenceRu: "Окно открыто." },
        { word: "jídlo", singular: "jídlo", plural: "jídla", sentence: "Jídlo je hotové.", sentenceRu: "Еда готова." },
        { word: "pivo", singular: "pivo", plural: "piva", sentence: "Pivo je studené.", sentenceRu: "Пиво холодное." },
        { word: "slovo", singular: "slovo", plural: "slova", sentence: "Slovo je důležité.", sentenceRu: "Слово важное." },
        { word: "místo", singular: "místo", plural: "místa", sentence: "Místo je volné.", sentenceRu: "Место свободное." }
      ],
      "genitiv": [
        { word: "město", singular: "města", plural: "měst", sentence: "Centrum města je hezké.", sentenceRu: "Центр города красивый." },
        { word: "auto", singular: "auta", plural: "aut", sentence: "Barva auta je modrá.", sentenceRu: "Цвет машины синий." },
        { word: "okno", singular: "okna", plural: "oken", sentence: "Sklo okna je čisté.", sentenceRu: "Стекло окна чистое." },
        { word: "jídlo", singular: "jídla", plural: "jídel", sentence: "Vůně jídla je příjemná.", sentenceRu: "Запах еды приятный." },
        { word: "pivo", singular: "piva", plural: "piv", sentence: "Sklenice piva stojí na stole.", sentenceRu: "Бокал пива стоит на столе." },
        { word: "slovo", singular: "slova", plural: "slov", sentence: "Význam slova je jasný.", sentenceRu: "Значение слова ясное." },
        { word: "místo", singular: "místa", plural: "míst", sentence: "Název místa je zajímavý.", sentenceRu: "Название места интересное." }
      ],
      "dativ": [
        { word: "město", singular: "městu", plural: "městům", sentence: "Blížíme se k městu.", sentenceRu: "Приближаемся к городу." },
        { word: "auto", singular: "autu", plural: "autům", sentence: "Jdu k autu.", sentenceRu: "Иду к машине." },
        { word: "okno", singular: "oknu", plural: "oknům", sentence: "Jdu k oknu.", sentenceRu: "Иду к окну." },
        { word: "jídlo", singular: "jídlu", plural: "jídlům", sentence: "Přidám koření k jídlu.", sentenceRu: "Добавлю специи к еде." },
        { word: "pivo", singular: "pivu", plural: "pivům", sentence: "Dám přednost pivu.", sentenceRu: "Предпочту пиво." },
        { word: "slovo", singular: "slovu", plural: "slovům", sentence: "Věnuji pozornost slovu.", sentenceRu: "Обращаю внимание на слово." },
        { word: "místo", singular: "místu", plural: "místům", sentence: "Vracím se k místu.", sentenceRu: "Возвращаюсь к месту." }
      ],
      "akuzativ": [
        { word: "město", singular: "město", plural: "města", sentence: "Vidím město z kopce.", sentenceRu: "Вижу город с холма." },
        { word: "auto", singular: "auto", plural: "auta", sentence: "Kupuji auto.", sentenceRu: "Покупаю машину." },
        { word: "okno", singular: "okno", plural: "okna", sentence: "Otevři okno.", sentenceRu: "Открой окно." },
        { word: "jídlo", singular: "jídlo", plural: "jídla", sentence: "Objednám jídlo.", sentenceRu: "Закажу еду." },
        { word: "pivo", singular: "pivo", plural: "piva", sentence: "Dám si pivo.", sentenceRu: "Возьму пиво." },
        { word: "slovo", singular: "slovo", plural: "slova", sentence: "Hledám správné slovo.", sentenceRu: "Ищу правильное слово." },
        { word: "místo", singular: "místo", plural: "místa", sentence: "Hledám místo k sezení.", sentenceRu: "Ищу место для сидения." }
      ],
      "vokativ": [
        { word: "město", singular: "město!", plural: "města!", sentence: "Město, jsi krásné!", sentenceRu: "Город, ты красивый!" },
        { word: "auto", singular: "auto!", plural: "auta!", sentence: "Auto, jeď rychleji!", sentenceRu: "Машина, езжай быстрее!" },
        { word: "okno", singular: "okno!", plural: "okna!", sentence: "Okno, otevři se!", sentenceRu: "Окно, откройся!" },
        { word: "jídlo", singular: "jídlo!", plural: "jídla!", sentence: "Jídlo, jsi výborné!", sentenceRu: "Еда, ты отличная!" },
        { word: "pivo", singular: "pivo!", plural: "piva!", sentence: "Pivo, jsi studené!", sentenceRu: "Пиво, ты холодное!" },
        { word: "slovo", singular: "slovo!", plural: "slova!", sentence: "Slovo, máš sílu!", sentenceRu: "Слово, у тебя сила!" },
        { word: "místo", singular: "místo!", plural: "místa!", sentence: "Místo, jsi krásné!", sentenceRu: "Место, ты красивое!" }
      ],
      "lokál": [
        { word: "město", singular: "městě/městu", plural: "městech", sentence: "Bydlím v městě.", sentenceRu: "Живу в городе." },
        { word: "auto", singular: "autě/autu", plural: "autech", sentence: "Sedím v autě.", sentenceRu: "Сижу в машине." },
        { word: "okno", singular: "okně/oknu", plural: "oknech", sentence: "Květiny jsou na okně.", sentenceRu: "Цветы на окне." },
        { word: "jídlo", singular: "jídle/jídlu", plural: "jídlech", sentence: "V jídle je sůl.", sentenceRu: "В еде есть соль." },
        { word: "pivo", singular: "pivě/pivu", plural: "pivech", sentence: "V pivu je alkohol.", sentenceRu: "В пиве есть алкоголь." },
        { word: "slovo", singular: "slově/slovu", plural: "slovech", sentence: "V tom slově je chyba.", sentenceRu: "В этом слове ошибка." },
        { word: "místo", singular: "místě/místu", plural: "místech", sentence: "Na tomto místě stál dům.", sentenceRu: "На этом месте стоял дом." }
      ],
      "instrumentál": [
        { word: "město", singular: "městem", plural: "městy", sentence: "Jedu za městem.", sentenceRu: "Еду за городом." },
        { word: "auto", singular: "autem", plural: "auty", sentence: "Jedu autem do práce.", sentenceRu: "Еду на машине на работу." },
        { word: "okno", singular: "oknem", plural: "okny", sentence: "Vítr fouká oknem.", sentenceRu: "Ветер дует через окно." },
        { word: "jídlo", singular: "jídlem", plural: "jídly", sentence: "Stůl je plný jídlem.", sentenceRu: "Стол полон еды." },
        { word: "pivo", singular: "pivem", plural: "pivy", sentence: "Zapíjím to pivem.", sentenceRu: "Запиваю это пивом." },
        { word: "slovo", singular: "slovem", plural: "slovy", sentence: "Vyjádřil to jedním slovem.", sentenceRu: "Выразил это одним словом." },
        { word: "místo", singular: "místem", plural: "místy", sentence: "Jsem spokojen s místem.", sentenceRu: "Доволен местом." }
      ]
    },
    "moře": {
      "nominativ": [
        { word: "moře", singular: "moře", plural: "moře", sentence: "Moře je modré.", sentenceRu: "Море синее." },
        { word: "srdce", singular: "srdce", plural: "srdce", sentence: "Srdce bije rychle.", sentenceRu: "Сердце бьётся быстро." },
        { word: "letiště", singular: "letiště", plural: "letiště", sentence: "Letiště je daleko.", sentenceRu: "Аэропорт далеко." },
        { word: "parkoviště", singular: "parkoviště", plural: "parkoviště", sentence: "Parkoviště je plné.", sentenceRu: "Парковка полная." },
        { word: "hřiště", singular: "hřiště", plural: "hřiště", sentence: "Hřiště je velké.", sentenceRu: "Площадка большая." },
        { word: "pole", singular: "pole", plural: "pole", sentence: "Pole je zelené.", sentenceRu: "Поле зелёное." },
        { word: "vejce", singular: "vejce", plural: "vejce", sentence: "Vejce je čerstvé.", sentenceRu: "Яйцо свежее." }
      ],
      "genitiv": [
        { word: "moře", singular: "moře", plural: "moří", sentence: "Barva moře je krásná.", sentenceRu: "Цвет моря красивый." },
        { word: "srdce", singular: "srdce", plural: "srdcí", sentence: "Tep srdce je rychlý.", sentenceRu: "Пульс сердца быстрый." },
        { word: "letiště", singular: "letiště", plural: "letišť", sentence: "Terminál letiště je nový.", sentenceRu: "Терминал аэропорта новый." },
        { word: "parkoviště", singular: "parkoviště", plural: "parkovišť", sentence: "Kapacita parkoviště je malá.", sentenceRu: "Вместимость парковки маленькая." },
        { word: "hřiště", singular: "hřiště", plural: "hřišť", sentence: "Povrch hřiště je mokrý.", sentenceRu: "Поверхность площадки мокрая." },
        { word: "pole", singular: "pole", plural: "polí", sentence: "Okraj pole je daleko.", sentenceRu: "Край поля далеко." },
        { word: "vejce", singular: "vejce", plural: "vajec", sentence: "Skořápka vejce je tvrdá.", sentenceRu: "Скорлупа яйца твёрдая." }
      ],
      "dativ": [
        { word: "moře", singular: "moři", plural: "mořím", sentence: "Blížíme se k moři.", sentenceRu: "Приближаемся к морю." },
        { word: "srdce", singular: "srdci", plural: "srdcím", sentence: "Naslouchej srdci.", sentenceRu: "Слушай сердце." },
        { word: "letiště", singular: "letišti", plural: "letištím", sentence: "Jedu k letišti.", sentenceRu: "Еду в аэропорт." },
        { word: "parkoviště", singular: "parkovišti", plural: "parkovištím", sentence: "Jdu k parkovišti.", sentenceRu: "Иду к парковке." },
        { word: "hřiště", singular: "hřišti", plural: "hřištím", sentence: "Běžím k hřišti.", sentenceRu: "Бегу к площадке." },
        { word: "pole", singular: "poli", plural: "polím", sentence: "Jdu k poli.", sentenceRu: "Иду к полю." },
        { word: "vejce", singular: "vejci", plural: "vejcím", sentence: "Přidej sůl k vejci.", sentenceRu: "Добавь соль к яйцу." }
      ],
      "akuzativ": [
        { word: "moře", singular: "moře", plural: "moře", sentence: "Vidím moře.", sentenceRu: "Вижу море." },
        { word: "srdce", singular: "srdce", plural: "srdce", sentence: "Cítím své srdce.", sentenceRu: "Чувствую своё сердце." },
        { word: "letiště", singular: "letiště", plural: "letiště", sentence: "Hledám letiště.", sentenceRu: "Ищу аэропорт." },
        { word: "parkoviště", singular: "parkoviště", plural: "parkoviště", sentence: "Vidím parkoviště.", sentenceRu: "Вижу парковку." },
        { word: "hřiště", singular: "hřiště", plural: "hřiště", sentence: "Vidím hřiště z okna.", sentenceRu: "Вижу площадку из окна." },
        { word: "pole", singular: "pole", plural: "pole", sentence: "Vidím pole za městem.", sentenceRu: "Вижу поле за городом." },
        { word: "vejce", singular: "vejce", plural: "vejce", sentence: "Koupím vejce.", sentenceRu: "Куплю яйца." }
      ],
      "vokativ": [
        { word: "moře", singular: "moře!", plural: "moře!", sentence: "Moře, jsi krásné!", sentenceRu: "Море, ты красивое!" },
        { word: "srdce", singular: "srdce!", plural: "srdce!", sentence: "Srdce, buď silné!", sentenceRu: "Сердце, будь сильным!" },
        { word: "letiště", singular: "letiště!", plural: "letiště!", sentence: "Letiště, jsi velké!", sentenceRu: "Аэропорт, ты большой!" },
        { word: "parkoviště", singular: "parkoviště!", plural: "parkoviště!", sentence: "Parkoviště, jsi plné!", sentenceRu: "Парковка, ты полная!" },
        { word: "hřiště", singular: "hřiště!", plural: "hřiště!", sentence: "Hřiště, jsi mokré!", sentenceRu: "Площадка, ты мокрая!" },
        { word: "pole", singular: "pole!", plural: "pole!", sentence: "Pole, jsi zelené!", sentenceRu: "Поле, ты зелёное!" },
        { word: "vejce", singular: "vejce!", plural: "vejce!", sentence: "Vejce, nerozbiJ se!", sentenceRu: "Яйцо, не разбейся!" }
      ],
      "lokál": [
        { word: "moře", singular: "moři", plural: "mořích", sentence: "Plavím se na moři.", sentenceRu: "Плаваю на море." },
        { word: "srdce", singular: "srdci", plural: "srdcích", sentence: "Cítím to v srdci.", sentenceRu: "Чувствую это в сердце." },
        { word: "letiště", singular: "letišti", plural: "letištích", sentence: "Čekám na letišti.", sentenceRu: "Жду в аэропорту." },
        { word: "parkoviště", singular: "parkovišti", plural: "parkovištích", sentence: "Auto je na parkovišti.", sentenceRu: "Машина на парковке." },
        { word: "hřiště", singular: "hřišti", plural: "hřištích", sentence: "Děti jsou na hřišti.", sentenceRu: "Дети на площадке." },
        { word: "pole", singular: "poli", plural: "polích", sentence: "Pracuji na poli.", sentenceRu: "Работаю в поле." },
        { word: "vejce", singular: "vejci", plural: "vejcích", sentence: "V vejci je žloutek.", sentenceRu: "В яйце желток." }
      ],
      "instrumentál": [
        { word: "moře", singular: "mořem", plural: "moři", sentence: "Dům je za mořem.", sentenceRu: "Дом за морем." },
        { word: "srdce", singular: "srdcem", plural: "srdci", sentence: "Cítím to celým srdcem.", sentenceRu: "Чувствую это всем сердцем." },
        { word: "letiště", singular: "letištěm", plural: "letišti", sentence: "Bydlím za letištěm.", sentenceRu: "Живу за аэропортом." },
        { word: "parkoviště", singular: "parkovištěm", plural: "parkovišti", sentence: "Za parkovištěm je park.", sentenceRu: "За парковкой парк." },
        { word: "hřiště", singular: "hřištěm", plural: "hřišti", sentence: "Za hřištěm je les.", sentenceRu: "За площадкой лес." },
        { word: "pole", singular: "polem", plural: "poli", sentence: "Cesta vede polem.", sentenceRu: "Дорога ведёт через поле." },
        { word: "vejce", singular: "vejcem", plural: "vejci", sentence: "Snídám s vejcem.", sentenceRu: "Завтракаю с яйцом." }
      ]
    },
    "kuře": {
      "nominativ": [
        { word: "kuře", singular: "kuře", plural: "kuřata", sentence: "Kuře běhá po dvoře.", sentenceRu: "Цыплёнок бегает по двору." },
        { word: "kotě", singular: "kotě", plural: "koťata", sentence: "Kotě si hraje s míčem.", sentenceRu: "Котёнок играет с мячом." },
        { word: "štěně", singular: "štěně", plural: "štěňata", sentence: "Štěně štěká na kočku.", sentenceRu: "Щенок лает на кошку." },
        { word: "děvče", singular: "děvče", plural: "děvčata", sentence: "Děvče zpívá píseň.", sentenceRu: "Девочка поёт песню." },
        { word: "zvíře", singular: "zvíře", plural: "zvířata", sentence: "Zvíře spí v lese.", sentenceRu: "Животное спит в лесу." },
        { word: "dítě", singular: "dítě", plural: "děti", sentence: "Dítě si hraje venku.", sentenceRu: "Ребёнок играет на улице." },
        { word: "rajče", singular: "rajče", plural: "rajčata", sentence: "Rajče je červené.", sentenceRu: "Помидор красный." }
      ],
      "genitiv": [
        { word: "kuře", singular: "kuřete", plural: "kuřat", sentence: "Maso kuřete je bílé.", sentenceRu: "Мясо цыплёнка белое." },
        { word: "kotě", singular: "kotěte", plural: "koťat", sentence: "Oči kotěte jsou modré.", sentenceRu: "Глаза котёнка голубые." },
        { word: "štěně", singular: "štěněte", plural: "štěňat", sentence: "Tlapky štěněte jsou malé.", sentenceRu: "Лапки щенка маленькие." },
        { word: "děvče", singular: "děvčete", plural: "děvčat", sentence: "Hlas děvčete je tichý.", sentenceRu: "Голос девочки тихий." },
        { word: "zvíře", singular: "zvířete", plural: "zvířat", sentence: "Stopy zvířete jsou v lese.", sentenceRu: "Следы животного в лесу." },
        { word: "dítě", singular: "dítěte", plural: "dětí", sentence: "Hračky dítěte jsou na zemi.", sentenceRu: "Игрушки ребёнка на полу." },
        { word: "rajče", singular: "rajčete", plural: "rajčat", sentence: "Barva rajčete je červená.", sentenceRu: "Цвет помидора красный." }
      ],
      "dativ": [
        { word: "kuře", singular: "kuřeti", plural: "kuřatům", sentence: "Dám zrní kuřeti.", sentenceRu: "Дам зерно цыплёнку." },
        { word: "kotě", singular: "kotěti", plural: "koťatům", sentence: "Dám mléko kotěti.", sentenceRu: "Дам молоко котёнку." },
        { word: "štěně", singular: "štěněti", plural: "štěňatům", sentence: "Dám kost štěněti.", sentenceRu: "Дам кость щенку." },
        { word: "děvče", singular: "děvčeti", plural: "děvčatům", sentence: "Dám bonbon děvčeti.", sentenceRu: "Дам конфету девочке." },
        { word: "zvíře", singular: "zvířeti", plural: "zvířatům", sentence: "Dám jídlo zvířeti.", sentenceRu: "Дам еду животному." },
        { word: "dítě", singular: "dítěti", plural: "dětem", sentence: "Čtu dítěti pohádku.", sentenceRu: "Читаю ребёнку сказку." },
        { word: "rajče", singular: "rajčeti", plural: "rajčatům", sentence: "Přidám vodu rajčeti.", sentenceRu: "Добавлю воду помидору." }
      ],
      "akuzativ": [
        { word: "kuře", singular: "kuře", plural: "kuřata", sentence: "Vidím kuře na dvoře.", sentenceRu: "Вижу цыплёнка во дворе." },
        { word: "kotě", singular: "kotě", plural: "koťata", sentence: "Našel jsem kotě.", sentenceRu: "Нашёл котёнка." },
        { word: "štěně", singular: "štěně", plural: "štěňata", sentence: "Koupili jsme štěně.", sentenceRu: "Купили щенка." },
        { word: "děvče", singular: "děvče", plural: "děvčata", sentence: "Vidím děvče v parku.", sentenceRu: "Вижу девочку в парке." },
        { word: "zvíře", singular: "zvíře", plural: "zvířata", sentence: "Vidím zvíře v lese.", sentenceRu: "Вижу животное в лесу." },
        { word: "dítě", singular: "dítě", plural: "děti", sentence: "Vezmu dítě do školy.", sentenceRu: "Отведу ребёнка в школу." },
        { word: "rajče", singular: "rajče", plural: "rajčata", sentence: "Koupím rajče.", sentenceRu: "Куплю помидор." }
      ],
      "vokativ": [
        { word: "kuře", singular: "kuře!", plural: "kuřata!", sentence: "Kuře, pojď sem!", sentenceRu: "Цыплёнок, иди сюда!" },
        { word: "kotě", singular: "kotě!", plural: "koťata!", sentence: "Kotě, neběhej!", sentenceRu: "Котёнок, не бегай!" },
        { word: "štěně", singular: "štěně!", plural: "štěňata!", sentence: "Štěně, sedni!", sentenceRu: "Щенок, сядь!" },
        { word: "děvče", singular: "děvče!", plural: "děvčata!", sentence: "Děvče, pojď sem!", sentenceRu: "Девочка, иди сюда!" },
        { word: "zvíře", singular: "zvíře!", plural: "zvířata!", sentence: "Zvíře, neboj se!", sentenceRu: "Животное, не бойся!" },
        { word: "dítě", singular: "dítě!", plural: "děti!", sentence: "Dítě, pojď domů!", sentenceRu: "Ребёнок, иди домой!" },
        { word: "rajče", singular: "rajče!", plural: "rajčata!", sentence: "Rajče, dozraj!", sentenceRu: "Помидор, созрей!" }
      ],
      "lokál": [
        { word: "kuře", singular: "kuřeti", plural: "kuřatech", sentence: "Mluvíme o kuřeti.", sentenceRu: "Говорим о цыплёнке." },
        { word: "kotě", singular: "kotěti", plural: "koťatech", sentence: "Přemýšlím o kotěti.", sentenceRu: "Думаю о котёнке." },
        { word: "štěně", singular: "štěněti", plural: "štěňatech", sentence: "Mluvím o štěněti.", sentenceRu: "Говорю о щенке." },
        { word: "děvče", singular: "děvčeti", plural: "děvčatech", sentence: "Vyprávím o děvčeti.", sentenceRu: "Рассказываю о девочке." },
        { word: "zvíře", singular: "zvířeti", plural: "zvířatech", sentence: "Čtu o zvířeti.", sentenceRu: "Читаю о животном." },
        { word: "dítě", singular: "dítěti", plural: "dětech", sentence: "Mluvíme o dítěti.", sentenceRu: "Говорим о ребёнке." },
        { word: "rajče", singular: "rajčeti", plural: "rajčatech", sentence: "Čtu o rajčeti.", sentenceRu: "Читаю о помидоре." }
      ],
      "instrumentál": [
        { word: "kuře", singular: "kuřetem", plural: "kuřaty", sentence: "Hraji si s kuřetem.", sentenceRu: "Играю с цыплёнком." },
        { word: "kotě", singular: "kotětem", plural: "koťaty", sentence: "Hraji si s kotětem.", sentenceRu: "Играю с котёнком." },
        { word: "štěně", singular: "štěnětem", plural: "štěňaty", sentence: "Jdu na procházku se štěnětem.", sentenceRu: "Иду на прогулку со щенком." },
        { word: "děvče", singular: "děvčetem", plural: "děvčaty", sentence: "Tancuji s děvčetem.", sentenceRu: "Танцую с девочкой." },
        { word: "zvíře", singular: "zvířetem", plural: "zvířaty", sentence: "Pracuji se zvířetem.", sentenceRu: "Работаю с животным." },
        { word: "dítě", singular: "dítětem", plural: "dětmi", sentence: "Jdu s dítětem do parku.", sentenceRu: "Иду с ребёнком в парк." },
        { word: "rajče", singular: "rajčetem", plural: "rajčaty", sentence: "Salát s rajčetem je dobrý.", sentenceRu: "Салат с помидором вкусный." }
      ]
    },
    "stavení": {
      "nominativ": [
        { word: "nádraží", singular: "nádraží", plural: "nádraží", sentence: "Nádraží je velké.", sentenceRu: "Вокзал большой." },
        { word: "náměstí", singular: "náměstí", plural: "náměstí", sentence: "Náměstí je krásné.", sentenceRu: "Площадь красивая." },
        { word: "poschodí", singular: "poschodí", plural: "poschodí", sentence: "Poschodí je vysoké.", sentenceRu: "Этаж высокий." },
        { word: "umění", singular: "umění", plural: "umění", sentence: "Umění je důležité.", sentenceRu: "Искусство важно." },
        { word: "cvičení", singular: "cvičení", plural: "cvičení", sentence: "Cvičení je těžké.", sentenceRu: "Упражнение трудное." },
        { word: "vzdělání", singular: "vzdělání", plural: "vzdělání", sentence: "Vzdělání je důležité.", sentenceRu: "Образование важно." },
        { word: "povolání", singular: "povolání", plural: "povolání", sentence: "Povolání je zajímavé.", sentenceRu: "Профессия интересная." }
      ],
      "genitiv": [
        { word: "nádraží", singular: "nádraží", plural: "nádraží", sentence: "Budova nádraží je stará.", sentenceRu: "Здание вокзала старое." },
        { word: "náměstí", singular: "náměstí", plural: "náměstí", sentence: "Uprostřed náměstí je fontána.", sentenceRu: "Посреди площади фонтан." },
        { word: "poschodí", singular: "poschodí", plural: "poschodí", sentence: "Výška poschodí je tři metry.", sentenceRu: "Высота этажа три метра." },
        { word: "umění", singular: "umění", plural: "umění", sentence: "Galerie umění je otevřená.", sentenceRu: "Галерея искусства открыта." },
        { word: "cvičení", singular: "cvičení", plural: "cvičení", sentence: "Výsledek cvičení je dobrý.", sentenceRu: "Результат упражнения хороший." },
        { word: "vzdělání", singular: "vzdělání", plural: "vzdělání", sentence: "Úroveň vzdělání je vysoká.", sentenceRu: "Уровень образования высокий." },
        { word: "povolání", singular: "povolání", plural: "povolání", sentence: "Výběr povolání je důležitý.", sentenceRu: "Выбор профессии важен." }
      ],
      "dativ": [
        { word: "nádraží", singular: "nádraží", plural: "nádražím", sentence: "Jdu k nádraží.", sentenceRu: "Иду к вокзалу." },
        { word: "náměstí", singular: "náměstí", plural: "náměstím", sentence: "Blížíme se k náměstí.", sentenceRu: "Приближаемся к площади." },
        { word: "poschodí", singular: "poschodí", plural: "poschodím", sentence: "Jdu k druhému poschodí.", sentenceRu: "Иду ко второму этажу." },
        { word: "umění", singular: "umění", plural: "uměním", sentence: "Věnuji se umění.", sentenceRu: "Посвящаю себя искусству." },
        { word: "cvičení", singular: "cvičení", plural: "cvičením", sentence: "Věnuji čas cvičení.", sentenceRu: "Посвящаю время упражнению." },
        { word: "vzdělání", singular: "vzdělání", plural: "vzděláním", sentence: "Věnuji se vzdělání.", sentenceRu: "Посвящаю себя образованию." },
        { word: "povolání", singular: "povolání", plural: "povoláním", sentence: "Věnuji se povolání.", sentenceRu: "Посвящаю себя профессии." }
      ],
      "akuzativ": [
        { word: "nádraží", singular: "nádraží", plural: "nádraží", sentence: "Vidím nádraží.", sentenceRu: "Вижу вокзал." },
        { word: "náměstí", singular: "náměstí", plural: "náměstí", sentence: "Vidím náměstí z okna.", sentenceRu: "Вижу площадь из окна." },
        { word: "poschodí", singular: "poschodí", plural: "poschodí", sentence: "Hledám třetí poschodí.", sentenceRu: "Ищу третий этаж." },
        { word: "umění", singular: "umění", plural: "umění", sentence: "Studuji umění.", sentenceRu: "Изучаю искусство." },
        { word: "cvičení", singular: "cvičení", plural: "cvičení", sentence: "Dělám cvičení.", sentenceRu: "Делаю упражнение." },
        { word: "vzdělání", singular: "vzdělání", plural: "vzdělání", sentence: "Získal jsem vzdělání.", sentenceRu: "Получил образование." },
        { word: "povolání", singular: "povolání", plural: "povolání", sentence: "Vybral jsem si povolání.", sentenceRu: "Выбрал профессию." }
      ],
      "vokativ": [
        { word: "nádraží", singular: "nádraží!", plural: "nádraží!", sentence: "Nádraží, jsi velké!", sentenceRu: "Вокзал, ты большой!" },
        { word: "náměstí", singular: "náměstí!", plural: "náměstí!", sentence: "Náměstí, jsi krásné!", sentenceRu: "Площадь, ты красивая!" },
        { word: "poschodí", singular: "poschodí!", plural: "poschodí!", sentence: "Poschodí, jsi vysoké!", sentenceRu: "Этаж, ты высокий!" },
        { word: "umění", singular: "umění!", plural: "umění!", sentence: "Umění, jsi věčné!", sentenceRu: "Искусство, ты вечно!" },
        { word: "cvičení", singular: "cvičení!", plural: "cvičení!", sentence: "Cvičení, jsi těžké!", sentenceRu: "Упражнение, ты трудное!" },
        { word: "vzdělání", singular: "vzdělání!", plural: "vzdělání!", sentence: "Vzdělání, jsi důležité!", sentenceRu: "Образование, ты важно!" },
        { word: "povolání", singular: "povolání!", plural: "povolání!", sentence: "Povolání, jsi zajímavé!", sentenceRu: "Профессия, ты интересная!" }
      ],
      "lokál": [
        { word: "nádraží", singular: "nádraží", plural: "nádražích", sentence: "Čekám na nádraží.", sentenceRu: "Жду на вокзале." },
        { word: "náměstí", singular: "náměstí", plural: "náměstích", sentence: "Stojím na náměstí.", sentenceRu: "Стою на площади." },
        { word: "poschodí", singular: "poschodí", plural: "poschodích", sentence: "Bydlím na třetím poschodí.", sentenceRu: "Живу на третьем этаже." },
        { word: "umění", singular: "umění", plural: "uměních", sentence: "Rozumím umění.", sentenceRu: "Разбираюсь в искусстве." },
        { word: "cvičení", singular: "cvičení", plural: "cvičeních", sentence: "Chyba je v cvičení.", sentenceRu: "Ошибка в упражнении." },
        { word: "vzdělání", singular: "vzdělání", plural: "vzděláních", sentence: "Mluvíme o vzdělání.", sentenceRu: "Говорим об образовании." },
        { word: "povolání", singular: "povolání", plural: "povoláních", sentence: "Přemýšlím o povolání.", sentenceRu: "Думаю о профессии." }
      ],
      "instrumentál": [
        { word: "nádraží", singular: "nádražím", plural: "nádražími", sentence: "Za nádražím je park.", sentenceRu: "За вокзалом парк." },
        { word: "náměstí", singular: "náměstím", plural: "náměstími", sentence: "Za náměstím je kostel.", sentenceRu: "За площадью костёл." },
        { word: "poschodí", singular: "poschodím", plural: "poschodími", sentence: "Mezi poschodími je schodiště.", sentenceRu: "Между этажами лестница." },
        { word: "umění", singular: "uměním", plural: "uměními", sentence: "Zabývám se uměním.", sentenceRu: "Занимаюсь искусством." },
        { word: "cvičení", singular: "cvičením", plural: "cvičeními", sentence: "Začínáme cvičením.", sentenceRu: "Начинаем с упражнения." },
        { word: "vzdělání", singular: "vzděláním", plural: "vzděláními", sentence: "Pyšním se vzděláním.", sentenceRu: "Горжусь образованием." },
        { word: "povolání", singular: "povoláním", plural: "povoláními", sentence: "Jsem spokojen s povoláním.", sentenceRu: "Доволен профессией." }
      ]
    },
    "tvrdý": {
      "nominativ": [
        { word: "nový", masculine_sg: "nový", feminine_sg: "nová", neuter_sg: "nové", plural: "noví/nové/nová", sentence: "Nový dům je velký.", sentenceRu: "Новый дом большой." },
        { word: "starý", masculine_sg: "starý", feminine_sg: "stará", neuter_sg: "staré", plural: "staří/staré/stará", sentence: "Starý most je krásný.", sentenceRu: "Старый мост красивый." },
        { word: "dobrý", masculine_sg: "dobrý", feminine_sg: "dobrá", neuter_sg: "dobré", plural: "dobří/dobré/dobrá", sentence: "Dobrý učitel vysvětluje jasně.", sentenceRu: "Хороший учитель объясняет ясно." },
        { word: "velký", masculine_sg: "velký", feminine_sg: "velká", neuter_sg: "velké", plural: "velcí/velké/velká", sentence: "Velký park je v centru.", sentenceRu: "Большой парк в центре." },
        { word: "malý", masculine_sg: "malý", feminine_sg: "malá", neuter_sg: "malé", plural: "malí/malé/malá", sentence: "Malý pokoj je útulný.", sentenceRu: "Маленькая комната уютная." },
        { word: "hezký", masculine_sg: "hezký", feminine_sg: "hezká", neuter_sg: "hezké", plural: "hezcí/hezké/hezká", sentence: "Hezký den je venku.", sentenceRu: "На улице красивый день." },
        { word: "mladý", masculine_sg: "mladý", feminine_sg: "mladá", neuter_sg: "mladé", plural: "mladí/mladé/mladá", sentence: "Mladý muž běží.", sentenceRu: "Молодой мужчина бежит." }
      ],
      "genitiv": [
        { word: "nový", masculine_sg: "nového", feminine_sg: "nové", neuter_sg: "nového", plural: "nových", sentence: "Barva nového auta je modrá.", sentenceRu: "Цвет новой машины синий." },
        { word: "starý", masculine_sg: "starého", feminine_sg: "staré", neuter_sg: "starého", plural: "starých", sentence: "Střecha starého domu je červená.", sentenceRu: "Крыша старого дома красная." },
        { word: "dobrý", masculine_sg: "dobrého", feminine_sg: "dobré", neuter_sg: "dobrého", plural: "dobrých", sentence: "Rada dobrého přítele je cenná.", sentenceRu: "Совет хорошего друга ценен." },
        { word: "velký", masculine_sg: "velkého", feminine_sg: "velké", neuter_sg: "velkého", plural: "velkých", sentence: "Okna velkého domu jsou čistá.", sentenceRu: "Окна большого дома чистые." },
        { word: "malý", masculine_sg: "malého", feminine_sg: "malé", neuter_sg: "malého", plural: "malých", sentence: "Hračky malého dítěte.", sentenceRu: "Игрушки маленького ребёнка." },
        { word: "hezký", masculine_sg: "hezkého", feminine_sg: "hezké", neuter_sg: "hezkého", plural: "hezkých", sentence: "Fotka hezkého města.", sentenceRu: "Фотография красивого города." },
        { word: "mladý", masculine_sg: "mladého", feminine_sg: "mladé", neuter_sg: "mladého", plural: "mladých", sentence: "Práce mladého lékaře.", sentenceRu: "Работа молодого врача." }
      ],
      "dativ": [
        { word: "nový", masculine_sg: "novému", feminine_sg: "nové", neuter_sg: "novému", plural: "novým", sentence: "Dám to novému kolegovi.", sentenceRu: "Дам это новому коллеге." },
        { word: "starý", masculine_sg: "starému", feminine_sg: "staré", neuter_sg: "starému", plural: "starým", sentence: "Pomáhám starému sousedovi.", sentenceRu: "Помогаю старому соседу." },
        { word: "dobrý", masculine_sg: "dobrému", feminine_sg: "dobré", neuter_sg: "dobrému", plural: "dobrým", sentence: "Věřím dobrému příteli.", sentenceRu: "Верю хорошему другу." },
        { word: "velký", masculine_sg: "velkému", feminine_sg: "velké", neuter_sg: "velkému", plural: "velkým", sentence: "Jdu k velkému obchodu.", sentenceRu: "Иду к большому магазину." },
        { word: "malý", masculine_sg: "malému", feminine_sg: "malé", neuter_sg: "malému", plural: "malým", sentence: "Čtu malému dítěti.", sentenceRu: "Читаю маленькому ребёнку." },
        { word: "hezký", masculine_sg: "hezkému", feminine_sg: "hezké", neuter_sg: "hezkému", plural: "hezkým", sentence: "Jdu k hezkému parku.", sentenceRu: "Иду к красивому парку." },
        { word: "mladý", masculine_sg: "mladému", feminine_sg: "mladé", neuter_sg: "mladému", plural: "mladým", sentence: "Radím mladému studentovi.", sentenceRu: "Советую молодому студенту." }
      ],
      "akuzativ": [
        { word: "nový", masculine_sg: "nový/nového", feminine_sg: "novou", neuter_sg: "nové", plural: "nové/nové/nová", sentence: "Kupuji nový stůl.", sentenceRu: "Покупаю новый стол." },
        { word: "starý", masculine_sg: "starý/starého", feminine_sg: "starou", neuter_sg: "staré", plural: "staré/staré/stará", sentence: "Vidím starý hrad.", sentenceRu: "Вижу старый замок." },
        { word: "dobrý", masculine_sg: "dobrý/dobrého", feminine_sg: "dobrou", neuter_sg: "dobré", plural: "dobré/dobré/dobrá", sentence: "Hledám dobrý hotel.", sentenceRu: "Ищу хороший отель." },
        { word: "velký", masculine_sg: "velký/velkého", feminine_sg: "velkou", neuter_sg: "velké", plural: "velké/velké/velká", sentence: "Koupil jsem velký dům.", sentenceRu: "Купил большой дом." },
        { word: "malý", masculine_sg: "malý/malého", feminine_sg: "malou", neuter_sg: "malé", plural: "malé/malé/malá", sentence: "Vidím malý obchod.", sentenceRu: "Вижу маленький магазин." },
        { word: "hezký", masculine_sg: "hezký/hezkého", feminine_sg: "hezkou", neuter_sg: "hezké", plural: "hezké/hezké/hezká", sentence: "Mám hezký den.", sentenceRu: "У меня красивый день." },
        { word: "mladý", masculine_sg: "mladý/mladého", feminine_sg: "mladou", neuter_sg: "mladé", plural: "mladé/mladé/mladá", sentence: "Znám mladého lékaře.", sentenceRu: "Знаю молодого врача." }
      ],
      "vokativ": [
        { word: "nový", masculine_sg: "nový!", feminine_sg: "nová!", neuter_sg: "nové!", plural: "noví/nové/nová!", sentence: "Nový studente, vítej!", sentenceRu: "Новый студент, добро пожаловать!" },
        { word: "starý", masculine_sg: "starý!", feminine_sg: "stará!", neuter_sg: "staré!", plural: "staří/staré/stará!", sentence: "Starý příteli, ahoj!", sentenceRu: "Старый друг, привет!" },
        { word: "dobrý", masculine_sg: "dobrý!", feminine_sg: "dobrá!", neuter_sg: "dobré!", plural: "dobří/dobré/dobrá!", sentence: "Dobrý člověče, pomoz!", sentenceRu: "Добрый человек, помоги!" },
        { word: "velký", masculine_sg: "velký!", feminine_sg: "velká!", neuter_sg: "velké!", plural: "velcí/velké/velká!", sentence: "Velký pane, počkejte!", sentenceRu: "Большой господин, подождите!" },
        { word: "malý", masculine_sg: "malý!", feminine_sg: "malá!", neuter_sg: "malé!", plural: "malí/malé/malá!", sentence: "Malý chlapče, pojď!", sentenceRu: "Маленький мальчик, иди!" },
        { word: "hezký", masculine_sg: "hezký!", feminine_sg: "hezká!", neuter_sg: "hezké!", plural: "hezcí/hezké/hezká!", sentence: "Hezká dívko, počkej!", sentenceRu: "Красивая девушка, подожди!" },
        { word: "mladý", masculine_sg: "mladý!", feminine_sg: "mladá!", neuter_sg: "mladé!", plural: "mladí/mladé/mladá!", sentence: "Mladý muži, pozor!", sentenceRu: "Молодой человек, осторожно!" }
      ],
      "lokál": [
        { word: "nový", masculine_sg: "novém", feminine_sg: "nové", neuter_sg: "novém", plural: "nových", sentence: "Bydlím v novém domě.", sentenceRu: "Живу в новом доме." },
        { word: "starý", masculine_sg: "starém", feminine_sg: "staré", neuter_sg: "starém", plural: "starých", sentence: "Pracuji ve starém městě.", sentenceRu: "Работаю в старом городе." },
        { word: "dobrý", masculine_sg: "dobrém", feminine_sg: "dobré", neuter_sg: "dobrém", plural: "dobrých", sentence: "Jsem v dobrém hotelu.", sentenceRu: "Я в хорошем отеле." },
        { word: "velký", masculine_sg: "velkém", feminine_sg: "velké", neuter_sg: "velkém", plural: "velkých", sentence: "Žiji ve velkém městě.", sentenceRu: "Живу в большом городе." },
        { word: "malý", masculine_sg: "malém", feminine_sg: "malé", neuter_sg: "malém", plural: "malých", sentence: "Bydlím v malém bytě.", sentenceRu: "Живу в маленькой квартире." },
        { word: "hezký", masculine_sg: "hezkém", feminine_sg: "hezké", neuter_sg: "hezkém", plural: "hezkých", sentence: "Sedím v hezkém parku.", sentenceRu: "Сижу в красивом парке." },
        { word: "mladý", masculine_sg: "mladém", feminine_sg: "mladé", neuter_sg: "mladém", plural: "mladých", sentence: "Mluvím o mladém kolegovi.", sentenceRu: "Говорю о молодом коллеге." }
      ],
      "instrumentál": [
        { word: "nový", masculine_sg: "novým", feminine_sg: "novou", neuter_sg: "novým", plural: "novými", sentence: "Jedu novým autem.", sentenceRu: "Еду на новой машине." },
        { word: "starý", masculine_sg: "starým", feminine_sg: "starou", neuter_sg: "starým", plural: "starými", sentence: "Jdu starým lesem.", sentenceRu: "Иду через старый лес." },
        { word: "dobrý", masculine_sg: "dobrým", feminine_sg: "dobrou", neuter_sg: "dobrým", plural: "dobrými", sentence: "Jsem spokojen s dobrým výsledkem.", sentenceRu: "Доволен хорошим результатом." },
        { word: "velký", masculine_sg: "velkým", feminine_sg: "velkou", neuter_sg: "velkým", plural: "velkými", sentence: "Jdu velkým parkem.", sentenceRu: "Иду через большой парк." },
        { word: "malý", masculine_sg: "malým", feminine_sg: "malou", neuter_sg: "malým", plural: "malými", sentence: "Hraji si s malým dítětem.", sentenceRu: "Играю с маленьким ребёнком." },
        { word: "hezký", masculine_sg: "hezkým", feminine_sg: "hezkou", neuter_sg: "hezkým", plural: "hezkými", sentence: "Procházím se hezkým městem.", sentenceRu: "Гуляю по красивому городу." },
        { word: "mladý", masculine_sg: "mladým", feminine_sg: "mladou", neuter_sg: "mladým", plural: "mladými", sentence: "Mluvím s mladým lékařem.", sentenceRu: "Разговариваю с молодым врачом." }
      ]
    },
    "jarní": {
      "nominativ": [
        { word: "jarní", masculine_sg: "jarní", feminine_sg: "jarní", neuter_sg: "jarní", plural: "jarní", sentence: "Jarní den je teplý.", sentenceRu: "Весенний день тёплый." },
        { word: "letní", masculine_sg: "letní", feminine_sg: "letní", neuter_sg: "letní", plural: "letní", sentence: "Letní prázdniny jsou dlouhé.", sentenceRu: "Летние каникулы длинные." },
        { word: "zimní", masculine_sg: "zimní", feminine_sg: "zimní", neuter_sg: "zimní", plural: "zimní", sentence: "Zimní kabát je teplý.", sentenceRu: "Зимнее пальто тёплое." },
        { word: "dnešní", masculine_sg: "dnešní", feminine_sg: "dnešní", neuter_sg: "dnešní", plural: "dnešní", sentence: "Dnešní počasí je hezké.", sentenceRu: "Сегодняшняя погода хорошая." },
        { word: "hlavní", masculine_sg: "hlavní", feminine_sg: "hlavní", neuter_sg: "hlavní", plural: "hlavní", sentence: "Hlavní město je Praha.", sentenceRu: "Столица — Прага." },
        { word: "poslední", masculine_sg: "poslední", feminine_sg: "poslední", neuter_sg: "poslední", plural: "poslední", sentence: "Poslední vlak odjíždí v deset.", sentenceRu: "Последний поезд отправляется в десять." },
        { word: "vedlejší", masculine_sg: "vedlejší", feminine_sg: "vedlejší", neuter_sg: "vedlejší", plural: "vedlejší", sentence: "Vedlejší ulice je tichá.", sentenceRu: "Соседняя улица тихая." }
      ],
      "genitiv": [
        { word: "jarní", masculine_sg: "jarního", feminine_sg: "jarní", neuter_sg: "jarního", plural: "jarních", sentence: "Vůně jarního květu.", sentenceRu: "Запах весеннего цветка." },
        { word: "letní", masculine_sg: "letního", feminine_sg: "letní", neuter_sg: "letního", plural: "letních", sentence: "Konec letního semestru.", sentenceRu: "Конец летнего семестра." },
        { word: "zimní", masculine_sg: "zimního", feminine_sg: "zimní", neuter_sg: "zimního", plural: "zimních", sentence: "Barva zimního nebe.", sentenceRu: "Цвет зимнего неба." },
        { word: "dnešní", masculine_sg: "dnešního", feminine_sg: "dnešní", neuter_sg: "dnešního", plural: "dnešních", sentence: "Program dnešního dne.", sentenceRu: "Программа сегодняшнего дня." },
        { word: "hlavní", masculine_sg: "hlavního", feminine_sg: "hlavní", neuter_sg: "hlavního", plural: "hlavních", sentence: "Název hlavního města.", sentenceRu: "Название столицы." },
        { word: "poslední", masculine_sg: "posledního", feminine_sg: "poslední", neuter_sg: "posledního", plural: "posledních", sentence: "Číslo posledního vlaku.", sentenceRu: "Номер последнего поезда." },
        { word: "vedlejší", masculine_sg: "vedlejšího", feminine_sg: "vedlejší", neuter_sg: "vedlejšího", plural: "vedlejších", sentence: "Název vedlejší ulice.", sentenceRu: "Название соседней улицы." }
      ],
      "dativ": [
        { word: "jarní", masculine_sg: "jarnímu", feminine_sg: "jarní", neuter_sg: "jarnímu", plural: "jarním", sentence: "Těším se jarnímu počasí.", sentenceRu: "Радуюсь весенней погоде." },
        { word: "letní", masculine_sg: "letnímu", feminine_sg: "letní", neuter_sg: "letnímu", plural: "letním", sentence: "Blížíme se k letnímu festivalu.", sentenceRu: "Приближаемся к летнему фестивалю." },
        { word: "zimní", masculine_sg: "zimnímu", feminine_sg: "zimní", neuter_sg: "zimnímu", plural: "zimním", sentence: "Navzdory zimnímu počasí jdeme ven.", sentenceRu: "Несмотря на зимнюю погоду, идём гулять." },
        { word: "dnešní", masculine_sg: "dnešnímu", feminine_sg: "dnešní", neuter_sg: "dnešnímu", plural: "dnešním", sentence: "Věnuji se dnešnímu úkolu.", sentenceRu: "Занимаюсь сегодняшним заданием." },
        { word: "hlavní", masculine_sg: "hlavnímu", feminine_sg: "hlavní", neuter_sg: "hlavnímu", plural: "hlavním", sentence: "Jdu k hlavnímu vchodu.", sentenceRu: "Иду к главному входу." },
        { word: "poslední", masculine_sg: "poslednímu", feminine_sg: "poslední", neuter_sg: "poslednímu", plural: "posledním", sentence: "Běžím k poslednímu vlaku.", sentenceRu: "Бегу к последнему поезду." },
        { word: "vedlejší", masculine_sg: "vedlejšímu", feminine_sg: "vedlejší", neuter_sg: "vedlejšímu", plural: "vedlejším", sentence: "Jdu k vedlejšímu domu.", sentenceRu: "Иду к соседнему дому." }
      ],
      "akuzativ": [
        { word: "jarní", masculine_sg: "jarní/jarního", feminine_sg: "jarní", neuter_sg: "jarní", plural: "jarní", sentence: "Mám rád jarní počasí.", sentenceRu: "Люблю весеннюю погоду." },
        { word: "letní", masculine_sg: "letní/letního", feminine_sg: "letní", neuter_sg: "letní", plural: "letní", sentence: "Kupuji letní šaty.", sentenceRu: "Покупаю летнее платье." },
        { word: "zimní", masculine_sg: "zimní/zimního", feminine_sg: "zimní", neuter_sg: "zimní", plural: "zimní", sentence: "Nosím zimní boty.", sentenceRu: "Ношу зимние ботинки." },
        { word: "dnešní", masculine_sg: "dnešní/dnešního", feminine_sg: "dnešní", neuter_sg: "dnešní", plural: "dnešní", sentence: "Čtu dnešní noviny.", sentenceRu: "Читаю сегодняшнюю газету." },
        { word: "hlavní", masculine_sg: "hlavní/hlavního", feminine_sg: "hlavní", neuter_sg: "hlavní", plural: "hlavní", sentence: "Hledám hlavní ulici.", sentenceRu: "Ищу главную улицу." },
        { word: "poslední", masculine_sg: "poslední/posledního", feminine_sg: "poslední", neuter_sg: "poslední", plural: "poslední", sentence: "Čekám na poslední autobus.", sentenceRu: "Жду последний автобус." },
        { word: "vedlejší", masculine_sg: "vedlejší/vedlejšího", feminine_sg: "vedlejší", neuter_sg: "vedlejší", plural: "vedlejší", sentence: "Vidím vedlejší vchod.", sentenceRu: "Вижу боковой вход." }
      ],
      "vokativ": [
        { word: "jarní", masculine_sg: "jarní!", feminine_sg: "jarní!", neuter_sg: "jarní!", plural: "jarní!", sentence: "Jarní dne, jsi krásný!", sentenceRu: "Весенний день, ты красивый!" },
        { word: "letní", masculine_sg: "letní!", feminine_sg: "letní!", neuter_sg: "letní!", plural: "letní!", sentence: "Letní slunce, svítíš!", sentenceRu: "Летнее солнце, ты светишь!" },
        { word: "zimní", masculine_sg: "zimní!", feminine_sg: "zimní!", neuter_sg: "zimní!", plural: "zimní!", sentence: "Zimní noci, jsi dlouhá!", sentenceRu: "Зимняя ночь, ты длинная!" },
        { word: "dnešní", masculine_sg: "dnešní!", feminine_sg: "dnešní!", neuter_sg: "dnešní!", plural: "dnešní!", sentence: "Dnešní dne, jsi hezký!", sentenceRu: "Сегодняшний день, ты хороший!" },
        { word: "hlavní", masculine_sg: "hlavní!", feminine_sg: "hlavní!", neuter_sg: "hlavní!", plural: "hlavní!", sentence: "Hlavní město, jsi krásné!", sentenceRu: "Столица, ты красивая!" },
        { word: "poslední", masculine_sg: "poslední!", feminine_sg: "poslední!", neuter_sg: "poslední!", plural: "poslední!", sentence: "Poslední vlaku, počkej!", sentenceRu: "Последний поезд, подожди!" },
        { word: "vedlejší", masculine_sg: "vedlejší!", feminine_sg: "vedlejší!", neuter_sg: "vedlejší!", plural: "vedlejší!", sentence: "Vedlejší ulice, jsi tichá!", sentenceRu: "Соседняя улица, ты тихая!" }
      ],
      "lokál": [
        { word: "jarní", masculine_sg: "jarním", feminine_sg: "jarní", neuter_sg: "jarním", plural: "jarních", sentence: "Mluvím o jarním počasí.", sentenceRu: "Говорю о весенней погоде." },
        { word: "letní", masculine_sg: "letním", feminine_sg: "letní", neuter_sg: "letním", plural: "letních", sentence: "Přemýšlím o letní dovolené.", sentenceRu: "Думаю о летнем отпуске." },
        { word: "zimní", masculine_sg: "zimním", feminine_sg: "zimní", neuter_sg: "zimním", plural: "zimních", sentence: "Mluvíme o zimním sportu.", sentenceRu: "Говорим о зимнем спорте." },
        { word: "dnešní", masculine_sg: "dnešním", feminine_sg: "dnešní", neuter_sg: "dnešním", plural: "dnešních", sentence: "Čtu o dnešním programu.", sentenceRu: "Читаю о сегодняшней программе." },
        { word: "hlavní", masculine_sg: "hlavním", feminine_sg: "hlavní", neuter_sg: "hlavním", plural: "hlavních", sentence: "Jsem na hlavním nádraží.", sentenceRu: "Я на главном вокзале." },
        { word: "poslední", masculine_sg: "posledním", feminine_sg: "poslední", neuter_sg: "posledním", plural: "posledních", sentence: "Mluvím o posledním filmu.", sentenceRu: "Говорю о последнем фильме." },
        { word: "vedlejší", masculine_sg: "vedlejším", feminine_sg: "vedlejší", neuter_sg: "vedlejším", plural: "vedlejších", sentence: "Bydlím ve vedlejším domě.", sentenceRu: "Живу в соседнем доме." }
      ],
      "instrumentál": [
        { word: "jarní", masculine_sg: "jarním", feminine_sg: "jarní", neuter_sg: "jarním", plural: "jarními", sentence: "Procházím se jarním parkem.", sentenceRu: "Гуляю по весеннему парку." },
        { word: "letní", masculine_sg: "letním", feminine_sg: "letní", neuter_sg: "letním", plural: "letními", sentence: "Jedu letním vlakem.", sentenceRu: "Еду летним поездом." },
        { word: "zimní", masculine_sg: "zimním", feminine_sg: "zimní", neuter_sg: "zimním", plural: "zimními", sentence: "Jdu zimním lesem.", sentenceRu: "Иду через зимний лес." },
        { word: "dnešní", masculine_sg: "dnešním", feminine_sg: "dnešní", neuter_sg: "dnešním", plural: "dnešními", sentence: "Jsem spokojen s dnešním dnem.", sentenceRu: "Доволен сегодняшним днём." },
        { word: "hlavní", masculine_sg: "hlavním", feminine_sg: "hlavní", neuter_sg: "hlavním", plural: "hlavními", sentence: "Jdu hlavním vchodem.", sentenceRu: "Иду через главный вход." },
        { word: "poslední", masculine_sg: "posledním", feminine_sg: "poslední", neuter_sg: "posledním", plural: "posledními", sentence: "Jedu posledním autobusem.", sentenceRu: "Еду последним автобусом." },
        { word: "vedlejší", masculine_sg: "vedlejším", feminine_sg: "vedlejší", neuter_sg: "vedlejším", plural: "vedlejšími", sentence: "Jdu vedlejší ulicí.", sentenceRu: "Иду по соседней улице." }
      ]
    }
  };

  // Export for browser
  if (typeof window !== 'undefined') {
    window.GRAMMAR_EXAMPLES_DATA = GRAMMAR_EXAMPLES_DATA;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GRAMMAR_EXAMPLES_DATA;
  }
})();
