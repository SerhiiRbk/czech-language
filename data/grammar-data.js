// data/grammar-data.js — Грамматические таблицы склонений и спряжений чешского языка
// Feature: czech-a2-exam-prep

(function () {
  var GRAMMAR_DATA = {
    masculine: [
      {
        vzor: "pán",
        description: "Мужской род, одушевлённый, твёрдый тип. Существительные, обозначающие лиц мужского пола с окончанием на твёрдый согласный.",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "pán", plural: "páni/pánové", ending_singular: "-∅", ending_plural: "-i/-ové" },
          { case: "genitiv", question: "koho? čeho?", singular: "pána", plural: "pánů", ending_singular: "-a", ending_plural: "-ů" },
          { case: "dativ", question: "komu? čemu?", singular: "pánovi/pánu", plural: "pánům", ending_singular: "-ovi/-u", ending_plural: "-ům" },
          { case: "akuzativ", question: "koho? co?", singular: "pána", plural: "pány", ending_singular: "-a", ending_plural: "-y" },
          { case: "vokativ", question: "oslovení", singular: "pane!", plural: "páni/pánové!", ending_singular: "-e!", ending_plural: "-i/-ové!" },
          { case: "lokál", question: "o kom? o čem?", singular: "pánovi/pánu", plural: "pánech", ending_singular: "-ovi/-u", ending_plural: "-ech" },
          { case: "instrumentál", question: "kým? čím?", singular: "pánem", plural: "pány", ending_singular: "-em", ending_plural: "-y" }
        ],
        examples: ["soused", "student", "doktor", "syn", "Čech"]
      },
      {
        vzor: "muž",
        description: "Мужской род, одушевлённый, мягкий тип. Существительные, обозначающие лиц мужского пола с окончанием на мягкий согласный (ž, š, č, ř, c, j, ď, ť, ň).",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "muž", plural: "muži/mužové", ending_singular: "-∅", ending_plural: "-i/-ové" },
          { case: "genitiv", question: "koho? čeho?", singular: "muže", plural: "mužů", ending_singular: "-e", ending_plural: "-ů" },
          { case: "dativ", question: "komu? čemu?", singular: "mužovi/muži", plural: "mužům", ending_singular: "-ovi/-i", ending_plural: "-ům" },
          { case: "akuzativ", question: "koho? co?", singular: "muže", plural: "muže", ending_singular: "-e", ending_plural: "-e" },
          { case: "vokativ", question: "oslovení", singular: "muži!", plural: "muži/mužové!", ending_singular: "-i!", ending_plural: "-i/-ové!" },
          { case: "lokál", question: "o kom? o čem?", singular: "mužovi/muži", plural: "mužích", ending_singular: "-ovi/-i", ending_plural: "-ích" },
          { case: "instrumentál", question: "kým? čím?", singular: "mužem", plural: "muži", ending_singular: "-em", ending_plural: "-i" }
        ],
        examples: ["učitel", "přítel", "prodavač", "řidič", "průvodce"]
      },
      {
        vzor: "hrad",
        description: "Мужской род, неодушевлённый, твёрдый тип. Неодушевлённые существительные мужского рода с окончанием на твёрдый согласный.",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "hrad", plural: "hrady", ending_singular: "-∅", ending_plural: "-y" },
          { case: "genitiv", question: "koho? čeho?", singular: "hradu", plural: "hradů", ending_singular: "-u", ending_plural: "-ů" },
          { case: "dativ", question: "komu? čemu?", singular: "hradu", plural: "hradům", ending_singular: "-u", ending_plural: "-ům" },
          { case: "akuzativ", question: "koho? co?", singular: "hrad", plural: "hrady", ending_singular: "-∅", ending_plural: "-y" },
          { case: "vokativ", question: "oslovení", singular: "hrade!", plural: "hrady!", ending_singular: "-e!", ending_plural: "-y!" },
          { case: "lokál", question: "o kom? o čem?", singular: "hradě/hradu", plural: "hradech", ending_singular: "-ě/-u", ending_plural: "-ech" },
          { case: "instrumentál", question: "kým? čím?", singular: "hradem", plural: "hrady", ending_singular: "-em", ending_plural: "-y" }
        ],
        examples: ["obchod", "dům", "stůl", "vlak", "telefon"]
      },
      {
        vzor: "stroj",
        description: "Мужской род, неодушевлённый, мягкий тип. Неодушевлённые существительные мужского рода с окончанием на мягкий согласный.",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "stroj", plural: "stroje", ending_singular: "-∅", ending_plural: "-e" },
          { case: "genitiv", question: "koho? čeho?", singular: "stroje", plural: "strojů", ending_singular: "-e", ending_plural: "-ů" },
          { case: "dativ", question: "komu? čemu?", singular: "stroji", plural: "strojům", ending_singular: "-i", ending_plural: "-ům" },
          { case: "akuzativ", question: "koho? co?", singular: "stroj", plural: "stroje", ending_singular: "-∅", ending_plural: "-e" },
          { case: "vokativ", question: "oslovení", singular: "stroji!", plural: "stroje!", ending_singular: "-i!", ending_plural: "-e!" },
          { case: "lokál", question: "o kom? o čem?", singular: "stroji", plural: "strojích", ending_singular: "-i", ending_plural: "-ích" },
          { case: "instrumentál", question: "kým? čím?", singular: "strojem", plural: "stroji", ending_singular: "-em", ending_plural: "-i" }
        ],
        examples: ["počítač", "klíč", "nůž", "koš", "pokoj"]
      },
      {
        vzor: "předseda",
        description: "Мужской род, одушевлённый, окончание -a. Существительные мужского рода, оканчивающиеся на -a (склоняются по женскому типу, но род мужской).",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "předseda", plural: "předsedové", ending_singular: "-a", ending_plural: "-ové" },
          { case: "genitiv", question: "koho? čeho?", singular: "předsedy", plural: "předsedů", ending_singular: "-y", ending_plural: "-ů" },
          { case: "dativ", question: "komu? čemu?", singular: "předsedovi", plural: "předsedům", ending_singular: "-ovi", ending_plural: "-ům" },
          { case: "akuzativ", question: "koho? co?", singular: "předsedu", plural: "předsedy", ending_singular: "-u", ending_plural: "-y" },
          { case: "vokativ", question: "oslovení", singular: "předsedo!", plural: "předsedové!", ending_singular: "-o!", ending_plural: "-ové!" },
          { case: "lokál", question: "o kom? o čem?", singular: "předsedovi", plural: "předsedech", ending_singular: "-ovi", ending_plural: "-ech" },
          { case: "instrumentál", question: "kým? čím?", singular: "předsedou", plural: "předsedy", ending_singular: "-ou", ending_plural: "-y" }
        ],
        examples: ["kolega", "husita", "starosta", "houslista", "turista"]
      },
      {
        vzor: "soudce",
        description: "Мужской род, одушевлённый, окончание -e. Существительные мужского рода, оканчивающиеся на -ce, -e (мягкий тип с окончанием -e).",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "soudce", plural: "soudci/soudcové", ending_singular: "-e", ending_plural: "-i/-ové" },
          { case: "genitiv", question: "koho? čeho?", singular: "soudce", plural: "soudců", ending_singular: "-e", ending_plural: "-ů" },
          { case: "dativ", question: "komu? čemu?", singular: "soudci/soudcovi", plural: "soudcům", ending_singular: "-i/-ovi", ending_plural: "-ům" },
          { case: "akuzativ", question: "koho? co?", singular: "soudce", plural: "soudce", ending_singular: "-e", ending_plural: "-e" },
          { case: "vokativ", question: "oslovení", singular: "soudce!", plural: "soudci/soudcové!", ending_singular: "-e!", ending_plural: "-i/-ové!" },
          { case: "lokál", question: "o kom? o čem?", singular: "soudci/soudcovi", plural: "soudcích", ending_singular: "-i/-ovi", ending_plural: "-ích" },
          { case: "instrumentál", question: "kým? čím?", singular: "soudcem", plural: "soudci", ending_singular: "-em", ending_plural: "-i" }
        ],
        examples: ["správce", "zástupce", "vůdce", "dárce", "obránce"]
      }
    ],

    feminine: [
      {
        vzor: "žena",
        description: "Женский род, твёрдый тип. Существительные женского рода с окончанием -a после твёрдого согласного.",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "žena", plural: "ženy", ending_singular: "-a", ending_plural: "-y" },
          { case: "genitiv", question: "koho? čeho?", singular: "ženy", plural: "žen", ending_singular: "-y", ending_plural: "-∅" },
          { case: "dativ", question: "komu? čemu?", singular: "ženě", plural: "ženám", ending_singular: "-ě", ending_plural: "-ám" },
          { case: "akuzativ", question: "koho? co?", singular: "ženu", plural: "ženy", ending_singular: "-u", ending_plural: "-y" },
          { case: "vokativ", question: "oslovení", singular: "ženo!", plural: "ženy!", ending_singular: "-o!", ending_plural: "-y!" },
          { case: "lokál", question: "o kom? o čem?", singular: "ženě", plural: "ženách", ending_singular: "-ě", ending_plural: "-ách" },
          { case: "instrumentál", question: "kým? čím?", singular: "ženou", plural: "ženami", ending_singular: "-ou", ending_plural: "-ami" }
        ],
        examples: ["sestra", "škola", "kniha", "práce", "voda"]
      },
      {
        vzor: "růže",
        description: "Женский род, мягкий тип. Существительные женского рода с окончанием -e/-ě после мягкого согласного.",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "růže", plural: "růže", ending_singular: "-e", ending_plural: "-e" },
          { case: "genitiv", question: "koho? čeho?", singular: "růže", plural: "růží", ending_singular: "-e", ending_plural: "-í" },
          { case: "dativ", question: "komu? čemu?", singular: "růži", plural: "růžím", ending_singular: "-i", ending_plural: "-ím" },
          { case: "akuzativ", question: "koho? co?", singular: "růži", plural: "růže", ending_singular: "-i", ending_plural: "-e" },
          { case: "vokativ", question: "oslovení", singular: "růže!", plural: "růže!", ending_singular: "-e!", ending_plural: "-e!" },
          { case: "lokál", question: "o kom? o čem?", singular: "růži", plural: "růžích", ending_singular: "-i", ending_plural: "-ích" },
          { case: "instrumentál", question: "kým? čím?", singular: "růží", plural: "růžemi", ending_singular: "-í", ending_plural: "-emi" }
        ],
        examples: ["ulice", "kancelář", "restaurace", "stanice", "přítelkyně"]
      },
      {
        vzor: "píseň",
        description: "Женский род, мягкий тип с нулевым окончанием. Существительные женского рода, оканчивающиеся на мягкий согласный (без окончания).",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "píseň", plural: "písně", ending_singular: "-∅", ending_plural: "-ě/-e" },
          { case: "genitiv", question: "koho? čeho?", singular: "písně", plural: "písní", ending_singular: "-ě/-e", ending_plural: "-í" },
          { case: "dativ", question: "komu? čemu?", singular: "písni", plural: "písním", ending_singular: "-i", ending_plural: "-ím" },
          { case: "akuzativ", question: "koho? co?", singular: "píseň", plural: "písně", ending_singular: "-∅", ending_plural: "-ě/-e" },
          { case: "vokativ", question: "oslovení", singular: "písni!", plural: "písně!", ending_singular: "-i!", ending_plural: "-ě/-e!" },
          { case: "lokál", question: "o kom? o čem?", singular: "písni", plural: "písních", ending_singular: "-i", ending_plural: "-ích" },
          { case: "instrumentál", question: "kým? čím?", singular: "písní", plural: "písněmi", ending_singular: "-í", ending_plural: "-ěmi" }
        ],
        examples: ["báseň", "daň", "tramvaj", "skříň", "zeď"]
      },
      {
        vzor: "kost",
        description: "Женский род, тип с нулевым окончанием на -st, -t. Существительные женского рода, оканчивающиеся на -ost, -est, -st.",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "kost", plural: "kosti", ending_singular: "-∅", ending_plural: "-i" },
          { case: "genitiv", question: "koho? čeho?", singular: "kosti", plural: "kostí", ending_singular: "-i", ending_plural: "-í" },
          { case: "dativ", question: "komu? čemu?", singular: "kosti", plural: "kostem", ending_singular: "-i", ending_plural: "-em" },
          { case: "akuzativ", question: "koho? co?", singular: "kost", plural: "kosti", ending_singular: "-∅", ending_plural: "-i" },
          { case: "vokativ", question: "oslovení", singular: "kosti!", plural: "kosti!", ending_singular: "-i!", ending_plural: "-i!" },
          { case: "lokál", question: "o kom? o čem?", singular: "kosti", plural: "kostech", ending_singular: "-i", ending_plural: "-ech" },
          { case: "instrumentál", question: "kým? čím?", singular: "kostí", plural: "kostmi", ending_singular: "-í", ending_plural: "-mi" }
        ],
        examples: ["radost", "nemoc", "věc", "noc", "pomoc"]
      }
    ],

    neuter: [
      {
        vzor: "město",
        description: "Средний род, твёрдый тип. Существительные среднего рода с окончанием -o после твёрдого согласного.",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "město", plural: "města", ending_singular: "-o", ending_plural: "-a" },
          { case: "genitiv", question: "koho? čeho?", singular: "města", plural: "měst", ending_singular: "-a", ending_plural: "-∅" },
          { case: "dativ", question: "komu? čemu?", singular: "městu", plural: "městům", ending_singular: "-u", ending_plural: "-ům" },
          { case: "akuzativ", question: "koho? co?", singular: "město", plural: "města", ending_singular: "-o", ending_plural: "-a" },
          { case: "vokativ", question: "oslovení", singular: "město!", plural: "města!", ending_singular: "-o!", ending_plural: "-a!" },
          { case: "lokál", question: "o kom? o čem?", singular: "městě/městu", plural: "městech", ending_singular: "-ě/-u", ending_plural: "-ech" },
          { case: "instrumentál", question: "kým? čím?", singular: "městem", plural: "městy", ending_singular: "-em", ending_plural: "-y" }
        ],
        examples: ["auto", "okno", "jídlo", "pivo", "kino"]
      },
      {
        vzor: "moře",
        description: "Средний род, мягкий тип. Существительные среднего рода с окончанием -e/-ě после мягкого согласного.",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "moře", plural: "moře", ending_singular: "-e", ending_plural: "-e" },
          { case: "genitiv", question: "koho? čeho?", singular: "moře", plural: "moří", ending_singular: "-e", ending_plural: "-í" },
          { case: "dativ", question: "komu? čemu?", singular: "moři", plural: "mořím", ending_singular: "-i", ending_plural: "-ím" },
          { case: "akuzativ", question: "koho? co?", singular: "moře", plural: "moře", ending_singular: "-e", ending_plural: "-e" },
          { case: "vokativ", question: "oslovení", singular: "moře!", plural: "moře!", ending_singular: "-e!", ending_plural: "-e!" },
          { case: "lokál", question: "o kom? o čem?", singular: "moři", plural: "mořích", ending_singular: "-i", ending_plural: "-ích" },
          { case: "instrumentál", question: "kým? čím?", singular: "mořem", plural: "moři", ending_singular: "-em", ending_plural: "-i" }
        ],
        examples: ["srdce", "letiště", "parkoviště", "hřiště", "pole"]
      },
      {
        vzor: "kuře",
        description: "Средний род, тип на -e с расширением основы -et-/-at-. Существительные среднего рода с окончанием -e и расширением основы во множественном числе.",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "kuře", plural: "kuřata", ending_singular: "-e", ending_plural: "-ata" },
          { case: "genitiv", question: "koho? čeho?", singular: "kuřete", plural: "kuřat", ending_singular: "-ete", ending_plural: "-at" },
          { case: "dativ", question: "komu? čemu?", singular: "kuřeti", plural: "kuřatům", ending_singular: "-eti", ending_plural: "-atům" },
          { case: "akuzativ", question: "koho? co?", singular: "kuře", plural: "kuřata", ending_singular: "-e", ending_plural: "-ata" },
          { case: "vokativ", question: "oslovení", singular: "kuře!", plural: "kuřata!", ending_singular: "-e!", ending_plural: "-ata!" },
          { case: "lokál", question: "o kom? o čem?", singular: "kuřeti", plural: "kuřatech", ending_singular: "-eti", ending_plural: "-atech" },
          { case: "instrumentál", question: "kým? čím?", singular: "kuřetem", plural: "kuřaty", ending_singular: "-etem", ending_plural: "-aty" }
        ],
        examples: ["kotě", "štěně", "děvče", "zvíře", "dítě"]
      },
      {
        vzor: "stavení",
        description: "Средний род, тип на -í. Существительные среднего рода с окончанием -í (отглагольные и другие).",
        cases: [
          { case: "nominativ", question: "kdo? co?", singular: "stavení", plural: "stavení", ending_singular: "-í", ending_plural: "-í" },
          { case: "genitiv", question: "koho? čeho?", singular: "stavení", plural: "stavení", ending_singular: "-í", ending_plural: "-í" },
          { case: "dativ", question: "komu? čemu?", singular: "stavení", plural: "stavením", ending_singular: "-í", ending_plural: "-ím" },
          { case: "akuzativ", question: "koho? co?", singular: "stavení", plural: "stavení", ending_singular: "-í", ending_plural: "-í" },
          { case: "vokativ", question: "oslovení", singular: "stavení!", plural: "stavení!", ending_singular: "-í!", ending_plural: "-í!" },
          { case: "lokál", question: "o kom? o čem?", singular: "stavení", plural: "staveních", ending_singular: "-í", ending_plural: "-ích" },
          { case: "instrumentál", question: "kým? čím?", singular: "stavením", plural: "staveními", ending_singular: "-ím", ending_plural: "-ími" }
        ],
        examples: ["nádraží", "náměstí", "poschodí", "umění", "cvičení"]
      }
    ],

    adjective: [
      {
        vzor: "tvrdý",
        description: "Твёрдое склонение прилагательных. Прилагательные с окончанием -ý/-á/-é (после твёрдых согласных).",
        cases: [
          { case: "nominativ", question: "jaký? jaká? jaké?", masculine_singular: "tvrdý", feminine_singular: "tvrdá", neuter_singular: "tvrdé", plural: "tvrdí/tvrdé/tvrdá" },
          { case: "genitiv", question: "jakého? jaké? jakého?", masculine_singular: "tvrdého", feminine_singular: "tvrdé", neuter_singular: "tvrdého", plural: "tvrdých" },
          { case: "dativ", question: "jakému? jaké? jakému?", masculine_singular: "tvrdému", feminine_singular: "tvrdé", neuter_singular: "tvrdému", plural: "tvrdým" },
          { case: "akuzativ", question: "jakého/jaký? jakou? jaké?", masculine_singular: "tvrdého/tvrdý", feminine_singular: "tvrdou", neuter_singular: "tvrdé", plural: "tvrdé/tvrdá" },
          { case: "vokativ", question: "oslovení", masculine_singular: "tvrdý!", feminine_singular: "tvrdá!", neuter_singular: "tvrdé!", plural: "tvrdí/tvrdé/tvrdá!" },
          { case: "lokál", question: "o jakém? o jaké? o jakém?", masculine_singular: "tvrdém", feminine_singular: "tvrdé", neuter_singular: "tvrdém", plural: "tvrdých" },
          { case: "instrumentál", question: "jakým? jakou? jakým?", masculine_singular: "tvrdým", feminine_singular: "tvrdou", neuter_singular: "tvrdým", plural: "tvrdými" }
        ]
      },
      {
        vzor: "jarní",
        description: "Мягкое склонение прилагательных. Прилагательные с окончанием -í (после мягких согласных). Формы одинаковы для всех родов.",
        cases: [
          { case: "nominativ", question: "jaký? jaká? jaké?", masculine_singular: "jarní", feminine_singular: "jarní", neuter_singular: "jarní", plural: "jarní" },
          { case: "genitiv", question: "jakého? jaké? jakého?", masculine_singular: "jarního", feminine_singular: "jarní", neuter_singular: "jarního", plural: "jarních" },
          { case: "dativ", question: "jakému? jaké? jakému?", masculine_singular: "jarnímu", feminine_singular: "jarní", neuter_singular: "jarnímu", plural: "jarním" },
          { case: "akuzativ", question: "jakého/jaký? jakou? jaké?", masculine_singular: "jarního/jarní", feminine_singular: "jarní", neuter_singular: "jarní", plural: "jarní" },
          { case: "vokativ", question: "oslovení", masculine_singular: "jarní!", feminine_singular: "jarní!", neuter_singular: "jarní!", plural: "jarní!" },
          { case: "lokál", question: "o jakém? o jaké? o jakém?", masculine_singular: "jarním", feminine_singular: "jarní", neuter_singular: "jarním", plural: "jarních" },
          { case: "instrumentál", question: "jakým? jakou? jakým?", masculine_singular: "jarním", feminine_singular: "jarní", neuter_singular: "jarním", plural: "jarními" }
        ]
      }
    ],

    verbs: [
      {
        verb: "být",
        translation: "быть",
        description: "Неправильный глагол. Используется как связка (Jsem student), для выражения существования и в составных временах (прошедшее время).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "",
        conjugation: {
          present: { ja: "jsem", ty: "jsi/jseš", on_ona_ono: "je", my: "jsme", vy: "jste", oni_ony_ona: "jsou" },
          past_m: { ja: "byl jsem", ty: "byl jsi", on: "byl", my: "byli jsme", vy: "byli jste", oni: "byli" },
          past_f: { ja: "byla jsem", ty: "byla jsi", ona: "byla", my: "byly jsme", vy: "byly jste", ony: "byly" },
          future: { ja: "budu", ty: "budeš", on_ona_ono: "bude", my: "budeme", vy: "budete", oni_ony_ona: "budou" },
          imperative: { ty: "buď", my: "buďme", vy: "buďte" }
        },
        examples: [
          { czech: "Jsem student.", russian: "Я студент." },
          { czech: "Byl jsem v Praze.", russian: "Я был в Праге." },
          { czech: "Budu doma.", russian: "Я буду дома." }
        ]
      },
      {
        verb: "jít",
        translation: "идти (пешком, однократно)",
        description: "Неправильный глагол движения. Обозначает однократное движение пешком в определённом направлении. Ср. chodit (многократно).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "přijít (прийти)",
        conjugation: {
          present: { ja: "jdu", ty: "jdeš", on_ona_ono: "jde", my: "jdeme", vy: "jdete", oni_ony_ona: "jdou" },
          past_m: { ja: "šel jsem", ty: "šel jsi", on: "šel", my: "šli jsme", vy: "šli jste", oni: "šli" },
          past_f: { ja: "šla jsem", ty: "šla jsi", ona: "šla", my: "šly jsme", vy: "šly jste", ony: "šly" },
          future: { ja: "půjdu", ty: "půjdeš", on_ona_ono: "půjde", my: "půjdeme", vy: "půjdete", oni_ony_ona: "půjdou" },
          imperative: { ty: "jdi", my: "jděme", vy: "jděte" }
        },
        examples: [
          { czech: "Jdu do obchodu.", russian: "Я иду в магазин." },
          { czech: "Šel jsem domů.", russian: "Я шёл домой." },
          { czech: "Půjdeme do kina.", russian: "Мы пойдём в кино." }
        ]
      },
      {
        verb: "chodit",
        translation: "ходить (многократно, регулярно)",
        description: "Глагол движения. Обозначает регулярное, повторяющееся движение пешком. Ср. jít (однократно).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "",
        conjugation: {
          present: { ja: "chodím", ty: "chodíš", on_ona_ono: "chodí", my: "chodíme", vy: "chodíte", oni_ony_ona: "chodí" },
          past_m: { ja: "chodil jsem", ty: "chodil jsi", on: "chodil", my: "chodili jsme", vy: "chodili jste", oni: "chodili" },
          past_f: { ja: "chodila jsem", ty: "chodila jsi", ona: "chodila", my: "chodily jsme", vy: "chodily jste", ony: "chodily" },
          future: { ja: "budu chodit", ty: "budeš chodit", on_ona_ono: "bude chodit", my: "budeme chodit", vy: "budete chodit", oni_ony_ona: "budou chodit" },
          imperative: { ty: "choď", my: "choďme", vy: "choďte" }
        },
        examples: [
          { czech: "Chodím do školy každý den.", russian: "Я хожу в школу каждый день." },
          { czech: "Chodili jsme na procházky.", russian: "Мы ходили на прогулки." }
        ]
      },
      {
        verb: "jet",
        translation: "ехать (на транспорте, однократно)",
        description: "Глагол движения. Обозначает однократное движение на транспорте в определённом направлении.",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "přijet (приехать)",
        conjugation: {
          present: { ja: "jedu", ty: "jedeš", on_ona_ono: "jede", my: "jedeme", vy: "jedete", oni_ony_ona: "jedou" },
          past_m: { ja: "jel jsem", ty: "jel jsi", on: "jel", my: "jeli jsme", vy: "jeli jste", oni: "jeli" },
          past_f: { ja: "jela jsem", ty: "jela jsi", ona: "jela", my: "jely jsme", vy: "jely jste", ony: "jely" },
          future: { ja: "pojedu", ty: "pojedeš", on_ona_ono: "pojede", my: "pojedeme", vy: "pojedete", oni_ony_ona: "pojedou" },
          imperative: { ty: "jeď", my: "jeďme", vy: "jeďte" }
        },
        examples: [
          { czech: "Jedu vlakem do Brna.", russian: "Я еду поездом в Брно." },
          { czech: "Jeli jsme autobusem.", russian: "Мы ехали на автобусе." }
        ]
      },
      {
        verb: "jíst",
        translation: "есть (кушать)",
        description: "Неправильный глагол. Обозначает процесс приёма пищи.",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "sníst (съесть)",
        conjugation: {
          present: { ja: "jím", ty: "jíš", on_ona_ono: "jí", my: "jíme", vy: "jíte", oni_ony_ona: "jedí" },
          past_m: { ja: "jedl jsem", ty: "jedl jsi", on: "jedl", my: "jedli jsme", vy: "jedli jste", oni: "jedli" },
          past_f: { ja: "jedla jsem", ty: "jedla jsi", ona: "jedla", my: "jedly jsme", vy: "jedly jste", ony: "jedly" },
          future: { ja: "budu jíst", ty: "budeš jíst", on_ona_ono: "bude jíst", my: "budeme jíst", vy: "budete jíst", oni_ony_ona: "budou jíst" },
          imperative: { ty: "jez", my: "jezme", vy: "jezte" }
        },
        examples: [
          { czech: "Jím oběd v restauraci.", russian: "Я обедаю в ресторане." },
          { czech: "Co jsi jedl?", russian: "Что ты ел?" }
        ]
      },
      {
        verb: "mít",
        translation: "иметь",
        description: "Один из самых частых глаголов. Выражает обладание, а также используется в конструкции mít + инфинитив (долженствование).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "",
        conjugation: {
          present: { ja: "mám", ty: "máš", on_ona_ono: "má", my: "máme", vy: "máte", oni_ony_ona: "mají" },
          past_m: { ja: "měl jsem", ty: "měl jsi", on: "měl", my: "měli jsme", vy: "měli jste", oni: "měli" },
          past_f: { ja: "měla jsem", ty: "měla jsi", ona: "měla", my: "měly jsme", vy: "měly jste", ony: "měly" },
          future: { ja: "budu mít", ty: "budeš mít", on_ona_ono: "bude mít", my: "budeme mít", vy: "budete mít", oni_ony_ona: "budou mít" },
          imperative: { ty: "měj", my: "mějme", vy: "mějte" }
        },
        examples: [
          { czech: "Mám nový telefon.", russian: "У меня новый телефон." },
          { czech: "Máš čas?", russian: "У тебя есть время?" },
          { czech: "Máme jít domů.", russian: "Нам нужно идти домой." }
        ]
      },
      {
        verb: "číst",
        translation: "читать",
        description: "Неправильный глагол. Обозначает процесс чтения.",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "přečíst (прочитать)",
        conjugation: {
          present: { ja: "čtu", ty: "čteš", on_ona_ono: "čte", my: "čteme", vy: "čtete", oni_ony_ona: "čtou" },
          past_m: { ja: "četl jsem", ty: "četl jsi", on: "četl", my: "četli jsme", vy: "četli jste", oni: "četli" },
          past_f: { ja: "četla jsem", ty: "četla jsi", ona: "četla", my: "četly jsme", vy: "četly jste", ony: "četly" },
          future: { ja: "budu číst", ty: "budeš číst", on_ona_ono: "bude číst", my: "budeme číst", vy: "budete číst", oni_ony_ona: "budou číst" },
          imperative: { ty: "čti", my: "čtěme", vy: "čtěte" }
        },
        examples: [
          { czech: "Čtu knihu.", russian: "Я читаю книгу." },
          { czech: "Četl jsem noviny.", russian: "Я читал газету." }
        ]
      },
      {
        verb: "psát",
        translation: "писать",
        description: "Глагол 1-го спряжения. Обозначает процесс письма.",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "napsat (написать)",
        conjugation: {
          present: { ja: "píšu/píši", ty: "píšeš", on_ona_ono: "píše", my: "píšeme", vy: "píšete", oni_ony_ona: "píšou/píší" },
          past_m: { ja: "psal jsem", ty: "psal jsi", on: "psal", my: "psali jsme", vy: "psali jste", oni: "psali" },
          past_f: { ja: "psala jsem", ty: "psala jsi", ona: "psala", my: "psaly jsme", vy: "psaly jste", ony: "psaly" },
          future: { ja: "budu psát", ty: "budeš psát", on_ona_ono: "bude psát", my: "budeme psát", vy: "budete psát", oni_ony_ona: "budou psát" },
          imperative: { ty: "piš", my: "pišme", vy: "pište" }
        },
        examples: [
          { czech: "Píšu dopis.", russian: "Я пишу письмо." },
          { czech: "Psal jsem e-mail.", russian: "Я писал электронное письмо." }
        ]
      },
      {
        verb: "učit",
        translation: "учить (кого-то), преподавать",
        description: "Глагол 2-го спряжения. Обозначает обучение кого-то. Не путать с učit se (учиться самому).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "naučit (научить)",
        reflexiveNote: "učit se = учиться",
        conjugation: {
          present: { ja: "učím", ty: "učíš", on_ona_ono: "učí", my: "učíme", vy: "učíte", oni_ony_ona: "učí" },
          past_m: { ja: "učil jsem", ty: "učil jsi", on: "učil", my: "učili jsme", vy: "učili jste", oni: "učili" },
          past_f: { ja: "učila jsem", ty: "učila jsi", ona: "učila", my: "učily jsme", vy: "učily jste", ony: "učily" },
          future: { ja: "budu učit", ty: "budeš učit", on_ona_ono: "bude učit", my: "budeme učit", vy: "budete učit", oni_ony_ona: "budou učit" },
          imperative: { ty: "uč", my: "učme", vy: "učte" }
        },
        examples: [
          { czech: "Učím češtinu.", russian: "Я преподаю чешский язык." },
          { czech: "Učil děti matematiku.", russian: "Он учил детей математике." }
        ]
      },

      {
        verb: "znát",
        translation: "знать (быть знакомым с кем-то/чем-то)",
        description: "Глагол 1-го спряжения. Означает «быть знакомым», «знать кого-то/что-то по опыту». Требует винительный падеж (akuzativ). Не путать с vědět (знать факт).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "poznat (узнать)",
        conjugation: {
          present: { ja: "znám", ty: "znáš", on_ona_ono: "zná", my: "známe", vy: "znáte", oni_ony_ona: "znají" },
          past_m: { ja: "znal jsem", ty: "znal jsi", on: "znal", my: "znali jsme", vy: "znali jste", oni: "znali" },
          past_f: { ja: "znala jsem", ty: "znala jsi", ona: "znala", my: "znaly jsme", vy: "znaly jste", ony: "znaly" },
          future: { ja: "budu znát", ty: "budeš znát", on_ona_ono: "bude znát", my: "budeme znát", vy: "budete znát", oni_ony_ona: "budou znát" },
          imperative: { ty: "znej", my: "znejme", vy: "znejte" }
        },
        examples: [
          { czech: "Znám toho člověka.", russian: "Я знаю этого человека." },
          { czech: "Znáš Prahu?", russian: "Ты знаешь Прагу? (бывал там?)" },
          { czech: "Neznám tu cestu.", russian: "Я не знаю эту дорогу." }
        ]
      },
      {
        verb: "pamatovat si",
        translation: "помнить",
        description: "Возвратный глагол с частицей si. Обозначает сохранение в памяти. Частица si стоит после глагола или после первого ударного слова в предложении.",
        aspect: "несовершенный",
        reflexive: true,
        reflexiveParticle: "si",
        aspectPair: "zapamatovat si (запомнить)",
        conjugation: {
          present: { ja: "pamatuji si", ty: "pamatuješ si", on_ona_ono: "pamatuje si", my: "pamatujeme si", vy: "pamatujete si", oni_ony_ona: "pamatují si" },
          past_m: { ja: "pamatoval jsem si", ty: "pamatoval jsi si", on: "pamatoval si", my: "pamatovali jsme si", vy: "pamatovali jste si", oni: "pamatovali si" },
          past_f: { ja: "pamatovala jsem si", ty: "pamatovala jsi si", ona: "pamatovala si", my: "pamatovaly jsme si", vy: "pamatovaly jste si", ony: "pamatovaly si" },
          future: { ja: "budu si pamatovat", ty: "budeš si pamatovat", on_ona_ono: "bude si pamatovat", my: "budeme si pamatovat", vy: "budete si pamatovat", oni_ony_ona: "budou si pamatovat" },
          imperative: { ty: "pamatuj si", my: "pamatujme si", vy: "pamatujte si" }
        },
        examples: [
          { czech: "Pamatuji si to dobře.", russian: "Я это хорошо помню." },
          { czech: "Pamatuješ si jeho jméno?", russian: "Ты помнишь его имя?" }
        ]
      },
      {
        verb: "zapomínat",
        translation: "забывать",
        description: "Несовершенный вид глагола. Обозначает повторяющееся или продолжающееся действие забывания. Совершенный вид: zapomenout.",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "zapomenout (забыть)",
        conjugation: {
          present: { ja: "zapomínám", ty: "zapomínáš", on_ona_ono: "zapomíná", my: "zapomínáme", vy: "zapomínáte", oni_ony_ona: "zapomínají" },
          past_m: { ja: "zapomínal jsem", ty: "zapomínal jsi", on: "zapomínal", my: "zapomínali jsme", vy: "zapomínali jste", oni: "zapomínali" },
          past_f: { ja: "zapomínala jsem", ty: "zapomínala jsi", ona: "zapomínala", my: "zapomínaly jsme", vy: "zapomínaly jste", ony: "zapomínaly" },
          future: { ja: "budu zapomínat", ty: "budeš zapomínat", on_ona_ono: "bude zapomínat", my: "budeme zapomínat", vy: "budete zapomínat", oni_ony_ona: "budou zapomínat" },
          imperative: { ty: "zapomínej", my: "zapomínejme", vy: "zapomínejte" }
        },
        examples: [
          { czech: "Pořád zapomínám klíče.", russian: "Я постоянно забываю ключи." },
          { czech: "Zapomínáš na všechno.", russian: "Ты забываешь обо всём." }
        ]
      },
      {
        verb: "zapomenout",
        translation: "забыть",
        description: "Совершенный вид глагола. Обозначает однократное действие забывания. Несовершенный вид: zapomínat.",
        aspect: "совершенный",
        reflexive: false,
        aspectPair: "zapomínat (забывать)",
        conjugation: {
          past_m: { ja: "zapomněl jsem", ty: "zapomněl jsi", on: "zapomněl", my: "zapomněli jsme", vy: "zapomněli jste", oni: "zapomněli" },
          past_f: { ja: "zapomněla jsem", ty: "zapomněla jsi", ona: "zapomněla", my: "zapomněly jsme", vy: "zapomněly jste", ony: "zapomněly" },
          future: { ja: "zapomenu", ty: "zapomeneš", on_ona_ono: "zapomene", my: "zapomeneme", vy: "zapomenete", oni_ony_ona: "zapomenou" },
          imperative: { ty: "zapomeň", my: "zapomeňme", vy: "zapomeňte" }
        },
        examples: [
          { czech: "Zapomněl jsem klíče doma.", russian: "Я забыл ключи дома." },
          { czech: "Nezapomeň na schůzku!", russian: "Не забудь о встрече!" }
        ]
      },
      {
        verb: "myslet",
        translation: "думать",
        description: "Глагол 2-го спряжения. Обозначает мыслительный процесс. Часто используется с предлогом na + akuzativ (думать о ком-то/чём-то).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "pomyslet (подумать)",
        reflexiveNote: "myslet si = считать, полагать",
        conjugation: {
          present: { ja: "myslím", ty: "myslíš", on_ona_ono: "myslí", my: "myslíme", vy: "myslíte", oni_ony_ona: "myslí" },
          past_m: { ja: "myslel jsem", ty: "myslel jsi", on: "myslel", my: "mysleli jsme", vy: "mysleli jste", oni: "mysleli" },
          past_f: { ja: "myslela jsem", ty: "myslela jsi", ona: "myslela", my: "myslely jsme", vy: "myslely jste", ony: "myslely" },
          future: { ja: "budu myslet", ty: "budeš myslet", on_ona_ono: "bude myslet", my: "budeme myslet", vy: "budete myslet", oni_ony_ona: "budou myslet" },
          imperative: { ty: "mysli", my: "mysleme", vy: "myslete" }
        },
        examples: [
          { czech: "Myslím na tebe.", russian: "Я думаю о тебе." },
          { czech: "Co si myslíš?", russian: "Что ты думаешь?" },
          { czech: "Myslím, že ano.", russian: "Думаю, что да." }
        ]
      },
      {
        verb: "učit se",
        translation: "учиться",
        description: "Возвратный глагол с частицей se. Обозначает самостоятельное обучение. Ср. učit (учить кого-то).",
        aspect: "несовершенный",
        reflexive: true,
        reflexiveParticle: "se",
        aspectPair: "naučit se (научиться)",
        conjugation: {
          present: { ja: "učím se", ty: "učíš se", on_ona_ono: "učí se", my: "učíme se", vy: "učíte se", oni_ony_ona: "učí se" },
          past_m: { ja: "učil jsem se", ty: "učil jsi se", on: "učil se", my: "učili jsme se", vy: "učili jste se", oni: "učili se" },
          past_f: { ja: "učila jsem se", ty: "učila jsi se", ona: "učila se", my: "učily jsme se", vy: "učily jste se", ony: "učily se" },
          future: { ja: "budu se učit", ty: "budeš se učit", on_ona_ono: "bude se učit", my: "budeme se učit", vy: "budete se učit", oni_ony_ona: "budou se učit" },
          imperative: { ty: "uč se", my: "učme se", vy: "učte se" }
        },
        examples: [
          { czech: "Učím se česky.", russian: "Я учу чешский." },
          { czech: "Učil jsem se celý den.", russian: "Я учился целый день." }
        ]
      },
      {
        verb: "léčit se",
        translation: "лечиться",
        description: "Возвратный глагол с частицей se. Обозначает процесс лечения самого себя или прохождение лечения.",
        aspect: "несовершенный",
        reflexive: true,
        reflexiveParticle: "se",
        aspectPair: "vyléčit se (вылечиться)",
        conjugation: {
          present: { ja: "léčím se", ty: "léčíš se", on_ona_ono: "léčí se", my: "léčíme se", vy: "léčíte se", oni_ony_ona: "léčí se" },
          past_m: { ja: "léčil jsem se", ty: "léčil jsi se", on: "léčil se", my: "léčili jsme se", vy: "léčili jste se", oni: "léčili se" },
          past_f: { ja: "léčila jsem se", ty: "léčila jsi se", ona: "léčila se", my: "léčily jsme se", vy: "léčily jste se", ony: "léčily se" },
          future: { ja: "budu se léčit", ty: "budeš se léčit", on_ona_ono: "bude se léčit", my: "budeme se léčit", vy: "budete se léčit", oni_ony_ona: "budou se léčit" },
          imperative: { ty: "léči se", my: "léčme se", vy: "léčte se" }
        },
        examples: [
          { czech: "Léčím se u doktora.", russian: "Я лечусь у врача." },
          { czech: "Léčil se dlouho.", russian: "Он лечился долго." }
        ]
      },
      {
        verb: "procházet se",
        translation: "гулять, прогуливаться",
        description: "Возвратный глагол с частицей se. Обозначает прогулку без определённой цели.",
        aspect: "несовершенный",
        reflexive: true,
        reflexiveParticle: "se",
        aspectPair: "projít se (прогуляться)",
        conjugation: {
          present: { ja: "procházím se", ty: "procházíš se", on_ona_ono: "prochází se", my: "procházíme se", vy: "procházíte se", oni_ony_ona: "procházejí se" },
          past_m: { ja: "procházel jsem se", ty: "procházel jsi se", on: "procházel se", my: "procházeli jsme se", vy: "procházeli jste se", oni: "procházeli se" },
          past_f: { ja: "procházela jsem se", ty: "procházela jsi se", ona: "procházela se", my: "procházely jsme se", vy: "procházely jste se", ony: "procházely se" },
          future: { ja: "budu se procházet", ty: "budeš se procházet", on_ona_ono: "bude se procházet", my: "budeme se procházet", vy: "budete se procházet", oni_ony_ona: "budou se procházet" },
          imperative: { ty: "procházej se", my: "procházejme se", vy: "procházejte se" }
        },
        examples: [
          { czech: "Procházím se v parku.", russian: "Я гуляю в парке." },
          { czech: "Rádi se procházíme po městě.", russian: "Мы любим гулять по городу." }
        ]
      },
      {
        verb: "mýt se",
        translation: "умываться, мыться",
        description: "Возвратный глагол с частицей se. Обозначает мытьё самого себя.",
        aspect: "несовершенный",
        reflexive: true,
        reflexiveParticle: "se",
        aspectPair: "umýt se (умыться)",
        conjugation: {
          present: { ja: "myji/myju se", ty: "myješ se", on_ona_ono: "myje se", my: "myjeme se", vy: "myjete se", oni_ony_ona: "myjí/myjou se" },
          past_m: { ja: "myl jsem se", ty: "myl jsi se", on: "myl se", my: "myli jsme se", vy: "myli jste se", oni: "myli se" },
          past_f: { ja: "myla jsem se", ty: "myla jsi se", ona: "myla se", my: "myly jsme se", vy: "myly jste se", ony: "myly se" },
          future: { ja: "budu se mýt", ty: "budeš se mýt", on_ona_ono: "bude se mýt", my: "budeme se mýt", vy: "budete se mýt", oni_ony_ona: "budou se mýt" },
          imperative: { ty: "myj se", my: "myjme se", vy: "myjte se" }
        },
        examples: [
          { czech: "Myji se každé ráno.", russian: "Я умываюсь каждое утро." },
          { czech: "Děti se myjí před jídlem.", russian: "Дети моются перед едой." }
        ]
      },
      {
        verb: "líbit se",
        translation: "нравиться",
        description: "Возвратный глагол с частицей se. Субъект — то, что нравится (в nominativ), а тот, кому нравится — в dativ. Líbí se mi = мне нравится.",
        aspect: "несовершенный",
        reflexive: true,
        reflexiveParticle: "se",
        aspectPair: "zalíbit se (понравиться)",
        conjugation: {
          present: { ja: "líbím se", ty: "líbíš se", on_ona_ono: "líbí se", my: "líbíme se", vy: "líbíte se", oni_ony_ona: "líbí se" },
          past_m: { ja: "líbil jsem se", ty: "líbil jsi se", on: "líbil se", my: "líbili jsme se", vy: "líbili jste se", oni: "líbili se" },
          past_f: { ja: "líbila jsem se", ty: "líbila jsi se", ona: "líbila se", my: "líbily jsme se", vy: "líbily jste se", ony: "líbily se" },
          future: { ja: "budu se líbit", ty: "budeš se líbit", on_ona_ono: "bude se líbit", my: "budeme se líbit", vy: "budete se líbit", oni_ony_ona: "budou se líbit" },
          imperative: { ty: "lib se", my: "libme se", vy: "libte se" }
        },
        examples: [
          { czech: "Líbí se mi Praha.", russian: "Мне нравится Прага." },
          { czech: "Líbí se ti ten film?", russian: "Тебе нравится тот фильм?" },
          { czech: "Líbila se mi ta kniha.", russian: "Мне понравилась та книга." }
        ]
      },
      {
        verb: "vzpomenout si",
        translation: "вспомнить",
        description: "Совершенный вид глагола. Обозначает однократное действие вспоминания. Несовершенный вид: vzpomínat si.",
        aspect: "совершенный",
        reflexive: true,
        reflexiveParticle: "si",
        aspectPair: "vzpomínat si (вспоминать)",
        conjugation: {
          past_m: { ja: "vzpomněl jsem si", ty: "vzpomněl jsi si", on: "vzpomněl si", my: "vzpomněli jsme si", vy: "vzpomněli jste si", oni: "vzpomněli si" },
          past_f: { ja: "vzpomněla jsem si", ty: "vzpomněla jsi si", ona: "vzpomněla si", my: "vzpomněly jsme si", vy: "vzpomněly jste si", ony: "vzpomněly si" },
          future: { ja: "vzpomenu si", ty: "vzpomeneš si", on_ona_ono: "vzpomene si", my: "vzpomeneme si", vy: "vzpomenete si", oni_ony_ona: "vzpomenou si" },
          imperative: { ty: "vzpomeň si", my: "vzpomeňme si", vy: "vzpomeňte si" }
        },
        examples: [
          { czech: "Vzpomněl jsem si na to.", russian: "Я вспомнил это." },
          { czech: "Vzpomeň si na mě!", russian: "Вспомни обо мне!" }
        ]
      },
      {
        verb: "vzpomínat si",
        translation: "вспоминать",
        description: "Несовершенный вид глагола. Обозначает повторяющееся или продолжающееся действие вспоминания. Совершенный вид: vzpomenout si.",
        aspect: "несовершенный",
        reflexive: true,
        reflexiveParticle: "si",
        aspectPair: "vzpomenout si (вспомнить)",
        conjugation: {
          present: { ja: "vzpomínám si", ty: "vzpomínáš si", on_ona_ono: "vzpomíná si", my: "vzpomínáme si", vy: "vzpomínáte si", oni_ony_ona: "vzpomínají si" },
          past_m: { ja: "vzpomínal jsem si", ty: "vzpomínal jsi si", on: "vzpomínal si", my: "vzpomínali jsme si", vy: "vzpomínali jste si", oni: "vzpomínali si" },
          past_f: { ja: "vzpomínala jsem si", ty: "vzpomínala jsi si", ona: "vzpomínala si", my: "vzpomínaly jsme si", vy: "vzpomínaly jste si", ony: "vzpomínaly si" },
          future: { ja: "budu si vzpomínat", ty: "budeš si vzpomínat", on_ona_ono: "bude si vzpomínat", my: "budeme si vzpomínat", vy: "budete si vzpomínat", oni_ony_ona: "budou si vzpomínat" },
          imperative: { ty: "vzpomínej si", my: "vzpomínejme si", vy: "vzpomínejte si" }
        },
        examples: [
          { czech: "Vzpomínám si na dětství.", russian: "Я вспоминаю детство." },
          { czech: "Často si vzpomínám na Prahu.", russian: "Я часто вспоминаю Прагу." }
        ]
      },
      {
        verb: "zapamatovat si",
        translation: "запомнить",
        description: "Совершенный вид глагола. Обозначает однократное действие запоминания. Несовершенный вид: pamatovat si.",
        aspect: "совершенный",
        reflexive: true,
        reflexiveParticle: "si",
        aspectPair: "pamatovat si (помнить)",
        conjugation: {
          past_m: { ja: "zapamatoval jsem si", ty: "zapamatoval jsi si", on: "zapamatoval si", my: "zapamatovali jsme si", vy: "zapamatovali jste si", oni: "zapamatovali si" },
          past_f: { ja: "zapamatovala jsem si", ty: "zapamatovala jsi si", ona: "zapamatovala si", my: "zapamatovaly jsme si", vy: "zapamatovaly jste si", ony: "zapamatovaly si" },
          future: { ja: "zapamatuji si", ty: "zapamatuješ si", on_ona_ono: "zapamatuje si", my: "zapamatujeme si", vy: "zapamatujete si", oni_ony_ona: "zapamatují si" },
          imperative: { ty: "zapamatuj si", my: "zapamatujme si", vy: "zapamatujte si" }
        },
        examples: [
          { czech: "Zapamatuj si to!", russian: "Запомни это!" },
          { czech: "Zapamatoval jsem si jeho jméno.", russian: "Я запомнил его имя." }
        ]
      },
      {
        verb: "umět",
        translation: "уметь",
        description: "Глагол 2-го спряжения. Обозначает умение, навык, способность что-то делать. Ср. znát (знать кого-то/что-то), vědět (знать факт).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "",
        conjugation: {
          present: { ja: "umím", ty: "umíš", on_ona_ono: "umí", my: "umíme", vy: "umíte", oni_ony_ona: "umí" },
          past_m: { ja: "uměl jsem", ty: "uměl jsi", on: "uměl", my: "uměli jsme", vy: "uměli jste", oni: "uměli" },
          past_f: { ja: "uměla jsem", ty: "uměla jsi", ona: "uměla", my: "uměly jsme", vy: "uměly jste", ony: "uměly" },
          future: { ja: "budu umět", ty: "budeš umět", on_ona_ono: "bude umět", my: "budeme umět", vy: "budete umět", oni_ony_ona: "budou umět" },
          imperative: { ty: "uměj", my: "umějme", vy: "umějte" }
        },
        examples: [
          { czech: "Umím česky.", russian: "Я умею говорить по-чешски." },
          { czech: "Umíš plavat?", russian: "Ты умеешь плавать?" },
          { czech: "Neumím vařit.", russian: "Я не умею готовить." }
        ]
      },
      {
        verb: "zvykat si",
        translation: "привыкать",
        description: "Несовершенный вид глагола с частицей si. Обозначает процесс привыкания. Совершенный вид: zvyknout si.",
        aspect: "несовершенный",
        reflexive: true,
        reflexiveParticle: "si",
        aspectPair: "zvyknout si (привыкнуть)",
        conjugation: {
          present: { ja: "zvykám si", ty: "zvykáš si", on_ona_ono: "zvyká si", my: "zvykáme si", vy: "zvykáte si", oni_ony_ona: "zvykají si" },
          past_m: { ja: "zvykal jsem si", ty: "zvykal jsi si", on: "zvykal si", my: "zvykali jsme si", vy: "zvykali jste si", oni: "zvykali si" },
          past_f: { ja: "zvykala jsem si", ty: "zvykala jsi si", ona: "zvykala si", my: "zvykaly jsme si", vy: "zvykaly jste si", ony: "zvykaly si" },
          future: { ja: "budu si zvykat", ty: "budeš si zvykat", on_ona_ono: "bude si zvykat", my: "budeme si zvykat", vy: "budete si zvykat", oni_ony_ona: "budou si zvykat" },
          imperative: { ty: "zvykej si", my: "zvykejme si", vy: "zvykejte si" }
        },
        examples: [
          { czech: "Zvykám si na nové město.", russian: "Я привыкаю к новому городу." },
          { czech: "Těžko si zvykám na zimu.", russian: "Мне тяжело привыкать к зиме." }
        ]
      },
      {
        verb: "zvyknout si",
        translation: "привыкнуть",
        description: "Совершенный вид глагола с частицей si. Обозначает однократное завершённое действие привыкания. Несовершенный вид: zvykat si.",
        aspect: "совершенный",
        reflexive: true,
        reflexiveParticle: "si",
        aspectPair: "zvykat si (привыкать)",
        conjugation: {
          past_m: { ja: "zvykl jsem si", ty: "zvykl jsi si", on: "zvykl si", my: "zvykli jsme si", vy: "zvykli jste si", oni: "zvykli si" },
          past_f: { ja: "zvykla jsem si", ty: "zvykla jsi si", ona: "zvykla si", my: "zvykly jsme si", vy: "zvykly jste si", ony: "zvykly si" },
          future: { ja: "zvyknu si", ty: "zvykneš si", on_ona_ono: "zvykne si", my: "zvykneme si", vy: "zvyknete si", oni_ony_ona: "zvyknou si" },
          imperative: { ty: "zvykni si", my: "zvykněme si", vy: "zvykněte si" }
        },
        examples: [
          { czech: "Zvykl jsem si na to.", russian: "Я привык к этому." },
          { czech: "Brzy si zvykneš.", russian: "Скоро привыкнешь." }
        ]
      },
      {
        verb: "hledat",
        translation: "искать",
        description: "Глагол 1-го спряжения. Обозначает процесс поиска. Совершенный вид: najít.",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "najít (найти)",
        conjugation: {
          present: { ja: "hledám", ty: "hledáš", on_ona_ono: "hledá", my: "hledáme", vy: "hledáte", oni_ony_ona: "hledají" },
          past_m: { ja: "hledal jsem", ty: "hledal jsi", on: "hledal", my: "hledali jsme", vy: "hledali jste", oni: "hledali" },
          past_f: { ja: "hledala jsem", ty: "hledala jsi", ona: "hledala", my: "hledaly jsme", vy: "hledaly jste", ony: "hledaly" },
          future: { ja: "budu hledat", ty: "budeš hledat", on_ona_ono: "bude hledat", my: "budeme hledat", vy: "budete hledat", oni_ony_ona: "budou hledat" },
          imperative: { ty: "hledej", my: "hledejme", vy: "hledejte" }
        },
        examples: [
          { czech: "Hledám klíče.", russian: "Я ищу ключи." },
          { czech: "Co hledáš?", russian: "Что ты ищешь?" }
        ]
      },
      {
        verb: "najít",
        translation: "найти",
        description: "Совершенный вид глагола. Обозначает однократное действие нахождения. Несовершенный вид: hledat.",
        aspect: "совершенный",
        reflexive: false,
        aspectPair: "hledat (искать)",
        conjugation: {
          past_m: { ja: "našel jsem", ty: "našel jsi", on: "našel", my: "našli jsme", vy: "našli jste", oni: "našli" },
          past_f: { ja: "našla jsem", ty: "našla jsi", ona: "našla", my: "našly jsme", vy: "našly jste", ony: "našly" },
          future: { ja: "najdu", ty: "najdeš", on_ona_ono: "najde", my: "najdeme", vy: "najdete", oni_ony_ona: "najdou" },
          imperative: { ty: "najdi", my: "najděme", vy: "najděte" }
        },
        examples: [
          { czech: "Našel jsem klíče.", russian: "Я нашёл ключи." },
          { czech: "Najdeš to snadno.", russian: "Ты это легко найдёшь." }
        ]
      },
      {
        verb: "přemýšlet",
        translation: "размышлять",
        description: "Глагол 2-го спряжения. Обозначает глубокое размышление, обдумывание. Часто используется с предлогом o + lokál.",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "",
        conjugation: {
          present: { ja: "přemýšlím", ty: "přemýšlíš", on_ona_ono: "přemýšlí", my: "přemýšlíme", vy: "přemýšlíte", oni_ony_ona: "přemýšlí" },
          past_m: { ja: "přemýšlel jsem", ty: "přemýšlel jsi", on: "přemýšlel", my: "přemýšleli jsme", vy: "přemýšleli jste", oni: "přemýšleli" },
          past_f: { ja: "přemýšlela jsem", ty: "přemýšlela jsi", ona: "přemýšlela", my: "přemýšlely jsme", vy: "přemýšlely jste", ony: "přemýšlely" },
          future: { ja: "budu přemýšlet", ty: "budeš přemýšlet", on_ona_ono: "bude přemýšlet", my: "budeme přemýšlet", vy: "budete přemýšlet", oni_ony_ona: "budou přemýšlet" },
          imperative: { ty: "přemýšlej", my: "přemýšlejme", vy: "přemýšlejte" }
        },
        examples: [
          { czech: "Přemýšlím o tom.", russian: "Я размышляю об этом." },
          { czech: "Přemýšlej o budoucnosti.", russian: "Подумай о будущем." }
        ]
      },
      {
        verb: "rozumět",
        translation: "понимать",
        description: "Глагол 2-го спряжения. Обозначает понимание. Требует дательный падеж (dativ): rozumět čemu/komu.",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "porozumět (понять)",
        conjugation: {
          present: { ja: "rozumím", ty: "rozumíš", on_ona_ono: "rozumí", my: "rozumíme", vy: "rozumíte", oni_ony_ona: "rozumí" },
          past_m: { ja: "rozuměl jsem", ty: "rozuměl jsi", on: "rozuměl", my: "rozuměli jsme", vy: "rozuměli jste", oni: "rozuměli" },
          past_f: { ja: "rozuměla jsem", ty: "rozuměla jsi", ona: "rozuměla", my: "rozuměly jsme", vy: "rozuměly jste", ony: "rozuměly" },
          future: { ja: "budu rozumět", ty: "budeš rozumět", on_ona_ono: "bude rozumět", my: "budeme rozumět", vy: "budete rozumět", oni_ony_ona: "budou rozumět" },
          imperative: { ty: "rozuměj", my: "rozumějme", vy: "rozumějte" }
        },
        examples: [
          { czech: "Rozumím česky.", russian: "Я понимаю по-чешски." },
          { czech: "Nerozumím tomu.", russian: "Я этого не понимаю." }
        ]
      },
      {
        verb: "dívat se",
        translation: "смотреть",
        description: "Возвратный глагол с частицей se. Обозначает целенаправленное смотрение. Используется с предлогом na + akuzativ.",
        aspect: "несовершенный",
        reflexive: true,
        reflexiveParticle: "se",
        aspectPair: "podívat se (посмотреть)",
        conjugation: {
          present: { ja: "dívám se", ty: "díváš se", on_ona_ono: "dívá se", my: "díváme se", vy: "díváte se", oni_ony_ona: "dívají se" },
          past_m: { ja: "díval jsem se", ty: "díval jsi se", on: "díval se", my: "dívali jsme se", vy: "dívali jste se", oni: "dívali se" },
          past_f: { ja: "dívala jsem se", ty: "dívala jsi se", ona: "dívala se", my: "dívaly jsme se", vy: "dívaly jste se", ony: "dívaly se" },
          future: { ja: "budu se dívat", ty: "budeš se dívat", on_ona_ono: "bude se dívat", my: "budeme se dívat", vy: "budete se dívat", oni_ony_ona: "budou se dívat" },
          imperative: { ty: "dívej se", my: "dívejme se", vy: "dívejte se" }
        },
        examples: [
          { czech: "Dívám se na televizi.", russian: "Я смотрю телевизор." },
          { czech: "Na co se díváš?", russian: "На что ты смотришь?" }
        ]
      },
      {
        verb: "koukat se",
        translation: "глядеть, смотреть (разг.)",
        description: "Возвратный глагол с частицей se. Разговорный синоним dívat se. Используется с предлогом na + akuzativ.",
        aspect: "несовершенный",
        reflexive: true,
        reflexiveParticle: "se",
        aspectPair: "kouknout se (глянуть)",
        conjugation: {
          present: { ja: "koukám se", ty: "koukáš se", on_ona_ono: "kouká se", my: "koukáme se", vy: "koukáte se", oni_ony_ona: "koukají se" },
          past_m: { ja: "koukal jsem se", ty: "koukal jsi se", on: "koukal se", my: "koukali jsme se", vy: "koukali jste se", oni: "koukali se" },
          past_f: { ja: "koukala jsem se", ty: "koukala jsi se", ona: "koukala se", my: "koukaly jsme se", vy: "koukaly jste se", ony: "koukaly se" },
          future: { ja: "budu se koukat", ty: "budeš se koukat", on_ona_ono: "bude se koukat", my: "budeme se koukat", vy: "budete se koukat", oni_ony_ona: "budou se koukat" },
          imperative: { ty: "koukej se", my: "koukejme se", vy: "koukejte se" }
        },
        examples: [
          { czech: "Koukám se na film.", russian: "Я смотрю фильм." },
          { czech: "Koukej se na to!", russian: "Посмотри на это!" }
        ]
      },
      {
        verb: "slyšet",
        translation: "слышать",
        description: "Глагол 2-го спряжения. Обозначает восприятие звука. Ср. poslouchat (слушать — целенаправленно).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "uslyšet (услышать)",
        conjugation: {
          present: { ja: "slyším", ty: "slyšíš", on_ona_ono: "slyší", my: "slyšíme", vy: "slyšíte", oni_ony_ona: "slyší" },
          past_m: { ja: "slyšel jsem", ty: "slyšel jsi", on: "slyšel", my: "slyšeli jsme", vy: "slyšeli jste", oni: "slyšeli" },
          past_f: { ja: "slyšela jsem", ty: "slyšela jsi", ona: "slyšela", my: "slyšely jsme", vy: "slyšely jste", ony: "slyšely" },
          future: { ja: "budu slyšet", ty: "budeš slyšet", on_ona_ono: "bude slyšet", my: "budeme slyšet", vy: "budete slyšet", oni_ony_ona: "budou slyšet" },
          imperative: { ty: "slyš", my: "slyšme", vy: "slyšte" }
        },
        examples: [
          { czech: "Slyším hudbu.", russian: "Я слышу музыку." },
          { czech: "Neslyšíš mě?", russian: "Ты меня не слышишь?" }
        ]
      },
      {
        verb: "poslouchat",
        translation: "слушать",
        description: "Глагол 1-го спряжения. Обозначает целенаправленное слушание. Ср. slyšet (слышать — восприятие).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "poslechnout (послушать)",
        conjugation: {
          present: { ja: "poslouchám", ty: "posloucháš", on_ona_ono: "poslouchá", my: "posloucháme", vy: "posloucháte", oni_ony_ona: "poslouchají" },
          past_m: { ja: "poslouchal jsem", ty: "poslouchal jsi", on: "poslouchal", my: "poslouchali jsme", vy: "poslouchali jste", oni: "poslouchali" },
          past_f: { ja: "poslouchala jsem", ty: "poslouchala jsi", ona: "poslouchala", my: "poslouchaly jsme", vy: "poslouchaly jste", ony: "poslouchaly" },
          future: { ja: "budu poslouchat", ty: "budeš poslouchat", on_ona_ono: "bude poslouchat", my: "budeme poslouchat", vy: "budete poslouchat", oni_ony_ona: "budou poslouchat" },
          imperative: { ty: "poslouchej", my: "poslouchejme", vy: "poslouchejte" }
        },
        examples: [
          { czech: "Poslouchám rádio.", russian: "Я слушаю радио." },
          { czech: "Poslouchej mě!", russian: "Слушай меня!" }
        ]
      },
      {
        verb: "moci/moct",
        translation: "мочь",
        description: "Неправильный глагол. Один из самых частых глаголов. Выражает возможность, способность, разрешение. Используется с инфинитивом: Mohu jít? (Могу я идти?). Имеет две формы инфинитива: moci (книжн.) и moct (разг.).",
        aspect: "несовершенный",
        reflexive: false,
        aspectPair: "",
        conjugation: {
          present: { ja: "mohu/můžu", ty: "můžeš", on_ona_ono: "může", my: "můžeme", vy: "můžete", oni_ony_ona: "mohou/můžou" },
          past_m: { ja: "mohl jsem", ty: "mohl jsi", on: "mohl", my: "mohli jsme", vy: "mohli jste", oni: "mohli" },
          past_f: { ja: "mohla jsem", ty: "mohla jsi", ona: "mohla", my: "mohly jsme", vy: "mohly jste", ony: "mohly" },
          future: { ja: "budu moci", ty: "budeš moci", on_ona_ono: "bude moci", my: "budeme moci", vy: "budete moci", oni_ony_ona: "budou moci" },
          imperative: { ty: "—", my: "—", vy: "—" }
        },
        examples: [
          { czech: "Můžeš mi pomoci?", russian: "Ты можешь мне помочь?" },
          { czech: "Mohu si sednout?", russian: "Могу я сесть?" },
          { czech: "Nemůžu přijít zítra.", russian: "Я не могу прийти завтра." },
          { czech: "Mohl byste mi říct...?", russian: "Вы бы могли мне сказать...?" }
        ]
      },
      {
        verb: "pomoci/pomoct",
        translation: "помочь",
        description: "Совершенный вид глагола помогать. Неправильное спряжение (как moci). Несовершенный вид: pomáhat. Управление: pomoci + dativ (кому) + s + instrumentál (с чем).",
        aspect: "совершенный",
        reflexive: false,
        aspectPair: "pomáhat (помогать)",
        conjugation: {
          present: { ja: "pomůžu", ty: "pomůžeš", on_ona_ono: "pomůže", my: "pomůžeme", vy: "pomůžete", oni_ony_ona: "pomůžou" },
          past_m: { ja: "pomohl jsem", ty: "pomohl jsi", on: "pomohl", my: "pomohli jsme", vy: "pomohli jste", oni: "pomohli" },
          past_f: { ja: "pomohla jsem", ty: "pomohla jsi", ona: "pomohla", my: "pomohly jsme", vy: "pomohly jste", ony: "pomohly" },
          imperative: { ty: "pomoz", my: "pomozme", vy: "pomozte" }
        },
        examples: [
          { czech: "Pomůžu ti s tím.", russian: "Я тебе с этим помогу." },
          { czech: "Pomohl mi s úkolem.", russian: "Он мне помог с заданием." },
          { czech: "Pomozte mi, prosím!", russian: "Помогите мне, пожалуйста!" },
          { czech: "Pomůžete mi nést tašky?", russian: "Вы мне поможете нести сумки?" }
        ]
      }
    ],

    verbNotes: [
      {
        id: "conjugation_classes",
        title: "Классы спряжения чешских глаголов",
        description: "Чешские глаголы делятся на 5 классов по окончанию в 3-м лице ед.ч. настоящего времени. Зная класс, можно проспрягать любой глагол.",
        sections: [
          {
            subtitle: "1-й класс: -e (nese, bere, maže, peče, umře)",
            explanation: "Глаголы с окончанием -e в 3-м лице. Подклассы: nést (nese), brát (bere), mazat (maže), péct (peče), umřít (umře). Это самый разнообразный класс.",
            examples: [
              { czech: "nést: nesu, neseš, nese, neseme, nesete, nesou", russian: "нести: несу, несёшь, несёт..." },
              { czech: "brát: beru, bereš, bere, bereme, berete, berou", russian: "брать: беру, берёшь, берёт..." },
              { czech: "psát: píšu, píšeš, píše, píšeme, píšete, píšou", russian: "писать: пишу, пишешь, пишет..." },
              { czech: "číst: čtu, čteš, čte, čteme, čtete, čtou", russian: "читать: читаю, читаешь, читает..." },
              { czech: "moci: mohu, můžeš, může, můžeme, můžete, mohou", russian: "мочь: могу, можешь, может..." },
              { czech: "jít: jdu, jdeš, jde, jdeme, jdete, jdou", russian: "идти: иду, идёшь, идёт..." }
            ]
          },
          {
            subtitle: "2-й класс: -ne (tiskne, mine, začne)",
            explanation: "Глаголы с окончанием -ne в 3-м лице. Часто совершенные глаголы с приставками.",
            examples: [
              { czech: "tisknout: tisknu, tiskneš, tiskne, tiskneme, tisknete, tisknou", russian: "печатать/жать: жму, жмёшь, жмёт..." },
              { czech: "začít: začnu, začneš, začne, začneme, začnete, začnou", russian: "начать: начну, начнёшь, начнёт..." },
              { czech: "zapomenout: zapomenu, zapomeneš, zapomene...", russian: "забыть: забуду, забудешь, забудет..." },
              { czech: "vrátit se: vrátím se (но это 4-й класс!)", russian: "Внимание: не путайте -ne и -ní!" }
            ]
          },
          {
            subtitle: "3-й класс: -je (kupuje, pracuje, existuje)",
            explanation: "Глаголы с окончанием -je в 3-м лице. Самый регулярный класс. Сюда входят глаголы на -ovat.",
            examples: [
              { czech: "kupovat: kupuji/kupuju, kupuješ, kupuje, kupujeme, kupujete, kupují/kupujou", russian: "покупать: покупаю, покупаешь, покупает..." },
              { czech: "pracovat: pracuji, pracuješ, pracuje...", russian: "работать: работаю, работаешь, работает..." },
              { czech: "studovat: studuji, studuješ, studuje...", russian: "учиться: учусь, учишься, учится..." },
              { czech: "potřebovat: potřebuji, potřebuješ, potřebuje...", russian: "нуждаться: нуждаюсь, нуждаешься..." },
              { czech: "Правило: -ovat → -uji/-uju, -uješ, -uje...", russian: "Все глаголы на -ovat спрягаются одинаково!" }
            ]
          },
          {
            subtitle: "4-й класс: -í (prosí, trpí, sází)",
            explanation: "Глаголы с окончанием -í в 3-м лице. Сюда входят глаголы на -it, -ět, -et. Самый большой класс.",
            examples: [
              { czech: "mluvit: mluvím, mluvíš, mluví, mluvíme, mluvíte, mluví", russian: "говорить: говорю, говоришь, говорит..." },
              { czech: "učit: učím, učíš, učí, učíme, učíte, učí", russian: "учить: учу, учишь, учит..." },
              { czech: "rozumět: rozumím, rozumíš, rozumí...", russian: "понимать: понимаю, понимаешь, понимает..." },
              { czech: "vidět: vidím, vidíš, vidí...", russian: "видеть: вижу, видишь, видит..." },
              { czech: "Правило: -ím, -íš, -í, -íme, -íte, -í", russian: "Окончания одинаковы для всех глаголов этого класса!" }
            ]
          },
          {
            subtitle: "5-й класс: -á (dělá, volá, hledá)",
            explanation: "Глаголы с окончанием -á в 3-м лице. Сюда входят глаголы на -at (кроме -ovat). Второй по размеру класс.",
            examples: [
              { czech: "dělat: dělám, děláš, dělá, děláme, děláte, dělají", russian: "делать: делаю, делаешь, делает..." },
              { czech: "volat: volám, voláš, volá, voláme, voláte, volají", russian: "звонить: звоню, звонишь, звонит..." },
              { czech: "hledat: hledám, hledáš, hledá...", russian: "искать: ищу, ищешь, ищет..." },
              { czech: "čekat: čekám, čekáš, čeká...", russian: "ждать: жду, ждёшь, ждёт..." },
              { czech: "Правило: -ám, -áš, -á, -áme, -áte, -ají", russian: "Окончания одинаковы для всех глаголов этого класса!" }
            ]
          },
          {
            subtitle: "Как определить класс глагола",
            explanation: "Посмотрите на 3-е лицо ед.ч. (on/ona/ono): -e → 1-й класс, -ne → 2-й, -je → 3-й, -í → 4-й, -á → 5-й. Неправильные глаголы (být, jíst, moci, jít) нужно запоминать отдельно.",
            examples: [
              { czech: "on píše → 1-й класс (nese)", russian: "Окончание -e → класс 1" },
              { czech: "on začne → 2-й класс (tiskne)", russian: "Окончание -ne → класс 2" },
              { czech: "on kupuje → 3-й класс (kupuje)", russian: "Окончание -je → класс 3" },
              { czech: "on mluví → 4-й класс (prosí)", russian: "Окончание -í → класс 4" },
              { czech: "on dělá → 5-й класс (dělá)", russian: "Окончание -á → класс 5" },
              { czech: "Совет: запомните по одному глаголу-образцу для каждого класса", russian: "1-nést, 2-tisknout, 3-kupovat, 4-mluvit, 5-dělat" }
            ]
          }
        ]
      },
      {
        id: "znat_vs_vedet",
        title: "Глагол «знать»: znát vs. vědět",
        description: "В чешском языке русскому глаголу «знать» соответствуют два разных глагола: znát и vědět. Они не взаимозаменяемы.",
        sections: [
          {
            subtitle: "znát — знать, быть знакомым (+ akuzativ)",
            explanation: "Используется, когда речь идёт о знакомстве с человеком, местом, предметом — о знании через личный опыт. Требует прямое дополнение в винительном падеже (akuzativ).",
            examples: [
              { czech: "Znám toho člověka.", russian: "Я знаю этого человека (лично знаком)." },
              { czech: "Znáš tu restauraci?", russian: "Ты знаешь тот ресторан? (бывал там?)" },
              { czech: "Znám Prahu velmi dobře.", russian: "Я очень хорошо знаю Прагу." },
              { czech: "Neznám to slovo.", russian: "Я не знаю это слово (не встречал)." },
              { czech: "Znáte se?", russian: "Вы знакомы?" }
            ]
          },
          {
            subtitle: "vědět — знать (факт, информацию)",
            explanation: "Используется, когда речь идёт о знании факта, информации, ответа на вопрос. Часто используется с придаточным предложением (že, kde, kdy, jak, co, proč...). Неправильное спряжение.",
            conjugation: { ja: "vím", ty: "víš", on_ona_ono: "ví", my: "víme", vy: "víte", oni_ony_ona: "vědí" },
            examples: [
              { czech: "Vím, kde bydlíš.", russian: "Я знаю, где ты живёшь." },
              { czech: "Nevím, kolik to stojí.", russian: "Я не знаю, сколько это стоит." },
              { czech: "Víš, kdy přijede vlak?", russian: "Ты знаешь, когда приедет поезд?" },
              { czech: "To nevím.", russian: "Этого я не знаю." },
              { czech: "Věděl jsem, že přijdeš.", russian: "Я знал, что ты придёшь." }
            ]
          },
          {
            subtitle: "Как отличить: простое правило",
            explanation: "Если после «знать» можно поставить существительное/местоимение (знать кого? что?) — используйте znát. Если после «знать» идёт придаточное предложение (знать, что/где/когда/как...) — используйте vědět. Исключение: «Я знаю это» может быть и «Znám to» (знаком с этим) и «Vím to» (знаю этот факт) — зависит от контекста.",
            examples: [
              { czech: "Znám ho. (= знаком с ним)", russian: "Я его знаю." },
              { czech: "Vím o něm. (= знаю о нём информацию)", russian: "Я о нём знаю." },
              { czech: "Znám odpověď. (= встречал ответ)", russian: "Я знаю ответ." },
              { czech: "Vím, jaká je odpověď. (= знаю факт)", russian: "Я знаю, какой ответ." }
            ]
          }
        ]
      },
      {
        id: "umet_vs_znat",
        title: "umět vs. znát vs. vědět",
        description: "Три глагола, которые часто путают: umět (уметь), znát (знать — знакомство), vědět (знать — факт). Каждый имеет своё значение и употребление.",
        sections: [
          {
            subtitle: "umět — уметь (навык, способность)",
            explanation: "Используется, когда речь идёт об умении, навыке, способности что-то делать. После umět стоит инфинитив глагола. Umět = мочь благодаря навыку.",
            examples: [
              { czech: "Umím plavat.", russian: "Я умею плавать." },
              { czech: "Umíš vařit?", russian: "Ты умеешь готовить?" },
              { czech: "Neumím česky.", russian: "Я не умею говорить по-чешски." },
              { czech: "Umí hrát na kytaru.", russian: "Он умеет играть на гитаре." }
            ]
          },
          {
            subtitle: "znát — знать (знакомство, опыт + akuzativ)",
            explanation: "Используется, когда речь идёт о знакомстве с человеком, местом, предметом. Требует прямое дополнение (akuzativ). Znát = знать через личный опыт.",
            examples: [
              { czech: "Znám toho člověka.", russian: "Я знаю этого человека." },
              { czech: "Znáš Prahu?", russian: "Ты знаешь Прагу?" },
              { czech: "Neznám to slovo.", russian: "Я не знаю это слово." }
            ]
          },
          {
            subtitle: "vědět — знать (факт, информация)",
            explanation: "Используется, когда речь идёт о знании факта. Часто с придаточным предложением (že, kde, kdy, jak). Vědět = знать информацию.",
            examples: [
              { czech: "Vím, kde bydlíš.", russian: "Я знаю, где ты живёшь." },
              { czech: "Nevím, kolik to stojí.", russian: "Я не знаю, сколько это стоит." },
              { czech: "Víš, kdy přijede vlak?", russian: "Ты знаешь, когда приедет поезд?" }
            ]
          },
          {
            subtitle: "Сравнение: как выбрать правильный глагол",
            explanation: "umět + инфинитив (умение делать). znát + существительное/местоимение (знакомство). vědět + придаточное предложение (факт). Примеры сравнения:",
            examples: [
              { czech: "Umím česky. (= умею говорить)", russian: "Навык, способность." },
              { czech: "Znám češtinu. (= знаком с языком)", russian: "Знакомство, опыт." },
              { czech: "Vím, že čeština je těžká. (= знаю факт)", russian: "Знание факта." }
            ]
          }
        ]
      }
    ],

    grammarNotes: [
      {
        id: "se_si_particles",
        title: "Возвратные частицы se и si",
        description: "Возвратные частицы se и si — важная часть чешской грамматики. Они не являются самостоятельными словами, а «прикрепляются» к глаголу, меняя его значение.",
        sections: [
          {
            subtitle: "Частица se (себя — akuzativ)",
            explanation: "Частица se соответствует русскому «-ся/-сь» и обозначает, что действие направлено на самого субъекта (винительный падеж возвратного местоимения). Многие глаголы с se являются возвратными по природе и не существуют без se.",
            examples: [
              { czech: "mýt se — мыться (мыть себя)", russian: "Myji se. — Я моюсь." },
              { czech: "učit se — учиться (учить себя)", russian: "Učím se česky. — Я учу чешский." },
              { czech: "jmenovat se — называться", russian: "Jmenuji se Pavel. — Меня зовут Павел." },
              { czech: "dívat se — смотреть", russian: "Dívám se na televizi. — Я смотрю телевизор." },
              { czech: "bát se — бояться", russian: "Bojím se tmy. — Я боюсь темноты." },
              { czech: "smát se — смеяться", russian: "Směje se. — Он смеётся." },
              { czech: "líbit se — нравиться", russian: "Líbí se mi to. — Мне это нравится." }
            ]
          },
          {
            subtitle: "Частица si (себе — dativ)",
            explanation: "Частица si — это дательный падеж возвратного местоимения (себе). Используется, когда действие совершается «для себя», «себе». Часто указывает на личную выгоду или интерес субъекта.",
            examples: [
              { czech: "pamatovat si — помнить (запомнить себе)", russian: "Pamatuji si to. — Я это помню." },
              { czech: "myslet si — думать (про себя, иметь мнение)", russian: "Myslím si, že... — Я думаю (считаю), что..." },
              { czech: "koupit si — купить себе", russian: "Koupil jsem si knihu. — Я купил себе книгу." },
              { czech: "vzít si — взять себе", russian: "Vezmi si jablko. — Возьми себе яблоко." },
              { czech: "objednat si — заказать себе", russian: "Objednal jsem si kávu. — Я заказал себе кофе." },
              { czech: "přát si — желать себе", russian: "Co si přeješ? — Что ты себе желаешь?" },
              { czech: "stěžovat si — жаловаться", russian: "Stěžuje si na bolest. — Он жалуется на боль." }
            ]
          },
          {
            subtitle: "Позиция se/si в предложении",
            explanation: "Частицы se и si — энклитики (безударные слова). Они стоят на втором месте в предложении (после первого ударного слова или группы слов). В прошедшем времени порядок: глагол + jsem/jsi/... + se/si.",
            examples: [
              { czech: "Učím se česky.", russian: "se стоит после глагола (глагол на 1-м месте)" },
              { czech: "Česky se učím.", russian: "se стоит после первого слова" },
              { czech: "Včera jsem se učil.", russian: "Порядок: jsem + se (вспомогательный глагол перед se)" },
              { czech: "Učil jsem se celý den.", russian: "Порядок: jsem + se после причастия" },
              { czech: "Koupil jsem si novou knihu.", russian: "Порядок: jsem + si" },
              { czech: "Neučím se.", russian: "После отрицания: ne- + глагол + se" }
            ]
          },
          {
            subtitle: "se vs. si: как отличить",
            explanation: "Если глагол отвечает на вопрос «кого? что? (себя)» — используется se (akuzativ). Если глагол отвечает на вопрос «кому? (себе)» — используется si (dativ). Некоторые глаголы существуют в обоих вариантах с разным значением.",
            examples: [
              { czech: "учиться = učit se (se — действие на себя)", russian: "se = akuzativ (себя)" },
              { czech: "myslet (думать) vs. myslet si (считать, полагать)", russian: "si добавляет оттенок «для себя»" },
              { czech: "vzít (взять) vs. vzít si (взять себе)", russian: "si = для собственной пользы" },
              { czech: "hrát (играть) vs. hrát si (играть для удовольствия)", russian: "si = для себя, ради удовольствия" },
              { czech: "dělat (делать) vs. dělat si (делать себе, позволять себе)", russian: "Nedělej si starosti. — Не переживай." }
            ]
          },
          {
            subtitle: "Глаголы только с se",
            explanation: "Эти глаголы не существуют без частицы se. Они всегда возвратные.",
            examples: [
              { czech: "bát se", russian: "бояться" },
              { czech: "smát se", russian: "смеяться" },
              { czech: "dívat se", russian: "смотреть" },
              { czech: "ptát se", russian: "спрашивать" },
              { czech: "stát se", russian: "случиться" },
              { czech: "líbit se", russian: "нравиться" },
              { czech: "jmenovat se", russian: "называться" },
              { czech: "těšit se", russian: "радоваться" },
              { czech: "snažit se", russian: "стараться" },
              { czech: "modlit se", russian: "молиться" }
            ]
          },
          {
            subtitle: "Глаголы только с si",
            explanation: "Эти глаголы не существуют без частицы si. Они всегда употребляются с si.",
            examples: [
              { czech: "stěžovat si", russian: "жаловаться" },
              { czech: "všímat si", russian: "замечать" },
              { czech: "vážit si", russian: "ценить" }
            ]
          },
          {
            subtitle: "Глаголы, меняющие значение с se/si",
            explanation: "Эти глаголы существуют и без возвратной частицы, но при добавлении se или si их значение меняется.",
            examples: [
              { czech: "myslet (думать) vs. myslet si (считать, полагать)", russian: "si добавляет оттенок личного мнения" },
              { czech: "vzít (взять) vs. vzít si (взять себе)", russian: "si = для собственной пользы" },
              { czech: "hrát (играть) vs. hrát si (играть для удовольствия)", russian: "si = ради удовольствия" },
              { czech: "dělat (делать) vs. dělat si (позволять себе)", russian: "Nedělej si starosti. — Не переживай." }
            ]
          }
        ]
      },
      {
        id: "question_words",
        title: "Вопросительные слова",
        description: "Основные вопросительные слова чешского языка с примерами вопросов и ответов.",
        sections: [
          {
            subtitle: "Кто? Что? — Kdo? Co?",
            explanation: "Kdo — для одушевлённых (кто?). Co — для неодушевлённых (что?). Склоняются по падежам.",
            examples: [
              { czech: "Kdo to je? — To je můj bratr.", russian: "Кто это? — Это мой брат." },
              { czech: "Co to je? — To je kniha.", russian: "Что это? — Это книга." },
              { czech: "Koho hledáš? — Hledám lékaře.", russian: "Кого ищешь? — Ищу врача." },
              { czech: "Čeho se bojíš? — Bojím se tmy.", russian: "Чего боишься? — Боюсь темноты." },
              { czech: "Komu to dáš? — Dám to bratrovi.", russian: "Кому это дашь? — Дам брату." },
              { czech: "S kým jdeš? — Jdu s kamarádem.", russian: "С кем идёшь? — Иду с другом." },
              { czech: "O čem mluvíš? — Mluvím o práci.", russian: "О чём говоришь? — Говорю о работе." }
            ]
          },
          {
            subtitle: "Где? Куда? Откуда? — Kde? Kam? Odkud?",
            explanation: "Kde — где (lokál). Kam — куда (направление). Odkud — откуда (происхождение).",
            examples: [
              { czech: "Kde bydlíš? — Bydlím v Praze.", russian: "Где живёшь? — Живу в Праге." },
              { czech: "Kam jdeš? — Jdu do obchodu.", russian: "Куда идёшь? — Иду в магазин." },
              { czech: "Odkud jsi? — Jsem z Ruska.", russian: "Откуда ты? — Я из России." },
              { czech: "Kde pracuješ? — Pracuji v kanceláři.", russian: "Где работаешь? — Работаю в офисе." },
              { czech: "Kam jedeš na dovolenou? — Jedu k moři.", russian: "Куда едешь в отпуск? — Еду к морю." }
            ]
          },
          {
            subtitle: "Когда? Как долго? — Kdy? Jak dlouho?",
            explanation: "Kdy — когда. Jak dlouho — как долго. Dokdy — до когда. Od kdy — с каких пор.",
            examples: [
              { czech: "Kdy přijdeš? — Přijdu v pět hodin.", russian: "Когда придёшь? — Приду в пять часов." },
              { czech: "Jak dlouho tady bydlíš? — Dva roky.", russian: "Как долго тут живёшь? — Два года." },
              { czech: "Dokdy musím zaplatit? — Do konce měsíce.", russian: "До когда нужно заплатить? — До конца месяца." },
              { czech: "Od kdy pracuješ? — Od pondělí.", russian: "С каких пор работаешь? — С понедельника." }
            ]
          },
          {
            subtitle: "Как? Какой? Чей? — Jak? Jaký? Čí?",
            explanation: "Jak — как (наречие). Jaký/jaká/jaké — какой (прилагательное, склоняется). Čí — чей (склоняется).",
            examples: [
              { czech: "Jak se máš? — Mám se dobře.", russian: "Как дела? — Хорошо." },
              { czech: "Jaký je tvůj byt? — Velký a světlý.", russian: "Какая у тебя квартира? — Большая и светлая." },
              { czech: "Jaká je dnes teplota? — Dvacet stupňů.", russian: "Какая сегодня температура? — Двадцать градусов." },
              { czech: "Čí je to auto? — To je auto souseda.", russian: "Чья это машина? — Это машина соседа." },
              { czech: "Jak se jmenujete? — Jmenuji se Pavel.", russian: "Как вас зовут? — Меня зовут Павел." }
            ]
          },
          {
            subtitle: "Сколько? Почему? Зачем? — Kolik? Proč? Nač/Proč?",
            explanation: "Kolik — сколько (+ genitiv мн.ч.). Proč — почему/зачем. Kolikátý — который по счёту.",
            examples: [
              { czech: "Kolik to stojí? — Sto korun.", russian: "Сколько это стоит? — Сто крон." },
              { czech: "Kolik máš let? — Je mi třicet.", russian: "Сколько тебе лет? — Мне тридцать." },
              { czech: "Proč se učíš česky? — Protože žiji v Praze.", russian: "Почему учишь чешский? — Потому что живу в Праге." },
              { czech: "Kolik je hodin? — Je dvanáct hodin.", russian: "Сколько времени? — Двенадцать часов." },
              { czech: "Kolikátý je dnes? — Dnes je patnáctého.", russian: "Какое сегодня число? — Сегодня пятнадцатое." }
            ]
          },
          {
            subtitle: "Который? Каким образом? — Který? Jakým způsobem?",
            explanation: "Který/která/které — который (из нескольких, склоняется). Jakým způsobem — каким образом.",
            examples: [
              { czech: "Který autobus jede do centra? — Číslo pět.", russian: "Который автобус едет в центр? — Номер пять." },
              { czech: "Kterou knihu chceš? — Tu červenou.", russian: "Которую книгу хочешь? — Ту красную." },
              { czech: "Jakým způsobem se tam dostanu? — Metrem.", russian: "Каким образом туда доберусь? — На метро." }
            ]
          }
        ]
      },
      {
        id: "place_time",
        title: "Место, время, дни и даты",
        description: "Наречия места и времени, время суток, дни недели, месяцы, даты и временные промежутки — всё для ориентации в пространстве и времени.",
        sections: [
          {
            subtitle: "Место: где? куда? откуда?",
            explanation: "Чешские наречия места часто образуют тройки: kde (где) — kam (куда) — odkud (откуда).",
            examples: [
              { czech: "tady/zde — здесь", russian: "Jsem tady. — Я здесь." },
              { czech: "tam — там", russian: "Bydlí tam. — Он живёт там." },
              { czech: "sem — сюда", russian: "Pojď sem! — Иди сюда!" },
              { czech: "odsud/odtud — отсюда/оттуда", russian: "Jdu odsud. — Ухожу отсюда." },
              { czech: "daleko — далеко", russian: "Je to daleko? — Это далеко?" },
              { czech: "blízko — близко", russian: "Škola je blízko. — Школа близко." },
              { czech: "nahoře — наверху / dole — внизу", russian: "Byt je nahoře. — Квартира наверху." },
              { czech: "vysoko — высоко / nízko — низко", russian: "Letadlo letí vysoko. — Самолёт летит высоко." },
              { czech: "hluboko — глубоко", russian: "Studna je hluboko. — Колодец глубокий." },
              { czech: "vpředu — впереди / vzadu — сзади", russian: "Auto je vpředu. — Машина впереди." },
              { czech: "vlevo — слева / vpravo — справа", russian: "Pošta je vpravo. — Почта справа." },
              { czech: "venku — снаружи / uvnitř — внутри", russian: "Děti jsou venku. — Дети на улице." },
              { czech: "všude — везде / nikde — нигде", russian: "Nikde ho nevidím. — Нигде его не вижу." }
            ]
          },
          {
            subtitle: "Указательные слова: этот, тот, вон тот",
            explanation: "ten/ta/to — тот/та/то (или этот/эта/это). tenhle/tahle/tohle — вот этот/эта/это (ближе). tamten/tamta/tamto — вон тот/та/то (дальше). Склоняются по падежам.",
            examples: [
              { czech: "ten — тот, этот (м.р.)", russian: "Ten dům je starý. — Тот дом старый." },
              { czech: "ta — та, эта (ж.р.)", russian: "Ta žena je moje sestra. — Та женщина — моя сестра." },
              { czech: "to — то, это (ср.р.)", russian: "To je moje auto. — Это моя машина." },
              { czech: "ti/ty/ta — те, эти (мн.ч.)", russian: "Ti lidé jsou turisté. — Те люди — туристы." },
              { czech: "tenhle/tahle/tohle — вот этот/эта/это", russian: "Tenhle dům je nový. — Вот этот дом новый." },
              { czech: "tamten/tamta/tamto — вон тот/та/то", russian: "Tamten obchod je levnější. — Вон тот магазин дешевле." },
              { czech: "tady ten — вот этот (с указанием)", russian: "Chci tady ten svetr. — Хочу вот этот свитер." },
              { czech: "tam ten — вон тот (с указанием)", russian: "Vidíš tam ten dům? — Видишь вон тот дом?" }
            ]
          },
          {
            subtitle: "Пространственные предлоги и наречия: над, под, за, перед",
            explanation: "nad (над) + instrumentál, pod (под) + instrumentál, za (за) + instrumentál (где?) / akuzativ (куда?), před (перед) + instrumentál, vedle (рядом), mezi (между). Наречия: shora/svrchu (сверху), zdola/zespodu (снизу), zepředu (спереди), zezadu (сзади), zboku/ze strany (сбоку).",
            examples: [
              { czech: "nad — над", russian: "Lampa visí nad stolem. — Лампа висит над столом." },
              { czech: "pod — под", russian: "Kočka je pod stolem. — Кошка под столом." },
              { czech: "za — за (позади)", russian: "Za domem je zahrada. — За домом сад." },
              { czech: "před — перед", russian: "Před školou čekám na autobus. — Перед школой жду автобус." },
              { czech: "vedle — рядом", russian: "Sedím vedle kamaráda. — Сижу рядом с другом." },
              { czech: "mezi — между", russian: "Park je mezi domy. — Парк между домами." },
              { czech: "svrchu/shora — сверху", russian: "Slyším hluk shora. — Слышу шум сверху." },
              { czech: "zdola/zespodu — снизу", russian: "Zdola je slyšet hudbu. — Снизу слышна музыка." },
              { czech: "zepředu — спереди", russian: "Zepředu vypadá dům hezky. — Спереди дом выглядит красиво." },
              { czech: "zezadu — сзади", russian: "Zezadu je vchod do zahrady. — Сзади вход в сад." },
              { czech: "zboku/ze strany — сбоку", russian: "Zboku je malé okno. — Сбоку маленькое окно." }
            ]
          },
          {
            subtitle: "Наречия времени: когда?",
            explanation: "Наречия времени помогают ориентироваться в прошлом, настоящем и будущем.",
            examples: [
              { czech: "teď/nyní — сейчас", russian: "Teď pracuji. — Сейчас работаю." },
              { czech: "dnes — сегодня / zítra — завтра / včera — вчера", russian: "Dnes je pondělí. — Сегодня понедельник." },
              { czech: "pozítří — послезавтра / předevčírem — позавчера", russian: "Pozítří jedu do Brna. — Послезавтра еду в Брно." },
              { czech: "brzy — скоро / pozdě — поздно", russian: "Brzy přijde. — Скоро придёт." },
              { czech: "dávno — давно / nedávno — недавно", russian: "To bylo dávno. — Это было давно." },
              { czech: "vždy/vždycky — всегда / nikdy — никогда", russian: "Nikdy jsem tam nebyl. — Никогда там не был." },
              { czech: "někdy — иногда / často — часто / zřídka — редко", russian: "Často čtu knihy. — Часто читаю книги." },
              { czech: "hned — сразу / potom/pak — потом", russian: "Přijdu hned. — Приду сразу." },
              { czech: "předtím — до этого / zatím — пока", russian: "Zatím se nic nestalo. — Пока ничего не случилось." }
            ]
          },
          {
            subtitle: "Время суток",
            explanation: "ráno (утро), dopoledne (до полудня), poledne (полдень), odpoledne (после полудня), večer (вечер), noc (ночь), půlnoc (полночь), úsvit/svítání (рассвет), soumrak (сумерки), západ slunce (закат), východ slunce (восход).",
            examples: [
              { czech: "ráno — утро", russian: "Ráno vstávám v šest. — Утром встаю в шесть." },
              { czech: "dopoledne — до полудня", russian: "Dopoledne pracuji. — До обеда работаю." },
              { czech: "poledne — полдень", russian: "V poledne jdu na oběd. — В полдень иду на обед." },
              { czech: "odpoledne — после полудня", russian: "Odpoledne mám volno. — После обеда у меня свободно." },
              { czech: "večer — вечер", russian: "Večer se dívám na televizi. — Вечером смотрю телевизор." },
              { czech: "noc — ночь", russian: "V noci je ticho. — Ночью тихо." },
              { czech: "půlnoc — полночь", russian: "Je půlnoc. — Полночь." },
              { czech: "úsvit/svítání — рассвет", russian: "Vstali jsme za úsvitu. — Мы встали на рассвете." },
              { czech: "soumrak — сумерки", russian: "Za soumraku je krásně. — В сумерках красиво." },
              { czech: "západ slunce — закат", russian: "Západ slunce je v osm. — Закат в восемь." },
              { czech: "východ slunce — восход", russian: "Východ slunce je v pět ráno. — Восход в пять утра." }
            ]
          },
          {
            subtitle: "Который час? (точное время)",
            explanation: "Kolik je hodin? Формальный способ: číslo + hodin. Разговорный: půl (половина), čtvrt (четверть), tři čtvrtě (без четверти). Для минут: osm hodin dvacet pět minut (8:25).",
            examples: [
              { czech: "Je jedna hodina. (1:00)", russian: "Час." },
              { czech: "Jsou tři hodiny. (3:00)", russian: "Три часа." },
              { czech: "Je osm hodin dvacet pět minut. (8:25)", russian: "Восемь часов двадцать пять минут." },
              { czech: "Je čtvrt na pět. (16:15 / 4:15)", russian: "Четверть пятого." },
              { czech: "Je půl sedmé. (18:30 / 6:30)", russian: "Половина седьмого." },
              { czech: "Je tři čtvrtě na jedenáct. (22:45 / 10:45)", russian: "Без четверти одиннадцать." },
              { czech: "Je za pět minut půlnoc. (23:55)", russian: "Без пяти минут полночь." },
              { czech: "Je pět minut po půlnoci. (0:05)", russian: "Пять минут после полуночи." }
            ]
          },
          {
            subtitle: "Временные промежутки: от... до...",
            explanation: "Od + genitiv ... do + genitiv — с/от ... до. Od rána do večera — с утра до вечера. Od pondělí do pátku — с понедельника по пятницу. Začínaje + instrumentál — начиная с.",
            examples: [
              { czech: "od rána do večera", russian: "с утра до вечера" },
              { czech: "od oběda do večera", russian: "с обеда до вечера" },
              { czech: "od západu do východu slunce", russian: "от заката до рассвета" },
              { czech: "od pondělí do pátku", russian: "с понедельника по пятницу" },
              { czech: "od prvního do patnáctého března", russian: "с первого по пятнадцатое марта" },
              { czech: "od osmi do pěti hodin", russian: "с восьми до пяти часов" },
              { czech: "začínaje zítřkem", russian: "начиная с завтрашнего дня" },
              { czech: "od příštího týdne", russian: "с следующей недели" }
            ]
          },
          {
            subtitle: "Дни недели",
            explanation: "pondělí (понедельник), úterý (вторник), středa (среда), čtvrtek (четверг), pátek (пятница), sobota (суббота), neděle (воскресенье). С предлогом v/ve + akuzativ.",
            examples: [
              { czech: "V pondělí jdu do práce.", russian: "В понедельник иду на работу." },
              { czech: "V úterý mám kurz češtiny.", russian: "Во вторник у меня курс чешского." },
              { czech: "Ve středu jdeme do kina.", russian: "В среду идём в кино." },
              { czech: "Ve čtvrtek mám schůzku.", russian: "В четверг у меня встреча." },
              { czech: "V pátek jedeme na výlet.", russian: "В пятницу едем на экскурсию." },
              { czech: "V sobotu odpočívám.", russian: "В субботу отдыхаю." },
              { czech: "V neděli navštívím rodiče.", russian: "В воскресенье навещу родителей." }
            ]
          },
          {
            subtitle: "Месяцы",
            explanation: "leden (январь), únor (февраль), březen (март), duben (апрель), květen (май), červen (июнь), červenec (июль), srpen (август), září (сентябрь), říjen (октябрь), listopad (ноябрь), prosinec (декабрь). С предлогом v + lokál.",
            examples: [
              { czech: "V lednu je zima.", russian: "В январе холодно." },
              { czech: "V březnu začíná jaro.", russian: "В марте начинается весна." },
              { czech: "V květnu kvetou stromy.", russian: "В мае цветут деревья." },
              { czech: "V červenci jedu na dovolenou.", russian: "В июле еду в отпуск." },
              { czech: "V září začíná škola.", russian: "В сентябре начинается школа." },
              { czech: "V prosinci slavíme Vánoce.", russian: "В декабре празднуем Рождество." }
            ]
          },
          {
            subtitle: "Времена года",
            explanation: "jaro — весна (na jaře), léto — лето (v létě), podzim — осень (na podzim), zima — зима (v zimě). Предлоги различаются!",
            examples: [
              { czech: "Na jaře kvetou květiny.", russian: "Весной цветут цветы." },
              { czech: "V létě jezdíme k moři.", russian: "Летом ездим к морю." },
              { czech: "Na podzim padá listí.", russian: "Осенью падают листья." },
              { czech: "V zimě sněží.", russian: "Зимой идёт снег." }
            ]
          }
        ]
      },
      {
        id: "numbers",
        title: "Числительные (количественные и порядковые)",
        description: "Количественные числительные (один, два, три...) и порядковые числительные (первый, второй, третий...) — основа для выражения количества, дат, времени и адресов.",
        sections: [
          {
            subtitle: "Количественные: числа 0-20",
            explanation: "nula (0), jeden/jedna/jedno (1), dva/dvě (2), tři (3), čtyři (4), pět (5), šest (6), sedm (7), osm (8), devět (9), deset (10), jedenáct (11), dvanáct (12), třináct (13), čtrnáct (14), patnáct (15), šestnáct (16), sedmnáct (17), osmnáct (18), devatenáct (19), dvacet (20).",
            examples: [
              { czech: "Mám jednoho bratra a dvě sestry.", russian: "У меня один брат и две сестры." },
              { czech: "Jsou tři hodiny.", russian: "Три часа." },
              { czech: "Koupil jsem pět jablek.", russian: "Купил пять яблок." },
              { czech: "Je mi dvacet let.", russian: "Мне двадцать лет." },
              { czech: "V třídě je patnáct studentů.", russian: "В классе пятнадцать студентов." },
              { czech: "Čekám deset minut.", russian: "Жду десять минут." }
            ]
          },
          {
            subtitle: "Количественные: десятки, сотни, тысячи",
            explanation: "třicet (30), čtyřicet (40), padesát (50), šedesát (60), sedmdesát (70), osmdesát (80), devadesát (90), sto (100), dvě stě (200), tři sta (300), čtyři sta (400), pět set (500), tisíc (1000).",
            examples: [
              { czech: "Stojí to třicet korun.", russian: "Это стоит тридцать крон." },
              { czech: "Bydlím tady padesát let.", russian: "Живу здесь пятьдесят лет." },
              { czech: "Má sto korun.", russian: "У него сто крон." },
              { czech: "Kniha stojí dvě stě padesát korun.", russian: "Книга стоит двести пятьдесят крон." },
              { czech: "V městě žije pět set tisíc lidí.", russian: "В городе живёт пятьсот тысяч человек." },
              { czech: "Do Brna je dvě stě kilometrů.", russian: "До Брно двести километров." }
            ]
          },
          {
            subtitle: "Количественные + существительные",
            explanation: "1: nominativ ед.ч. (jeden student). 2-4: nominativ мн.ч. (dva studenti, tři ženy). 5+: genitiv мн.ч. (pět studentů, deset žen). Это ключевое правило чешской грамматики.",
            examples: [
              { czech: "jeden student, jedna žena, jedno dítě", russian: "один студент, одна женщина, одно дитя" },
              { czech: "dva studenti, dvě ženy, dvě města", russian: "два студента, две женщины, два города" },
              { czech: "tři bratři, čtyři sestry", russian: "три брата, четыре сестры" },
              { czech: "pět studentů, šest žen, sedm dětí", russian: "пять студентов, шесть женщин, семь детей" },
              { czech: "deset lidí, dvacet korun", russian: "десять человек, двадцать крон" },
              { czech: "Mám dva bratry a pět sester.", russian: "У меня два брата и пять сестёр." }
            ]
          },
          {
            subtitle: "Порядковые: 1-й — 10-й",
            explanation: "1-й — první (jarní vzor), 2-й — druhý (tvrdý vzor), 3-й — třetí (jarní vzor). Остальные по tvrdý vzor: čtvrtý, pátý, šestý, sedmý, osmý, devátý, desátý.",
            examples: [
              { czech: "první — первый", russian: "První lekce je lehká. — Первый урок лёгкий." },
              { czech: "druhý — второй", russian: "Bydlím ve druhém patře. — Живу на втором этаже." },
              { czech: "třetí — третий", russian: "Třetí dveře vlevo. — Третья дверь слева." },
              { czech: "čtvrtý — четвёртый", russian: "Čtvrtý den v Praze. — Четвёртый день в Праге." },
              { czech: "pátý — пятый", russian: "Pátá otázka je těžká. — Пятый вопрос трудный." },
              { czech: "šestý — шестой", russian: "Šestý měsíc je červen. — Шестой месяц — июнь." },
              { czech: "sedmý — седьмой", russian: "Sedmý den odpočívám. — На седьмой день отдыхаю." },
              { czech: "osmý — восьмой", russian: "Osmá hodina ráno. — Восемь часов утра." },
              { czech: "devátý — девятый", russian: "Devátý pokus se podařil. — Девятая попытка удалась." },
              { czech: "desátý — десятый", russian: "Desáté výročí. — Десятая годовщина." }
            ]
          },
          {
            subtitle: "Числительные 11-й — 20-й и далее",
            explanation: "11-й — jedenáctý, 12-й — dvanáctý, 20-й — dvacátý, 30-й — třicátý, 100-й — stý, 1000-й — tisící. Все склоняются по tvrdý vzor (кроме třetí и tisící — jarní vzor).",
            examples: [
              { czech: "jedenáctý — одиннадцатый", russian: "Jedenáctý autobus. — Одиннадцатый автобус." },
              { czech: "dvanáctý — двенадцатый", russian: "Dvanáctý měsíc je prosinec. — Двенадцатый месяц — декабрь." },
              { czech: "dvacátý — двадцатый", russian: "Dvacáté století. — Двадцатый век." },
              { czech: "třicátý — тридцатый", russian: "Třicátého června. — Тридцатого июня." },
              { czech: "padesátý — пятидесятый", russian: "Padesáté narozeniny. — Пятидесятый день рождения." },
              { czech: "stý — сотый", russian: "Stý zákazník. — Сотый покупатель." }
            ]
          },
          {
            subtitle: "Особые слова порядка",
            explanation: "Кроме числительных, есть важные слова для обозначения позиции в последовательности.",
            examples: [
              { czech: "první — первый", russian: "První den v práci. — Первый день на работе." },
              { czech: "poslední — последний", russian: "Poslední vlak odjíždí v deset. — Последний поезд в десять." },
              { czech: "prostřední/střední — средний", russian: "Střední velikost, prosím. — Средний размер, пожалуйста." },
              { czech: "předposlední — предпоследний", russian: "Předposlední zastávka. — Предпоследняя остановка." },
              { czech: "další — следующий", russian: "Další prosím! — Следующий, пожалуйста!" },
              { czech: "předchozí — предыдущий", russian: "Předchozí otázka byla lehká. — Предыдущий вопрос был лёгкий." },
              { czech: "každý — каждый", russian: "Každý den chodím do práce. — Каждый день хожу на работу." }
            ]
          },
          {
            subtitle: "Использование в датах и адресах",
            explanation: "В датах используется genitiv порядкового числительного: prvního ledna (первого января). В адресах: ulice + číslo.",
            examples: [
              { czech: "Dnes je prvního března.", russian: "Сегодня первое марта." },
              { czech: "Narodil jsem se pátého května.", russian: "Я родился пятого мая." },
              { czech: "Bydlím ve třetím patře.", russian: "Живу на третьем этаже." },
              { czech: "Je to druhá ulice vlevo.", russian: "Это вторая улица слева." },
              { czech: "Schůzka je dvacátého října.", russian: "Встреча двадцатого октября." }
            ]
          }
        ]
      },
      {
        id: "prepositions",
        title: "Предлоги и падежи",
        description: "Чешские предлоги требуют определённого падежа. Знание того, какой падеж требует предлог — ключ к правильной речи.",
        sections: [
          {
            subtitle: "Предлоги с genitivem (2-й падеж)",
            explanation: "Genitiv отвечает на вопросы koho? čeho? (кого? чего?). Основные предлоги: z/ze (из), do (в, до), od/ode (от), bez (без), u (у), kolem (вокруг), vedle (рядом), místo (вместо), během (во время), kvůli (из-за), podle (по, согласно).",
            examples: [
              { czech: "z Prahy — из Праги", russian: "Pocházím z Prahy. — Я родом из Праги." },
              { czech: "do obchodu — в магазин", russian: "Jdu do obchodu. — Иду в магазин." },
              { czech: "od lékaře — от врача", russian: "Přišel od lékaře. — Пришёл от врача." },
              { czech: "bez problémů — без проблем", russian: "Všechno je bez problémů. — Всё без проблем." },
              { czech: "u doktora — у врача", russian: "Byl jsem u doktora. — Я был у врача." },
              { czech: "kolem parku — вокруг парка", russian: "Běhám kolem parku. — Бегаю вокруг парка." },
              { czech: "vedle školy — рядом со школой", russian: "Bydlím vedle školy. — Живу рядом со школой." },
              { czech: "místo kávy — вместо кофе", russian: "Dám si čaj místo kávy. — Возьму чай вместо кофе." },
              { czech: "během dne — в течение дня", russian: "Během dne pracuji. — В течение дня работаю." },
              { czech: "kvůli dešti — из-за дождя", russian: "Zůstali jsme doma kvůli dešti. — Остались дома из-за дождя." },
              { czech: "podle plánu — по плану", russian: "Všechno jde podle plánu. — Всё идёт по плану." }
            ]
          },
          {
            subtitle: "Предлоги с dativem (3-й падеж)",
            explanation: "Dativ отвечает на вопросы komu? čemu? (кому? чему?). Основные предлоги: k/ke (к), proti (против), díky (благодаря), navzdory (вопреки), naproti (напротив).",
            examples: [
              { czech: "k lékaři — к врачу", russian: "Jdu k lékaři. — Иду к врачу." },
              { czech: "ke škole — к школе", russian: "Jdu ke škole. — Иду к школе." },
              { czech: "proti válce — против войны", russian: "Jsem proti válce. — Я против войны." },
              { czech: "díky tobě — благодаря тебе", russian: "Díky tobě jsem to zvládl. — Благодаря тебе я справился." },
              { czech: "navzdory počasí — вопреки погоде", russian: "Šli jsme ven navzdory počasí. — Пошли гулять вопреки погоде." },
              { czech: "naproti domu — напротив дома", russian: "Obchod je naproti domu. — Магазин напротив дома." }
            ]
          },
          {
            subtitle: "Предлоги с akuzativem (4-й падеж)",
            explanation: "Akuzativ отвечает на вопросы koho? co? (кого? что?). Основные предлоги: na (на — направление), pro (для), za (за — направление), přes (через), o (о — при глаголах движения), v/ve (в — при днях недели).",
            examples: [
              { czech: "na stůl — на стол", russian: "Polož to na stůl. — Положи это на стол." },
              { czech: "pro tebe — для тебя", russian: "To je pro tebe. — Это для тебя." },
              { czech: "za dům — за дом", russian: "Jdi za dům. — Иди за дом." },
              { czech: "přes ulici — через улицу", russian: "Přejdi přes ulici. — Перейди через улицу." },
              { czech: "o víkendu — на выходных", russian: "O víkendu odpočívám. — На выходных отдыхаю." },
              { czech: "v pondělí — в понедельник", russian: "Přijdu v pondělí. — Приду в понедельник." },
              { czech: "na oběd — на обед", russian: "Jdeme na oběd. — Идём на обед." }
            ]
          },
          {
            subtitle: "Предлоги с lokálem (6-й падеж)",
            explanation: "Lokál отвечает на вопросы o kom? o čem? (о ком? о чём?). Основные предлоги: v/ve (в — место), na (на — место), o (о), po (по, после), při (при).",
            examples: [
              { czech: "v Praze — в Праге", russian: "Bydlím v Praze. — Живу в Праге." },
              { czech: "ve škole — в школе", russian: "Jsem ve škole. — Я в школе." },
              { czech: "na stole — на столе", russian: "Kniha je na stole. — Книга на столе." },
              { czech: "o práci — о работе", russian: "Mluvíme o práci. — Говорим о работе." },
              { czech: "po obědě — после обеда", russian: "Po obědě jdu na procházku. — После обеда иду на прогулку." },
              { czech: "po ulici — по улице", russian: "Jdu po ulici. — Иду по улице." },
              { czech: "při práci — при работе", russian: "Při práci poslouchám hudbu. — При работе слушаю музыку." }
            ]
          },
          {
            subtitle: "Предлоги с instrumentálem (7-й падеж)",
            explanation: "Instrumentál отвечает на вопросы kým? čím? (кем? чем?). Основные предлоги: s/se (с), za (за — позади), před (перед), nad (над), pod (под), mezi (между).",
            examples: [
              { czech: "s kamarádem — с другом", russian: "Jdu s kamarádem. — Иду с другом." },
              { czech: "se sestrou — с сестрой", russian: "Mluvím se sestrou. — Разговариваю с сестрой." },
              { czech: "za domem — за домом", russian: "Za domem je zahrada. — За домом сад." },
              { czech: "před školou — перед школой", russian: "Čekám před školou. — Жду перед школой." },
              { czech: "nad městem — над городом", russian: "Letadlo letí nad městem. — Самолёт летит над городом." },
              { czech: "pod stolem — под столом", russian: "Kočka je pod stolem. — Кошка под столом." },
              { czech: "mezi domy — между домами", russian: "Park je mezi domy. — Парк между домами." }
            ]
          },
          {
            subtitle: "Предлоги с двумя падежами",
            explanation: "Некоторые предлоги меняют падеж в зависимости от значения. na + akuzativ (куда?) vs. na + lokál (где?). v + akuzativ (когда — дни) vs. v + lokál (где?). za + akuzativ (за — направление) vs. za + instrumentál (за — позади).",
            examples: [
              { czech: "Jdu na poštu. (akuzativ — куда?)", russian: "Иду на почту." },
              { czech: "Jsem na poště. (lokál — где?)", russian: "Я на почте." },
              { czech: "Dám to do skříně. (genitiv — куда?)", russian: "Положу в шкаф." },
              { czech: "Je to ve skříni. (lokál — где?)", russian: "Это в шкафу." },
              { czech: "Jdi za dům. (akuzativ — куда?)", russian: "Иди за дом." },
              { czech: "Stojí za domem. (instrumentál — где?)", russian: "Стоит за домом." },
              { czech: "Přijdu v pondělí. (akuzativ — когда?)", russian: "Приду в понедельник." },
              { czech: "Bydlím v Praze. (lokál — где?)", russian: "Живу в Праге." }
            ]
          },
          {
            subtitle: "Транспорт: v, na или instrumentál?",
            explanation: "Для транспорта в чешском языке есть три способа: 1) instrumentál без предлога (jet vlakem — ехать поездом), 2) v + lokál (sedím v autobuse — сижу в автобусе, внутри), 3) na + lokál (jedu na kole — еду на велосипеде, верхом). Выбор зависит от того, находитесь ли вы внутри или на поверхности.",
            examples: [
              { czech: "Jedu autem. (instrumentál)", russian: "Еду на машине. (средство передвижения)" },
              { czech: "Jedu vlakem do Brna. (instrumentál)", russian: "Еду поездом в Брно." },
              { czech: "Jedu autobusem. (instrumentál)", russian: "Еду на автобусе." },
              { czech: "Letím letadlem. (instrumentál)", russian: "Лечу самолётом." },
              { czech: "Sedím v autě. (v + lokál — внутри)", russian: "Сижу в машине." },
              { czech: "Sedím v autobuse. (v + lokál — внутри)", russian: "Сижу в автобусе." },
              { czech: "Sedím v letadle. (v + lokál — внутри)", russian: "Сижу в самолёте." },
              { czech: "Jedu na kole. (na + lokál — верхом)", russian: "Еду на велосипеде." },
              { czech: "Jedu na motorce. (na + lokál — верхом)", russian: "Еду на мотоцикле." },
              { czech: "Jdu pěšky. (наречие)", russian: "Иду пешком." }
            ]
          },
          {
            subtitle: "Места: v/ve или na? do или na?",
            explanation: "Общее правило: v/ve (в) — для закрытых помещений и городов. na (на) — для открытых мест, учреждений, мероприятий. do (в, направление) — куда? + genitiv. Но есть исключения, которые нужно запомнить.",
            examples: [
              { czech: "Jdu do školy. / Jsem ve škole.", russian: "Иду в школу. / Я в школе. (закрытое помещение → v)" },
              { czech: "Jdu na poštu. / Jsem na poště.", russian: "Иду на почту. / Я на почте. (учреждение → na)" },
              { czech: "Jdu do práce. / Jsem v práci.", russian: "Иду на работу. / Я на работе. (do práce, но v práci)" },
              { czech: "Jdu na nádraží. / Jsem na nádraží.", russian: "Иду на вокзал. / Я на вокзале. (na)" },
              { czech: "Jdu do kina. / Jsem v kině.", russian: "Иду в кино. / Я в кино. (закрытое → v)" },
              { czech: "Jdu na koncert. / Jsem na koncertě.", russian: "Иду на концерт. / Я на концерте. (мероприятие → na)" },
              { czech: "Jdu do nemocnice. / Jsem v nemocnici.", russian: "Иду в больницу. / Я в больнице. (закрытое → v)" },
              { czech: "Jdu na úřad. / Jsem na úřadě.", russian: "Иду в учреждение. / Я в учреждении. (учреждение → na)" },
              { czech: "Jedu do Prahy. / Jsem v Praze.", russian: "Еду в Прагу. / Я в Праге. (город → do/v)" },
              { czech: "Jedu na Moravu. / Jsem na Moravě.", russian: "Еду в Моравию. / Я в Моравии. (регион → na)" },
              { czech: "Jdu na zahradu. / Jsem na zahradě.", russian: "Иду в сад. / Я в саду. (открытое место → na)" },
              { czech: "Jdu do obchodu. / Jsem v obchodě.", russian: "Иду в магазин. / Я в магазине. (закрытое → v)" }
            ]
          }
        ]
      },
      {
        id: "conjunctions",
        title: "Союзы и связки",
        description: "Союзы соединяют части предложения. Без них невозможно строить сложные предложения на уровне A2.",
        sections: [
          {
            subtitle: "Сочинительные союзы",
            explanation: "Сочинительные союзы соединяют равноправные части предложения: a (и), ale (но), nebo (или), ani (ни), proto/takže (поэтому), i (и, даже).",
            examples: [
              { czech: "Mám bratra a sestru.", russian: "У меня есть брат и сестра." },
              { czech: "Chci jít ven, ale prší.", russian: "Хочу пойти гулять, но идёт дождь." },
              { czech: "Chceš čaj, nebo kávu?", russian: "Хочешь чай или кофе?" },
              { czech: "Nemám ani čas, ani peníze.", russian: "У меня нет ни времени, ни денег." },
              { czech: "Byl jsem unavený, proto jsem šel spát.", russian: "Я устал, поэтому пошёл спать." },
              { czech: "Mluví česky i anglicky.", russian: "Он говорит и по-чешски, и по-английски." }
            ]
          },
          {
            subtitle: "Подчинительные союзы",
            explanation: "Подчинительные союзы вводят придаточные предложения: že (что), protože (потому что), když (когда/если), aby (чтобы), jestli/jestliže (если), než (чем/прежде чем), zatímco (в то время как), dokud (пока), přestože/ačkoli (хотя).",
            examples: [
              { czech: "Myslím, že to je dobrý nápad.", russian: "Думаю, что это хорошая идея." },
              { czech: "Zůstal doma, protože byl nemocný.", russian: "Остался дома, потому что был болен." },
              { czech: "Když přijdeš, zavolej mi.", russian: "Когда придёшь, позвони мне." },
              { czech: "Učím se, aby jsem složil zkoušku.", russian: "Учусь, чтобы сдать экзамен." },
              { czech: "Jestli chceš, můžeš přijít.", russian: "Если хочешь, можешь прийти." },
              { czech: "Je starší než já.", russian: "Он старше, чем я." },
              { czech: "Zatímco já pracuji, on odpočívá.", russian: "В то время как я работаю, он отдыхает." },
              { czech: "Počkej, dokud nepřijdu.", russian: "Подожди, пока я не приду." }
            ]
          },
          {
            subtitle: "Порядок слов после союзов",
            explanation: "После союзов že, protože, když, aby в формальном стиле глагол стремится к концу придаточного предложения. В разговорном чешском порядок слов более свободный.",
            examples: [
              { czech: "Řekl, že zítra přijde. (формально)", russian: "Сказал, что завтра придёт." },
              { czech: "Řekl, že přijde zítra. (разговорно)", russian: "Сказал, что придёт завтра." },
              { czech: "Protože jsem byl nemocný, zůstal jsem doma.", russian: "Потому что я был болен, остался дома." },
              { czech: "Když budu mít čas, přijdu.", russian: "Когда у меня будет время, приду." },
              { czech: "Chci, aby ses učil.", russian: "Хочу, чтобы ты учился." },
              { czech: "Nevím, jestli to stihnu.", russian: "Не знаю, успею ли." }
            ]
          }
        ]
      },
      {
        id: "comparison",
        title: "Степени сравнения прилагательных и наречий",
        description: "Прилагательные и наречия имеют три степени: положительную, сравнительную и превосходную.",
        sections: [
          {
            subtitle: "Сравнительная степень прилагательных",
            explanation: "Образуется суффиксами -ější/-ší. Многие частотные прилагательные имеют неправильные формы: starý→starší, mladý→mladší, velký→větší, malý→menší, dobrý→lepší, špatný→horší, dlouhý→delší, krátký→kratší, drahý→dražší, levný→levnější.",
            examples: [
              { czech: "starý → starší (старый → старше)", russian: "Bratr je starší než já. — Брат старше меня." },
              { czech: "mladý → mladší (молодой → моложе)", russian: "Sestra je mladší. — Сестра моложе." },
              { czech: "velký → větší (большой → больше)", russian: "Potřebuji větší byt. — Мне нужна квартира побольше." },
              { czech: "malý → menší (маленький → меньше)", russian: "Chci menší porci. — Хочу порцию поменьше." },
              { czech: "dobrý → lepší (хороший → лучше)", russian: "Dnes je lepší počasí. — Сегодня погода лучше." },
              { czech: "špatný → horší (плохой → хуже)", russian: "Situace je horší. — Ситуация хуже." },
              { czech: "dlouhý → delší (длинный → длиннее)", russian: "Potřebuji delší šňůru. — Мне нужен шнур подлиннее." },
              { czech: "drahý → dražší (дорогой → дороже)", russian: "Toto auto je dražší. — Эта машина дороже." }
            ]
          },
          {
            subtitle: "Превосходная степень",
            explanation: "Образуется приставкой nej- к сравнительной степени: nejstarší (самый старый), nejlepší (лучший), největší (самый большой).",
            examples: [
              { czech: "nejstarší (самый старый)", russian: "Je nejstarší ve třídě. — Он самый старший в классе." },
              { czech: "nejlepší (лучший)", russian: "To je nejlepší restaurace. — Это лучший ресторан." },
              { czech: "největší (самый большой)", russian: "Praha je největší město. — Прага — самый большой город." },
              { czech: "nejmenší (самый маленький)", russian: "To je nejmenší problém. — Это наименьшая проблема." },
              { czech: "nejdražší (самый дорогой)", russian: "To je nejdražší hotel. — Это самый дорогой отель." },
              { czech: "nejlevnější (самый дешёвый)", russian: "Hledám nejlevnější letenku. — Ищу самый дешёвый билет." }
            ]
          },
          {
            subtitle: "Сравнительная степень наречий",
            explanation: "Наречия тоже имеют сравнительную степень: rychle→rychleji, pomalu→pomaleji, dobře→lépe, špatně→hůře, daleko→dále, blízko→blíže.",
            examples: [
              { czech: "rychle → rychleji (быстро → быстрее)", russian: "Mluv rychleji! — Говори быстрее!" },
              { czech: "pomalu → pomaleji (медленно → медленнее)", russian: "Jdi pomaleji. — Иди медленнее." },
              { czech: "dobře → lépe (хорошо → лучше)", russian: "Dnes se cítím lépe. — Сегодня чувствую себя лучше." },
              { czech: "špatně → hůře (плохо → хуже)", russian: "Vidím hůře. — Вижу хуже." },
              { czech: "daleko → dále (далеко → дальше)", russian: "Musíme jít dále. — Нам нужно идти дальше." },
              { czech: "blízko → blíže (близко → ближе)", russian: "Pojď blíže. — Подойди ближе." }
            ]
          },
          {
            subtitle: "Конструкции сравнения",
            explanation: "než (чем) — для сравнения: Je starší než já. tak...jako (такой...как) — для равенства: Je tak vysoký jako bratr.",
            examples: [
              { czech: "Je starší než já.", russian: "Он старше, чем я." },
              { czech: "Praha je větší než Brno.", russian: "Прага больше, чем Брно." },
              { czech: "Je tak vysoký jako bratr.", russian: "Он такой же высокий, как брат." },
              { czech: "Mluví tak rychle jako Čech.", russian: "Говорит так же быстро, как чех." },
              { czech: "Čeština je těžší než angličtina.", russian: "Чешский сложнее, чем английский." },
              { czech: "Není tak drahý jako ten druhý.", russian: "Не такой дорогой, как тот второй." }
            ]
          }
        ]
      },
      {
        id: "pronouns",
        title: "Личные и указательные местоимения",
        description: "Местоимения склоняются по падежам. Знание форм местоимений — основа правильной речи.",
        sections: [
          {
            subtitle: "Личные местоимения — nominativ",
            explanation: "Именительный падеж (kdo?): já (я), ty (ты), on/ona/ono (он/она/оно), my (мы), vy (вы), oni/ony/ona (они).",
            examples: [
              { czech: "Já jsem student.", russian: "Я студент." },
              { czech: "Ty jsi učitel.", russian: "Ты учитель." },
              { czech: "On je doktor.", russian: "Он врач." },
              { czech: "Ona je učitelka.", russian: "Она учительница." },
              { czech: "My jsme z Prahy.", russian: "Мы из Праги." },
              { czech: "Vy jste Češi?", russian: "Вы чехи?" },
              { czech: "Oni jsou studenti.", russian: "Они студенты." }
            ]
          },
          {
            subtitle: "Личные местоимения — akuzativ",
            explanation: "Винительный падеж (koho?): mě/mne (меня), tě/tebe (тебя), ho/jeho/ji/je (его/её), nás (нас), vás (вас), je (их). Краткие формы — безударные, длинные — ударные.",
            examples: [
              { czech: "Vidíš mě? — Ano, vidím tě.", russian: "Видишь меня? — Да, вижу тебя." },
              { czech: "Znám ho dobře.", russian: "Знаю его хорошо." },
              { czech: "Hledám ji.", russian: "Ищу её." },
              { czech: "Pozvali nás na večeři.", russian: "Пригласили нас на ужин." },
              { czech: "Čekám na vás.", russian: "Жду вас." },
              { czech: "Vidím je každý den.", russian: "Вижу их каждый день." }
            ]
          },
          {
            subtitle: "Личные местоимения — dativ",
            explanation: "Дательный падеж (komu?): mi/mně (мне), ti/tobě (тебе), mu/jemu/jí (ему/ей), nám (нам), vám (вам), jim (им). Краткие формы — безударные.",
            examples: [
              { czech: "Řekni mi pravdu.", russian: "Скажи мне правду." },
              { czech: "Dám ti knihu.", russian: "Дам тебе книгу." },
              { czech: "Pomůžu mu.", russian: "Помогу ему." },
              { czech: "Napíšu jí dopis.", russian: "Напишу ей письмо." },
              { czech: "Učitel nám vysvětlil gramatiku.", russian: "Учитель объяснил нам грамматику." },
              { czech: "Děkuji vám za pomoc.", russian: "Благодарю вас за помощь." },
              { czech: "Zavolám jim zítra.", russian: "Позвоню им завтра." }
            ]
          },
          {
            subtitle: "Личные местоимения — lokál и instrumentál",
            explanation: "Lokál (o kom?): o mně, o tobě, o něm/ní, o nás, o vás, o nich. Instrumentál (s kým?): se mnou, s tebou, s ním/ní, s námi, s vámi, s nimi.",
            examples: [
              { czech: "Mluví o mně.", russian: "Говорят обо мне." },
              { czech: "Myslím na tebe.", russian: "Думаю о тебе." },
              { czech: "Vím o něm všechno.", russian: "Знаю о нём всё." },
              { czech: "Pojď se mnou.", russian: "Пойдём со мной." },
              { czech: "Chci mluvit s tebou.", russian: "Хочу поговорить с тобой." },
              { czech: "Bydlím s ním.", russian: "Живу с ним." },
              { czech: "Jedeme s nimi na výlet.", russian: "Едем с ними на экскурсию." }
            ]
          },
          {
            subtitle: "Указательные местоимения ten/ta/to",
            explanation: "Склонение указательных местоимений: nominativ — ten/ta/to/ti/ty/ta; genitiv — toho/té/toho/těch; dativ — tomu/té/tomu/těm; akuzativ — toho(ten)/tu/to/ty/ta; lokál — tom/té/tom/těch; instrumentál — tím/tou/tím/těmi.",
            examples: [
              { czech: "Ten dům je starý. Ta žena je hezká. To auto je nové.", russian: "Тот дом старый. Та женщина красивая. То авто новое." },
              { czech: "Znám toho muže. Znám tu ženu.", russian: "Знаю того мужчину. Знаю ту женщину." },
              { czech: "Dej to tomu chlapci.", russian: "Дай это тому мальчику." },
              { czech: "Bydlím v tom domě.", russian: "Живу в том доме." },
              { czech: "Mluvím s tím mužem. Mluvím s tou ženou.", russian: "Разговариваю с тем мужчиной. Разговариваю с той женщиной." },
              { czech: "Ti lidé jsou hodní. Ty knihy jsou zajímavé.", russian: "Те люди добрые. Те книги интересные." },
              { czech: "Znám těch pět studentů.", russian: "Знаю тех пять студентов." }
            ]
          }
        ]
      },
      {
        id: "weather",
        title: "Погода",
        description: "Описание погоды — частая тема на экзамене A2 и в повседневном общении.",
        sections: [
          {
            subtitle: "Какая погода?",
            explanation: "Jaké je počasí? Je hezky/ošklivě. Je teplo/zima/horko. Svítí slunce. Prší. Sněží. Fouká vítr. Je zataženo/oblačno/jasno. Je mlha.",
            examples: [
              { czech: "Jaké je dnes počasí?", russian: "Какая сегодня погода?" },
              { czech: "Je hezky. Svítí slunce.", russian: "Хорошая погода. Светит солнце." },
              { czech: "Je ošklivě. Prší.", russian: "Плохая погода. Идёт дождь." },
              { czech: "Venku sněží.", russian: "На улице идёт снег." },
              { czech: "Fouká silný vítr.", russian: "Дует сильный ветер." },
              { czech: "Je zataženo a je mlha.", russian: "Пасмурно и туман." },
              { czech: "Je teplo a jasno.", russian: "Тепло и ясно." }
            ]
          },
          {
            subtitle: "Температура",
            explanation: "Kolik je stupňů? Je dvacet stupňů. Je minus pět. Je pod nulou. Je nad nulou.",
            examples: [
              { czech: "Kolik je stupňů?", russian: "Сколько градусов?" },
              { czech: "Je dvacet stupňů.", russian: "Двадцать градусов." },
              { czech: "Je minus pět stupňů.", russian: "Минус пять градусов." },
              { czech: "Je pod nulou.", russian: "Ниже нуля." },
              { czech: "Je nad nulou.", russian: "Выше нуля." },
              { czech: "Venku je třicet stupňů. Je horko!", russian: "На улице тридцать градусов. Жарко!" }
            ]
          },
          {
            subtitle: "Прогноз погоды",
            explanation: "Для прогноза используется будущее время: Zítra bude pršet. O víkendu bude hezky. Teplota bude kolem dvaceti stupňů.",
            examples: [
              { czech: "Zítra bude pršet.", russian: "Завтра будет дождь." },
              { czech: "O víkendu bude hezky.", russian: "На выходных будет хорошая погода." },
              { czech: "Příští týden bude sněžit.", russian: "На следующей неделе будет снег." },
              { czech: "Teplota bude kolem dvaceti stupňů.", russian: "Температура будет около двадцати градусов." },
              { czech: "Odpoledne bude zataženo.", russian: "Днём будет пасмурно." },
              { czech: "Večer se ochladí.", russian: "Вечером похолодает." }
            ]
          }
        ]
      },
      {
        id: "modal_verbs",
        title: "Модальные глаголы",
        description: "Модальные глаголы — одни из самых частых в чешском языке. Они используются с инфинитивом основного глагола.",
        sections: [
          {
            subtitle: "muset — должен, обязан",
            explanation: "Спряжение в настоящем времени: musím, musíš, musí, musíme, musíte, musí. Прошедшее время: musel jsem, musel jsi, musel, museli jsme, museli jste, museli.",
            examples: [
              { czech: "Musím jít k lékaři.", russian: "Я должен идти к врачу." },
              { czech: "Musíte vyplnit formulář.", russian: "Вы должны заполнить формуляр." },
              { czech: "Musíš se učit každý den.", russian: "Ты должен учиться каждый день." },
              { czech: "Musíme odejít v osm.", russian: "Мы должны уйти в восемь." },
              { czech: "Musel jsem dlouho čekat.", russian: "Мне пришлось долго ждать." },
              { czech: "Museli jsme zaplatit pokutu.", russian: "Нам пришлось заплатить штраф." }
            ]
          },
          {
            subtitle: "moci/moct — мочь",
            explanation: "Спряжение в настоящем времени: můžu/mohu, můžeš, může, můžeme, můžete, můžou/mohou. Прошедшее время: mohl jsem, mohl jsi, mohl, mohli jsme, mohli jste, mohli.",
            examples: [
              { czech: "Můžete mi pomoct?", russian: "Вы можете мне помочь?" },
              { czech: "Nemůžu přijít.", russian: "Я не могу прийти." },
              { czech: "Můžeš mi zavolat?", russian: "Можешь мне позвонить?" },
              { czech: "Můžeme se sejít zítra.", russian: "Мы можем встретиться завтра." },
              { czech: "Mohl jsem to udělat dřív.", russian: "Я мог это сделать раньше." },
              { czech: "Nemohli jsme najít cestu.", russian: "Мы не могли найти дорогу." }
            ]
          },
          {
            subtitle: "smět — сметь, иметь право",
            explanation: "Спряжение в настоящем времени: smím, smíš, smí, smíme, smíte, smí. Часто используется в отрицательной форме для запретов.",
            examples: [
              { czech: "Smím tady parkovat?", russian: "Можно здесь парковаться?" },
              { czech: "Nesmíte kouřit.", russian: "Вам нельзя курить." },
              { czech: "Smím se zeptat?", russian: "Можно спросить?" },
              { czech: "Tady se nesmí fotografovat.", russian: "Здесь нельзя фотографировать." },
              { czech: "Nesmíš tam chodit.", russian: "Тебе нельзя туда ходить." },
              { czech: "Smíme vstoupit?", russian: "Можно войти?" }
            ]
          },
          {
            subtitle: "chtít — хотеть",
            explanation: "Спряжение в настоящем времени: chci, chceš, chce, chceme, chcete, chtějí. Кондиционал: chtěl bych, chtěl bys, chtěl by, chtěli bychom, chtěli byste, chtěli by.",
            examples: [
              { czech: "Chci se naučit česky.", russian: "Хочу выучить чешский." },
              { czech: "Chtěl bych zaplatit.", russian: "Я хотел бы заплатить." },
              { czech: "Chceš jít do kina?", russian: "Хочешь пойти в кино?" },
              { czech: "Chtěli bychom objednat.", russian: "Мы хотели бы заказать." },
              { czech: "Nechci tam jít.", russian: "Не хочу туда идти." },
              { czech: "Co chcete k pití?", russian: "Что хотите выпить?" }
            ]
          },
          {
            subtitle: "Порядок слов с модальными глаголами",
            explanation: "Модальный глагол + инфинитив: Musím jít. Chci spát. В прошедшем времени: musel jsem jít. Вспомогательный глагол стоит на 2-м месте.",
            examples: [
              { czech: "Musím jít do práce.", russian: "Должен идти на работу." },
              { czech: "Chci koupit nové auto.", russian: "Хочу купить новую машину." },
              { czech: "Musel jsem jít k lékaři.", russian: "Мне пришлось идти к врачу." },
              { czech: "Nemohl jsem spát.", russian: "Я не мог спать." },
              { czech: "Chtěl bych si objednat kávu.", russian: "Я хотел бы заказать кофе." },
              { czech: "Včera jsem musel dlouho pracovat.", russian: "Вчера мне пришлось долго работать." }
            ]
          }
        ]
      },
      {
        id: "negation",
        title: "Отрицание в чешском языке",
        description: "Чешский язык использует двойное отрицание — это отличается от русского. Отрицательная частица ne- присоединяется к глаголу.",
        sections: [
          {
            subtitle: "Отрицание глаголов",
            explanation: "Отрицательная частица ne- присоединяется к глаголу слитно: nejsem (я не есть), nemám (не имею), nerozumím (не понимаю), nechci (не хочу), nevím (не знаю).",
            examples: [
              { czech: "Nejsem student.", russian: "Я не студент." },
              { czech: "Nemám čas.", russian: "У меня нет времени." },
              { czech: "Nerozumím česky.", russian: "Я не понимаю по-чешски." },
              { czech: "Nechci jít domů.", russian: "Не хочу идти домой." },
              { czech: "Nevím, kde to je.", russian: "Не знаю, где это." },
              { czech: "Nemluvím anglicky.", russian: "Я не говорю по-английски." }
            ]
          },
          {
            subtitle: "Двойное отрицание",
            explanation: "В чешском языке используется двойное отрицание: отрицательное местоимение/наречие + отрицательный глагол. Nikdy jsem tam nebyl. Nic nevím. Nikoho neznám. Nikde to není.",
            examples: [
              { czech: "Nikdy jsem tam nebyl.", russian: "Я никогда там не был." },
              { czech: "Nic nevím.", russian: "Ничего не знаю." },
              { czech: "Nikoho neznám.", russian: "Никого не знаю." },
              { czech: "Nikde to není.", russian: "Нигде этого нет." },
              { czech: "Nikam nechci jít.", russian: "Никуда не хочу идти." },
              { czech: "Nikdo nepřišel.", russian: "Никто не пришёл." }
            ]
          },
          {
            subtitle: "Отрицательные местоимения и наречия",
            explanation: "nikdo (никто), nic (ничего), nikde (нигде), nikdy (никогда), nikam (никуда), žádný (никакой). Все требуют отрицательного глагола!",
            examples: [
              { czech: "Nikdo tady není.", russian: "Здесь никого нет." },
              { czech: "Nic jsem nejedl.", russian: "Я ничего не ел." },
              { czech: "Nikde nemůžu najít klíče.", russian: "Нигде не могу найти ключи." },
              { czech: "Nikdy neříkej nikdy.", russian: "Никогда не говори никогда." },
              { czech: "Nemám žádné peníze.", russian: "У меня нет никаких денег." },
              { czech: "Žádný problém!", russian: "Никаких проблем!" }
            ]
          }
        ]
      },
      {
        id: "past_tense",
        title: "Прошедшее время: правила образования",
        description: "Прошедшее время в чешском образуется с помощью l-причастия и вспомогательного глагола být. Согласуется по роду и числу.",
        sections: [
          {
            subtitle: "Образование l-причастия",
            explanation: "Инфинитив → l-причастие: dělat→dělal, mluvit→mluvil, číst→četl, jít→šel, jet→jel, být→byl. Женский род: -a (dělala), средний: -o (dělalo), мн.ч. м.р.: -i (dělali), мн.ч. ж.р.: -y (dělaly).",
            examples: [
              { czech: "dělat → dělal, dělala, dělalo, dělali", russian: "делать → делал, делала, делало, делали" },
              { czech: "mluvit → mluvil, mluvila, mluvilo, mluvili", russian: "говорить → говорил, говорила, говорило, говорили" },
              { czech: "číst → četl, četla, četlo, četli", russian: "читать → читал, читала, читало, читали" },
              { czech: "jít → šel, šla, šlo, šli", russian: "идти → шёл, шла, шло, шли" },
              { czech: "být → byl, byla, bylo, byli", russian: "быть → был, была, было, были" },
              { czech: "psát → psal, psala, psalo, psali", russian: "писать → писал, писала, писало, писали" }
            ]
          },
          {
            subtitle: "Вспомогательный глагол být",
            explanation: "Формы: jsem, jsi, —, jsme, jste, —. В 3-м лице (он/она/оно, они) вспомогательный глагол НЕ используется! Šel jsem. Šla jsi. Šel (без jsem!).",
            examples: [
              { czech: "Šel jsem do obchodu.", russian: "Я ходил в магазин." },
              { czech: "Šla jsi domů?", russian: "Ты ходила домой?" },
              { czech: "Šel do práce.", russian: "Он ходил на работу." },
              { czech: "Šli jsme na výlet.", russian: "Мы ходили на экскурсию." },
              { czech: "Byli jste v Praze?", russian: "Вы были в Праге?" },
              { czech: "Přišli pozdě.", russian: "Они пришли поздно." }
            ]
          },
          {
            subtitle: "Порядок слов",
            explanation: "Вспомогательный глагол jsem/jsi/jsme/jste стоит на 2-м месте в предложении. Včera jsem šel do kina. Šel jsem včera do kina.",
            examples: [
              { czech: "Včera jsem šel do kina.", russian: "Вчера я ходил в кино." },
              { czech: "Šel jsem včera do kina.", russian: "Я ходил вчера в кино." },
              { czech: "V pondělí jsme byli v muzeu.", russian: "В понедельник мы были в музее." },
              { czech: "Ráno jsem vstal v šest.", russian: "Утром я встал в шесть." },
              { czech: "Co jsi dělal včera?", russian: "Что ты делал вчера?" },
              { czech: "Kam jste jeli o víkendu?", russian: "Куда вы ездили на выходных?" }
            ]
          },
          {
            subtitle: "Неправильные l-причастия",
            explanation: "Некоторые глаголы имеют неправильные формы l-причастия: jít→šel, jet→jel, číst→četl, jíst→jedl, moci→mohl, říct→řekl, vzít→vzal, najít→našel.",
            examples: [
              { czech: "jít → šel (šla, šli)", russian: "идти → шёл" },
              { czech: "jet → jel (jela, jeli)", russian: "ехать → ехал" },
              { czech: "číst → četl (četla, četli)", russian: "читать → читал" },
              { czech: "jíst → jedl (jedla, jedli)", russian: "есть → ел" },
              { czech: "moci → mohl (mohla, mohli)", russian: "мочь → мог" },
              { czech: "říct → řekl (řekla, řekli)", russian: "сказать → сказал" },
              { czech: "vzít → vzal (vzala, vzali)", russian: "взять → взял" },
              { czech: "najít → našel (našla, našli)", russian: "найти → нашёл" }
            ]
          }
        ]
      },
      {
        id: "false_friends",
        title: "Ложные друзья переводчика (русский → чешский)",
        description: "Слова, которые звучат похоже на русские, но означают совсем другое. Знание этих слов поможет избежать ошибок и недоразумений.",
        sections: [
          {
            subtitle: "Самые опасные ложные друзья",
            explanation: "čerstvý = свежий (не чёрствый!), pozor = внимание (не позор!), ovoce = фрукты (не овощи!), zelenina = овощи, záchod = туалет (не заход!), rodina = семья (не родина!), vlast = родина, město = город (не место!), místo = место, život = жизнь (не живот!), břicho = живот.",
            examples: [
              { czech: "čerstvý chléb", russian: "свежий хлеб (не чёрствый!)" },
              { czech: "Pozor! Vlak přijíždí.", russian: "Внимание! Поезд прибывает. (не позор!)" },
              { czech: "Kupte si čerstvé ovoce.", russian: "Купите свежие фрукты. (не овощи!)" },
              { czech: "Kde je záchod?", russian: "Где туалет? (не заход!)" },
              { czech: "Moje rodina je velká.", russian: "Моя семья большая. (не родина!)" },
              { czech: "Bydlím v krásném městě.", russian: "Живу в красивом городе. (не месте!)" },
              { czech: "Život je krásný.", russian: "Жизнь прекрасна. (не живот!)" },
              { czech: "Bolí mě břicho.", russian: "У меня болит живот." },
              { czech: "Mám rád zeleninu.", russian: "Я люблю овощи." },
              { czech: "Miluju svou vlast.", russian: "Люблю свою родину." },
              { czech: "Na tomto místě stál starý dům.", russian: "На этом месте стоял старый дом." },
              { czech: "stolice = стул (мед.) / табуретка", russian: "stůl = стол (совпадает!)" }
            ]
          },
          {
            subtitle: "Похожие но разные",
            explanation: "sklep = подвал (не склеп!), hřbitov = кладбище, úžasný = потрясающий (не ужасный!), hrozný = ужасный, krásný = красивый (не красный!), červený = красный, horký = горячий (не горький!), hořký = горький.",
            examples: [
              { czech: "Víno je ve sklepě.", russian: "Вино в подвале. (не в склепе!)" },
              { czech: "To je úžasné!", russian: "Это потрясающе! (не ужасно!)" },
              { czech: "Ten film byl hrozný.", russian: "Тот фильм был ужасный." },
              { czech: "Krásná žena.", russian: "Красивая женщина. (не красная!)" },
              { czech: "Červený svetr.", russian: "Красный свитер." },
              { czech: "Horký čaj.", russian: "Горячий чай. (не горький!)" },
              { czech: "Hořká čokoláda.", russian: "Горький шоколад." },
              { czech: "Hřbitov je za městem.", russian: "Кладбище за городом." },
              { czech: "Čerstvý vzduch.", russian: "Свежий воздух. (не чёрствый!)" },
              { czech: "Dívka je moc krásná.", russian: "Девушка очень красивая." }
            ]
          },
          {
            subtitle: "Слова-совпадения (настоящие друзья)",
            explanation: "Некоторые слова совпадают или почти совпадают: čaj, student, telefon, autobus, metro, park, sport, muzeum, hotel, restaurace.",
            examples: [
              { czech: "Dáte si čaj?", russian: "Будете чай?" },
              { czech: "Jsem student.", russian: "Я студент." },
              { czech: "Kde je můj telefon?", russian: "Где мой телефон?" },
              { czech: "Jedu autobusem.", russian: "Еду на автобусе." },
              { czech: "Pojedeme metrem.", russian: "Поедем на метро." },
              { czech: "Jdeme do parku.", russian: "Идём в парк." },
              { czech: "Mám rád sport.", russian: "Я люблю спорт." },
              { czech: "Navštívili jsme muzeum.", russian: "Мы посетили музей." },
              { czech: "Bydlíme v hotelu.", russian: "Мы живём в отеле." },
              { czech: "Rezervoval jsem stůl v restauraci.", russian: "Я забронировал стол в ресторане." }
            ]
          }
        ]
      },
      {
        id: "mnemonics",
        title: "Мнемонические приёмы для запоминания",
        description: "Приёмы быстрого запоминания грамматики и лексики. Ассоциации, рифмы и группировки помогают учить чешский эффективнее.",
        sections: [
          {
            subtitle: "Падежи: запоминаем порядок",
            explanation: "Nominativ-Genitiv-Dativ-Akuzativ-Vokativ-Lokál-Instrumentál. Мнемоника: «Но Где Добыть Акулу? Вот Лови Инструментом!» (Н-Г-Д-А-В-Л-И).",
            examples: [
              { czech: "1. Nominativ — kdo? co?", russian: "Кто? Что? (именительный)" },
              { czech: "2. Genitiv — koho? čeho?", russian: "Кого? Чего? (родительный)" },
              { czech: "3. Dativ — komu? čemu?", russian: "Кому? Чему? (дательный)" },
              { czech: "4. Akuzativ — koho? co?", russian: "Кого? Что? (винительный)" },
              { czech: "5. Vokativ — oslovení", russian: "Обращение (звательный)" },
              { czech: "6. Lokál — o kom? o čem?", russian: "О ком? О чём? (предложный)" },
              { czech: "7. Instrumentál — kým? čím?", russian: "Кем? Чем? (творительный)" }
            ]
          },
          {
            subtitle: "Род существительных: как определить",
            explanation: "М.р.: согласный на конце (dům, stůl, vlak). Ж.р.: -a, -e, -ost (žena, růže, radost). Ср.р.: -o, -í, -e (město, nádraží, moře). Исключения запоминаем отдельно.",
            examples: [
              { czech: "dům, stůl, vlak, telefon — ten", russian: "М.р.: оканчиваются на согласный → ten (тот)" },
              { czech: "žena, škola, Praha — ta", russian: "Ж.р.: окончание -a → ta (та)" },
              { czech: "růže, ulice, restaurace — ta", russian: "Ж.р.: окончание -e → ta (та)" },
              { czech: "radost, kost, nemoc — ta", russian: "Ж.р.: окончание -ost → ta (та)" },
              { czech: "město, auto, okno — to", russian: "Ср.р.: окончание -o → to (то)" },
              { czech: "nádraží, náměstí, pondělí — to", russian: "Ср.р.: окончание -í → to (то)" },
              { czech: "moře, letiště, srdce — to", russian: "Ср.р.: окончание -e (ср.р.) → to (то)" }
            ]
          },
          {
            subtitle: "Глаголы движения: пары",
            explanation: "jít/chodit (пешком), jet/jezdit (транспорт), letět/létat (летать), nést/nosit (нести), vézt/vozit (везти). Первый = однократно, второй = многократно.",
            examples: [
              { czech: "jít → chodit (пешком)", russian: "Jdu do školy. / Chodím do školy každý den." },
              { czech: "jet → jezdit (транспорт)", russian: "Jedu do Prahy. / Jezdím do Prahy často." },
              { czech: "letět → létat (летать)", russian: "Letím do Londýna. / Létám často." },
              { czech: "nést → nosit (нести)", russian: "Nesu tašku. / Nosím brýle." },
              { czech: "vézt → vozit (везти)", russian: "Vezu děti do školy. / Vozím je každý den." },
              { czech: "běžet → běhat (бежать)", russian: "Běžím na autobus. / Běhám každé ráno." }
            ]
          },
          {
            subtitle: "Предлоги: визуальная схема",
            explanation: "DO коробки (внутрь, genitiv), V коробке (внутри, lokál), NA коробку (на поверхность, akuzativ), NA коробке (на поверхности, lokál), Z коробки (изнутри, genitiv), OD коробки (от, genitiv).",
            examples: [
              { czech: "DO + genitiv → Jdu do obchodu.", russian: "Внутрь → Иду в магазин." },
              { czech: "V + lokál → Jsem v obchodě.", russian: "Внутри → Я в магазине." },
              { czech: "NA + akuzativ → Jdu na poštu.", russian: "На поверхность (направление) → Иду на почту." },
              { czech: "NA + lokál → Jsem na poště.", russian: "На поверхности (место) → Я на почте." },
              { czech: "Z + genitiv → Jdu z obchodu.", russian: "Изнутри → Иду из магазина." },
              { czech: "OD + genitiv → Jdu od lékaře.", russian: "От → Иду от врача." }
            ]
          },
          {
            subtitle: "Числительные: ритм",
            explanation: "jeden, dva, tři, čtyři, pět — первая пятёрка. Šest, sedm, osm, devět, deset — вторая пятёрка. Десятки: dvacet, třicet, čtyřicet — корень + -cet/-icet. Padesát, šedesát — корень + -desát.",
            examples: [
              { czech: "1–5: jeden, dva, tři, čtyři, pět", russian: "Первая пятёрка — запоминаем ритмом" },
              { czech: "6–10: šest, sedm, osm, devět, deset", russian: "Вторая пятёрка — продолжаем ритм" },
              { czech: "20, 30, 40: dvacet, třicet, čtyřicet", russian: "Корень числа + -cet/-icet" },
              { czech: "50, 60, 70, 80, 90: padesát, šedesát, sedmdesát, osmdesát, devadesát", russian: "Корень числа + -desát" },
              { czech: "21: dvacet jedna, 35: třicet pět", russian: "Десятки + единицы (без дефиса)" },
              { czech: "100: sto, 1000: tisíc", russian: "Круглые числа — запоминаем отдельно" }
            ]
          },
          {
            subtitle: "Неправильное мн.ч.: группировка по типу",
            explanation: "Запоминайте неправильные формы группами по типу изменения. Группа 1: полная смена корня. Группа 2: чередование гласных. Группа 3: особые окончания.",
            examples: [
              { czech: "Смена корня: člověk → lidé, dítě → děti", russian: "Корень полностью меняется — запоминаем парами" },
              { czech: "Чередование: přítel → přátelé, bratr → bratři", russian: "í→á, a→ři — чередование внутри корня" },
              { czech: "Особые: oko → oči, ucho → uši", russian: "Парные органы: oko/ucho — запоминаем вместе" },
              { czech: "Rok → roky (обычно) / léta (о возрасте)", russian: "Kolik je vám let? (léta = годы жизни)" },
              { czech: "Kůň → koně, dům → domy", russian: "ů → o при склонении — общее правило" }
            ]
          },
          {
            subtitle: "do/na/v с конкретными местами",
            explanation: "Запомните группами: DO + genitiv (внутрь закрытого), NA + akuzativ (на открытое/учреждение), V + lokál (внутри). Мнемоника: DO = дверь открываю, NA = наверх кладу, V = внутри сижу.",
            examples: [
              { czech: "DO: do školy, do obchodu, do kina, do nemocnice", russian: "Внутрь здания → DO (дверь открываю)" },
              { czech: "NA: na poštu, na úřad, na nádraží, na letiště", russian: "Учреждения/открытые места → NA (наверх)" },
              { czech: "V: v obchodě, v kině, v nemocnici, v restauraci", russian: "Внутри здания → V (внутри сижу)" },
              { czech: "NA: na Moravě, na Slovensku, na Ukrajině", russian: "Регионы/острова → NA (на поверхности)" },
              { czech: "V: v Praze, v Česku, v Německu, v Rusku", russian: "Города/страны → V (внутри границ)" },
              { czech: "Исключения: na poště (но: do pošty), na policii (но: do policie)", russian: "Некоторые учреждения используют NA даже для 'где'" }
            ]
          },
          {
            subtitle: "Упражнение: просклоняй слово по падежам",
            explanation: "Возьмите любое существительное и просклоняйте его по всем 7 падежам. Используйте вопросы-подсказки. Начните с простых слов (pán, žena, město), потом переходите к сложным. Делайте это вслух каждый день по 5 минут.",
            examples: [
              { czech: "1. Nominativ (kdo? co?): To je pán.", russian: "Кто это? Это пан. → Подставьте своё слово." },
              { czech: "2. Genitiv (koho? čeho?): Bez pána.", russian: "Без кого? Без пана. → Без ___." },
              { czech: "3. Dativ (komu? čemu?): Dám to pánovi.", russian: "Кому? Пану. → Дам это ___." },
              { czech: "4. Akuzativ (koho? co?): Vidím pána.", russian: "Кого вижу? Пана. → Вижу ___." },
              { czech: "5. Vokativ (oslovení): Pane!", russian: "Обращение: Пане! → ___!" },
              { czech: "6. Lokál (o kom? o čem?): O pánovi.", russian: "О ком? О пане. → О ___." },
              { czech: "7. Instrumentál (kým? čím?): S pánem.", russian: "С кем? С паном. → С ___." }
            ]
          },
          {
            subtitle: "Упражнение: цепочка падежей в предложении",
            explanation: "Составьте 7 предложений с одним словом, используя каждый падеж. Это тренирует автоматизм. Пример со словом 'kamarád' (друг):",
            examples: [
              { czech: "N: Kamarád přišel. (Друг пришёл.)", russian: "Nominativ — подлежащее" },
              { czech: "G: Bez kamaráda je smutno. (Без друга грустно.)", russian: "Genitiv — без кого?" },
              { czech: "D: Dal jsem kamarádovi knihu. (Дал другу книгу.)", russian: "Dativ — кому?" },
              { czech: "A: Vidím kamaráda. (Вижу друга.)", russian: "Akuzativ — кого?" },
              { czech: "V: Kamaráde, pojď sem! (Друг, иди сюда!)", russian: "Vokativ — обращение" },
              { czech: "L: Mluvím o kamarádovi. (Говорю о друге.)", russian: "Lokál — о ком?" },
              { czech: "I: Jdu s kamarádem. (Иду с другом.)", russian: "Instrumentál — с кем?" }
            ]
          },
          {
            subtitle: "Упражнение: подставь правильный падеж",
            explanation: "Прочитайте предложение и определите, какой падеж нужен. Проверьте себя по вопросу. Тренируйтесь каждый день с новыми словами.",
            examples: [
              { czech: "Jdu do ___ (obchod). → obchodu (G)", russian: "Куда? Do + genitiv. Obchod → obchodu." },
              { czech: "Dám to ___ (matka). → matce (D)", russian: "Кому? Dativ. Matka → matce." },
              { czech: "Vidím ___ (učitel). → učitele (A)", russian: "Кого? Akuzativ одуш. Učitel → učitele." },
              { czech: "Bydlím v ___ (Praha). → Praze (L)", russian: "Где? V + lokál. Praha → Praze (h→z)." },
              { czech: "Jedu ___ (auto). → autem (I)", russian: "Чем? Instrumentál. Auto → autem." },
              { czech: "To je kniha ___ (sestra). → sestry (G)", russian: "Чья? Genitiv. Sestra → sestry." },
              { czech: "___ (doktor), pomozte mi! → Doktore (V)", russian: "Обращение! Vokativ. Doktor → doktore." }
            ]
          },
          {
            subtitle: "5 классов глаголов: мнемоника «НТКПД»",
            explanation: "Запомните 5 классов по первым буквам глаголов-образцов: Nést-Tisknout-Kupovat-Prosit-Dělat = НТКПД = «Нести Тяжёлый Кусок Пирога Домой». Каждый класс определяется окончанием 3-го лица: -e, -ne, -je, -í, -á.",
            examples: [
              { czech: "1. Nést → nese (-e)", russian: "Н = Нести. Он несёт = nese. Окончание -e." },
              { czech: "2. Tisknout → tiskne (-ne)", russian: "Т = Тисknout. Он жмёт = tiskne. Окончание -ne." },
              { czech: "3. Kupovat → kupuje (-je)", russian: "К = Купovat. Он покупает = kupuje. Окончание -je." },
              { czech: "4. Prosit → prosí (-í)", russian: "П = Просit. Он просит = prosí. Окончание -í." },
              { czech: "5. Dělat → dělá (-á)", russian: "Д = Дělat. Он делает = dělá. Окончание -á." },
              { czech: "Мнемоника: «Нести Тяжёлый Кусок Пирога Домой»", russian: "НТКПД → nést, tisknout, kupovat, prosit, dělat" }
            ]
          },
          {
            subtitle: "Окончания по классам: ритм",
            explanation: "Запомните окончания каждого класса ритмически. Проговаривайте вслух: «-u, -eš, -e, -eme, -ete, -ou» (1-й класс) и т.д.",
            examples: [
              { czech: "1-й: -u, -eš, -e, -eme, -ete, -ou", russian: "nesu, neseš, nese, neseme, nesete, nesou" },
              { czech: "2-й: -nu, -neš, -ne, -neme, -nete, -nou", russian: "tisknu, tiskneš, tiskne, tiskneme, tisknete, tisknou" },
              { czech: "3-й: -uji, -uješ, -uje, -ujeme, -ujete, -ují", russian: "kupuji, kupuješ, kupuje, kupujeme, kupujete, kupují" },
              { czech: "4-й: -ím, -íš, -í, -íme, -íte, -í", russian: "prosím, prosíš, prosí, prosíme, prosíte, prosí" },
              { czech: "5-й: -ám, -áš, -á, -áme, -áte, -ají", russian: "dělám, děláš, dělá, děláme, děláte, dělají" },
              { czech: "Совет: 4-й и 5-й самые простые — окончания одинаковые!", russian: "4-й: всё на -í. 5-й: всё на -á. Легко запомнить." }
            ]
          },
          {
            subtitle: "Как быстро определить класс нового глагола",
            explanation: "Алгоритм: 1) Посмотрите на инфинитив. 2) -ovat → 3-й класс (всегда!). 3) -it/-ět/-et → скорее всего 4-й класс. 4) -at (не -ovat) → скорее всего 5-й класс. 5) -nout → 2-й класс. 6) Остальное → 1-й класс или неправильный.",
            examples: [
              { czech: "-ovat → 3-й: pracovat, studovat, telefonovat", russian: "Все глаголы на -ovat → класс 3. Без исключений!" },
              { czech: "-it → 4-й: mluvit, učit, vařit, platit", russian: "Большинство глаголов на -it → класс 4." },
              { czech: "-ět → 4-й: rozumět, vidět, slyšet", russian: "Глаголы на -ět → класс 4." },
              { czech: "-at → 5-й: dělat, volat, hledat, čekat", russian: "Глаголы на -at (не -ovat!) → класс 5." },
              { czech: "-nout → 2-й: zapomenout, začít (začne!)", russian: "Глаголы на -nout → класс 2." },
              { czech: "Неправильные: být, jíst, moci, jít, chtít", russian: "Эти глаголы нужно запоминать отдельно." }
            ]
          },
          {
            subtitle: "Прошедшее время: простое правило",
            explanation: "Прошедшее время одинаково для ВСЕХ классов: l-причастие + jsem/jsi/jsme/jste. Род причастия: муж. -l, жен. -la, ср. -lo, мн. -li/-ly/-la. Мнемоника: «Л-причастие + Я-есть».",
            examples: [
              { czech: "dělat → dělal/dělala/dělalo + jsem/jsi/...", russian: "делать → делал(а) + jsem = я делал(а)" },
              { czech: "mluvit → mluvil/mluvila + jsem", russian: "говорить → говорил(а) + jsem" },
              { czech: "Муж.: Šel jsem. Жен.: Šla jsem.", russian: "Род причастия зависит от пола говорящего!" },
              { czech: "Мн.: Šli jsme (муж.). Šly jsme (жен.).", russian: "Во мн.ч. тоже различается род: -li/-ly" },
              { czech: "3-е лицо БЕЗ jsem: On šel. Ona šla.", russian: "В 3-м лице вспомогательный глагол не нужен!" },
              { czech: "Совет: l-причастие = инфинитив без -t + l", russian: "dělat → děla + l = dělal. Просто!" }
            ]
          },
          {
            subtitle: "Будущее время: два правила",
            explanation: "Правило 1: Несовершенный глагол → budu + инфинитив. Правило 2: Совершенный глагол → настоящее время = будущее. Мнемоника: «Несовершенный = Буду + делать. Совершенный = Сделаю (без budu!)».",
            examples: [
              { czech: "Несов.: budu dělat, budu psát, budu vařit", russian: "Буду делать, буду писать, буду готовить" },
              { czech: "Сов.: udělám, napíšu, uvařím", russian: "Сделаю, напишу, приготовлю (без budu!)" },
              { czech: "ОШИБКА: budu udělat, budu napsat", russian: "НИКОГДА budu + совершенный глагол!" },
              { czech: "Как отличить вид? Приставка = совершенный", russian: "psát (несов.) → napsat (сов., приставка na-)" },
              { czech: "Совет: если можно добавить 'сейчас' → несовершенный", russian: "Сейчас пишу (píšu) → несов. Напишу (napíšu) → сов." }
            ]
          }
        ]
      }
    ]
  };

  // Export for browser
  if (typeof window !== 'undefined') {
    window.GRAMMAR_DATA = GRAMMAR_DATA;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = GRAMMAR_DATA;
  }
})();