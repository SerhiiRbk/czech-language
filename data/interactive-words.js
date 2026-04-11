// data/interactive-words.js — Расширенный пул слов для интерактивных упражнений
// Каждое слово: { word, vzor, gender, stem } — stem = основа для склонения
(function () {
  var INTERACTIVE_WORDS = {
    "pán": [
      { word: "pán", stem: "pán" }, { word: "soused", stem: "soused" }, { word: "student", stem: "student" },
      { word: "doktor", stem: "doktor" }, { word: "syn", stem: "syn" }, { word: "Čech", stem: "Čech" },
      { word: "bratr", stem: "bratr" }, { word: "manžel", stem: "manžel" }, { word: "dědeček", stem: "dědeč" },
      { word: "vnuk", stem: "vnuk" }, { word: "tchán", stem: "tchán" }, { word: "kamarád", stem: "kamarád" },
      { word: "inženýr", stem: "inženýr" }, { word: "profesor", stem: "profesor" }, { word: "ministr", stem: "ministr" },
      { word: "prezident", stem: "prezident" }, { word: "pilot", stem: "pilot" }, { word: "trenér", stem: "trenér" },
      { word: "šéf", stem: "šéf" }, { word: "Němec", stem: "Němc" }, { word: "Rus", stem: "Rus" },
      { word: "Polák", stem: "Polák" }, { word: "Slovák", stem: "Slovák" }, { word: "Angličan", stem: "Angličan" },
      { word: "Američan", stem: "Američan" }, { word: "Ukrajinec", stem: "Ukrajinc" }, { word: "cizinec", stem: "cizinc" },
      { word: "chlapec", stem: "chlapc" }, { word: "otec", stem: "otc" }, { word: "lékař", stem: "lékař" },
      { word: "zubař", stem: "zubař" }, { word: "prodavač", stem: "prodavač" }, { word: "řidič", stem: "řidič" },
      { word: "policista", stem: "policist" }, { word: "sportovec", stem: "sportovc" }, { word: "zpěvák", stem: "zpěvák" },
      { word: "herec", stem: "herc" }, { word: "právník", stem: "právník" }, { word: "účetní", stem: "účetn" },
      { word: "voják", stem: "voják" }, { word: "hasič", stem: "hasič" }, { word: "kuchař", stem: "kuchař" },
      { word: "číšník", stem: "číšník" }, { word: "zedník", stem: "zedník" }, { word: "malíř", stem: "malíř" },
      { word: "tesař", stem: "tesař" }, { word: "elektrikář", stem: "elektrikář" }, { word: "instalatér", stem: "instalatér" },
      { word: "programátor", stem: "programátor" }, { word: "učitel", stem: "učitel" }, { word: "ředitel", stem: "ředitel" }
    ],
    "muž": [
      { word: "muž", stem: "muž" }, { word: "učitel", stem: "učitel" }, { word: "přítel", stem: "přítel" },
      { word: "prodavač", stem: "prodavač" }, { word: "řidič", stem: "řidič" }, { word: "průvodce", stem: "průvodc" },
      { word: "lékař", stem: "lékař" }, { word: "kuchař", stem: "kuchař" }, { word: "zubař", stem: "zubař" },
      { word: "malíř", stem: "malíř" }, { word: "tesař", stem: "tesař" }, { word: "hasič", stem: "hasič" },
      { word: "strážce", stem: "strážc" }, { word: "soudce", stem: "soudc" }, { word: "znalec", stem: "znalc" },
      { word: "chlapec", stem: "chlapc" }, { word: "otec", stem: "otc" }, { word: "kupec", stem: "kupc" },
      { word: "ovec", stem: "ovc" }, { word: "letec", stem: "letc" }
    ],
    "hrad": [
      { word: "hrad", stem: "hrad" }, { word: "obchod", stem: "obchod" }, { word: "dům", stem: "dom" },
      { word: "stůl", stem: "stol" }, { word: "vlak", stem: "vlak" }, { word: "telefon", stem: "telefon" },
      { word: "autobus", stem: "autobus" }, { word: "počítač", stem: "počítač" }, { word: "obraz", stem: "obraz" },
      { word: "kostel", stem: "kostel" }, { word: "hotel", stem: "hotel" }, { word: "most", stem: "most" },
      { word: "les", stem: "les" }, { word: "park", stem: "park" }, { word: "strom", stem: "strom" },
      { word: "svět", stem: "svět" }, { word: "rok", stem: "rok" }, { word: "měsíc", stem: "měsíc" },
      { word: "den", stem: "dn" }, { word: "čas", stem: "čas" }, { word: "problém", stem: "problém" },
      { word: "projekt", stem: "projekt" }, { word: "dokument", stem: "dokument" }, { word: "formulář", stem: "formulář" },
      { word: "pas", stem: "pas" }, { word: "doklad", stem: "doklad" }, { word: "účet", stem: "účet" },
      { word: "recept", stem: "recept" }, { word: "balík", stem: "balík" }, { word: "dopis", stem: "dopis" },
      { word: "klíč", stem: "klíč" }, { word: "nůž", stem: "nož" }, { word: "koš", stem: "koš" },
      { word: "pokoj", stem: "pokoj" }, { word: "byt", stem: "byt" }, { word: "nájem", stem: "nájem" },
      { word: "plat", stem: "plat" }, { word: "oběd", stem: "oběd" }, { word: "chleba", stem: "chleb" },
      { word: "sýr", stem: "sýr" }, { word: "čaj", stem: "čaj" }, { word: "dort", stem: "dort" },
      { word: "salát", stem: "salát" }, { word: "guláš", stem: "guláš" }, { word: "knedlík", stem: "knedlík" },
      { word: "deštník", stem: "deštník" }, { word: "batoh", stem: "batoh" }, { word: "svetr", stem: "svetr" },
      { word: "kabát", stem: "kabát" }, { word: "klobouk", stem: "klobouk" }
    ],
    "stroj": [
      { word: "stroj", stem: "stroj" }, { word: "počítač", stem: "počítač" }, { word: "klíč", stem: "klíč" },
      { word: "nůž", stem: "nůž" }, { word: "koš", stem: "koš" }, { word: "pokoj", stem: "pokoj" },
      { word: "peníz", stem: "peníz" }, { word: "míč", stem: "míč" }, { word: "meč", stem: "meč" },
      { word: "plášť", stem: "plášť" }, { word: "olej", stem: "olej" }, { word: "čaj", stem: "čaj" },
      { word: "kraj", stem: "kraj" }, { word: "ráj", stem: "ráj" }, { word: "zvyk", stem: "zvyk" },
      { word: "cíl", stem: "cíl" }, { word: "tanec", stem: "tanc" }, { word: "konec", stem: "konc" },
      { word: "přístroj", stem: "přístroj" }, { word: "nástroj", stem: "nástroj" }
    ],
    "předseda": [
      { word: "předseda", stem: "předsed" }, { word: "kolega", stem: "koleg" }, { word: "husita", stem: "husit" },
      { word: "starosta", stem: "starost" }, { word: "houslista", stem: "houslist" }, { word: "turista", stem: "turist" },
      { word: "policista", stem: "policist" }, { word: "fotbalista", stem: "fotbalist" }, { word: "cyklista", stem: "cyklist" },
      { word: "pianista", stem: "pianist" }, { word: "specialista", stem: "specialist" }, { word: "optimista", stem: "optimist" },
      { word: "pesimista", stem: "pesimist" }, { word: "kapitalista", stem: "kapitalist" }, { word: "socialista", stem: "socialist" },
      { word: "komunista", stem: "komunist" }, { word: "terorista", stem: "terorist" }, { word: "bandita", stem: "bandit" },
      { word: "automobilista", stem: "automobilist" }, { word: "hokejista", stem: "hokejist" }
    ],
    "soudce": [
      { word: "soudce", stem: "soudc" }, { word: "správce", stem: "správc" }, { word: "zástupce", stem: "zástupc" },
      { word: "vůdce", stem: "vůdc" }, { word: "dárce", stem: "dárc" }, { word: "obránce", stem: "obránc" },
      { word: "rádce", stem: "rádc" }, { word: "průvodce", stem: "průvodc" }, { word: "strážce", stem: "strážc" },
      { word: "tvůrce", stem: "tvůrc" }, { word: "znalce", stem: "znalc" }, { word: "příjemce", stem: "příjemc" },
      { word: "odesílatel", stem: "odesílatel" }, { word: "původce", stem: "původc" }, { word: "záchrance", stem: "záchranc" },
      { word: "ochránce", stem: "ochránc" }, { word: "pronásledovatel", stem: "pronásledovatel" },
      { word: "pěstounce", stem: "pěstounc" }, { word: "vládce", stem: "vládc" }, { word: "lovce", stem: "lovc" }
    ],
    "žena": [
      { word: "žena", stem: "žen" }, { word: "sestra", stem: "sestr" }, { word: "škola", stem: "škol" },
      { word: "kniha", stem: "knih" }, { word: "práce", stem: "prác" }, { word: "voda", stem: "vod" },
      { word: "matka", stem: "matk" }, { word: "babička", stem: "babičk" }, { word: "dcera", stem: "dcer" },
      { word: "teta", stem: "tet" }, { word: "vnučka", stem: "vnučk" }, { word: "kamarádka", stem: "kamarádk" },
      { word: "učitelka", stem: "učitelk" }, { word: "prodavačka", stem: "prodavačk" }, { word: "lékařka", stem: "lékařk" },
      { word: "manželka", stem: "manželk" }, { word: "přítelkyně", stem: "přítelkyn" }, { word: "sousedka", stem: "sousedk" },
      { word: "holka", stem: "holk" }, { word: "žákyně", stem: "žákyn" }, { word: "cena", stem: "cen" },
      { word: "sleva", stem: "slev" }, { word: "barva", stem: "barv" }, { word: "bunda", stem: "bund" },
      { word: "taška", stem: "tašk" }, { word: "košile", stem: "košil" }, { word: "sukně", stem: "sukn" },
      { word: "bota", stem: "bot" }, { word: "čepice", stem: "čepic" }, { word: "rukavice", stem: "rukavic" },
      { word: "kuchyně", stem: "kuchyn" }, { word: "zahrada", stem: "zahrad" }, { word: "ulice", stem: "ulic" },
      { word: "nemocnice", stem: "nemocnic" }, { word: "restaurace", stem: "restaurac" }, { word: "stanice", stem: "stanic" },
      { word: "zastávka", stem: "zastávk" }, { word: "pošta", stem: "pošt" }, { word: "banka", stem: "bank" },
      { word: "lékárna", stem: "lékárn" }, { word: "pekárna", stem: "pekárn" }, { word: "kavárna", stem: "kavárn" },
      { word: "hodina", stem: "hodin" }, { word: "minuta", stem: "minut" }, { word: "koruna", stem: "korun" },
      { word: "stránka", stem: "stránk" }, { word: "otázka", stem: "otázk" }, { word: "odpověď", stem: "odpověd" },
      { word: "chyba", stem: "chyb" }, { word: "rada", stem: "rad" }, { word: "pomoc", stem: "pomoc" }
    ],
    "růže": [
      { word: "růže", stem: "růž" }, { word: "ulice", stem: "ulic" }, { word: "kancelář", stem: "kancelář" },
      { word: "restaurace", stem: "restaurac" }, { word: "stanice", stem: "stanic" }, { word: "přítelkyně", stem: "přítelkyn" },
      { word: "nemocnice", stem: "nemocnic" }, { word: "učebnice", stem: "učebnic" }, { word: "lavice", stem: "lavic" },
      { word: "skříně", stem: "skřín" }, { word: "tabule", stem: "tabul" }, { word: "chvíle", stem: "chvíl" },
      { word: "duše", stem: "duš" }, { word: "práce", stem: "prác" }, { word: "ovce", stem: "ovc" },
      { word: "opice", stem: "opic" }, { word: "slepice", stem: "slepic" }, { word: "silnice", stem: "silnic" },
      { word: "hranice", stem: "hranic" }, { word: "tradice", stem: "tradic" }
    ],
    "píseň": [
      { word: "píseň", stem: "písn" }, { word: "báseň", stem: "básn" }, { word: "daň", stem: "dan" },
      { word: "tramvaj", stem: "tramvaj" }, { word: "skříň", stem: "skřín" }, { word: "zeď", stem: "zd" },
      { word: "postel", stem: "postel" }, { word: "obuv", stem: "obuv" }, { word: "mrkev", stem: "mrkv" },
      { word: "krev", stem: "krv" }, { word: "myš", stem: "myš" }, { word: "loď", stem: "lod" },
      { word: "sůl", stem: "sol" }, { word: "odpověď", stem: "odpověd" }, { word: "pečeť", stem: "pečet" },
      { word: "přízeň", stem: "přízn" }, { word: "dlaň", stem: "dlan" }, { word: "hůl", stem: "hol" },
      { word: "tkáň", stem: "tkán" }, { word: "labuť", stem: "labut" }
    ],
    "kost": [
      { word: "kost", stem: "kost" }, { word: "radost", stem: "radost" }, { word: "nemoc", stem: "nemoc" },
      { word: "věc", stem: "věc" }, { word: "noc", stem: "noc" }, { word: "pomoc", stem: "pomoc" },
      { word: "moc", stem: "moc" }, { word: "řeč", stem: "řeč" }, { word: "mysl", stem: "mysl" },
      { word: "oběť", stem: "oběť" }, { word: "smrt", stem: "smrt" }, { word: "paměť", stem: "paměť" },
      { word: "ctnost", stem: "ctnost" }, { word: "vlastnost", stem: "vlastnost" }, { word: "možnost", stem: "možnost" },
      { word: "schopnost", stem: "schopnost" }, { word: "příležitost", stem: "příležitost" }, { word: "společnost", stem: "společnost" },
      { word: "činnost", stem: "činnost" }, { word: "budoucnost", stem: "budoucnost" }
    ],
    "město": [
      { word: "město", stem: "měst" }, { word: "auto", stem: "aut" }, { word: "okno", stem: "okn" },
      { word: "jídlo", stem: "jídl" }, { word: "pivo", stem: "piv" }, { word: "kino", stem: "kin" },
      { word: "divadlo", stem: "divadl" }, { word: "muzeum", stem: "muze" }, { word: "centrum", stem: "centr" },
      { word: "metro", stem: "metr" }, { word: "rádio", stem: "rádi" }, { word: "video", stem: "vide" },
      { word: "maso", stem: "mas" }, { word: "máslo", stem: "másl" }, { word: "mléko", stem: "mlék" },
      { word: "vejce", stem: "vejc" }, { word: "ovoce", stem: "ovoc" }, { word: "jablko", stem: "jablk" },
      { word: "víno", stem: "vín" }, { word: "pečivo", stem: "pečiv" }, { word: "křeslo", stem: "křesl" },
      { word: "zrcadlo", stem: "zrcadl" }, { word: "světlo", stem: "světl" }, { word: "sedadlo", stem: "sedadl" },
      { word: "letadlo", stem: "letadl" }, { word: "kolo", stem: "kol" }, { word: "pero", stem: "per" },
      { word: "číslo", stem: "čísl" }, { word: "slovo", stem: "slov" }, { word: "místo", stem: "míst" },
      { word: "právo", stem: "práv" }, { word: "léto", stem: "lét" }, { word: "ráno", stem: "rán" },
      { word: "odpoledne", stem: "odpoledne" }, { word: "středisko", stem: "středisk" }, { word: "letiště", stem: "letišt" },
      { word: "parkoviště", stem: "parkovišt" }, { word: "hřiště", stem: "hřišt" }, { word: "srdce", stem: "srdc" },
      { word: "moře", stem: "moř" }, { word: "pole", stem: "pol" }, { word: "lůžko", stem: "lůžk" },
      { word: "ložisko", stem: "ložisk" }, { word: "středisko", stem: "středisk" }, { word: "stanoviště", stem: "stanovišt" },
      { word: "pracoviště", stem: "pracovišt" }, { word: "bydliště", stem: "bydlišt" }, { word: "sídliště", stem: "sídlišt" },
      { word: "tričko", stem: "tričk" }, { word: "kolečko", stem: "kolečk" }
    ],
    "moře": [
      { word: "moře", stem: "moř" }, { word: "srdce", stem: "srdc" }, { word: "letiště", stem: "letišt" },
      { word: "parkoviště", stem: "parkovišt" }, { word: "hřiště", stem: "hřišt" }, { word: "pole", stem: "pol" },
      { word: "slunce", stem: "slunc" }, { word: "vejce", stem: "vejc" }, { word: "ovoce", stem: "ovoc" },
      { word: "lůže", stem: "lůž" }, { word: "prostranství", stem: "prostranstv" }, { word: "bojiště", stem: "bojišt" },
      { word: "tržiště", stem: "tržišt" }, { word: "středomoří", stem: "středomoř" }, { word: "zámoří", stem: "zámoř" },
      { word: "pobřeží", stem: "pobřež" }, { word: "podloží", stem: "podlož" }, { word: "nábřeží", stem: "nábřež" },
      { word: "souostroví", stem: "souostrov" }, { word: "pohoří", stem: "pohoř" }
    ],
    "kuře": [
      { word: "kuře", stem: "kuř" }, { word: "kotě", stem: "kot" }, { word: "štěně", stem: "štěn" },
      { word: "děvče", stem: "děvč" }, { word: "zvíře", stem: "zvíř" }, { word: "dítě", stem: "dít" },
      { word: "tele", stem: "tel" }, { word: "prase", stem: "pras" }, { word: "hříbě", stem: "hříb" },
      { word: "jehně", stem: "jehn" }, { word: "sele", stem: "sel" }, { word: "house", stem: "hous" },
      { word: "vnouče", stem: "vnouč" }, { word: "novorozeně", stem: "novorozen" }, { word: "nemluvně", stem: "nemluvn" },
      { word: "batole", stem: "batol" }, { word: "mládě", stem: "mláď" }, { word: "rajče", stem: "rajč" },
      { word: "koště", stem: "košt" }, { word: "kníže", stem: "kníž" }
    ],
    "stavení": [
      { word: "stavení", stem: "staven" }, { word: "nádraží", stem: "nádraž" }, { word: "náměstí", stem: "náměst" },
      { word: "poschodí", stem: "poschod" }, { word: "umění", stem: "uměn" }, { word: "cvičení", stem: "cvičen" },
      { word: "vzdělání", stem: "vzdělan" }, { word: "bydlení", stem: "bydlen" }, { word: "vaření", stem: "vařen" },
      { word: "čtení", stem: "čten" }, { word: "psaní", stem: "psan" }, { word: "spaní", stem: "span" },
      { word: "počasí", stem: "počas" }, { word: "pondělí", stem: "ponděl" }, { word: "úterý", stem: "úter" },
      { word: "poledne", stem: "poledne" }, { word: "přízemí", stem: "přízem" }, { word: "podzemí", stem: "podzem" },
      { word: "nadzemí", stem: "nadzem" }, { word: "zázemí", stem: "zázem" }
    ]
  };

  var INTERACTIVE_ADJECTIVES = {
    "tvrdý": [
      { word: "nový", stem: "nov" }, { word: "starý", stem: "star" }, { word: "dobrý", stem: "dobr" },
      { word: "špatný", stem: "špatn" }, { word: "velký", stem: "velk" }, { word: "malý", stem: "mal" },
      { word: "mladý", stem: "mlad" }, { word: "krásný", stem: "krásn" }, { word: "hezký", stem: "hezk" },
      { word: "ošklivý", stem: "oškliv" }, { word: "drahý", stem: "drah" }, { word: "levný", stem: "levn" },
      { word: "rychlý", stem: "rychl" }, { word: "pomalý", stem: "pomal" }, { word: "teplý", stem: "tepl" },
      { word: "studený", stem: "studen" }, { word: "zdravý", stem: "zdrav" }, { word: "nemocný", stem: "nemocn" },
      { word: "bohatý", stem: "bohat" }, { word: "chudý", stem: "chud" }, { word: "vysoký", stem: "vysok" },
      { word: "nízký", stem: "nízk" }, { word: "dlouhý", stem: "dlouh" }, { word: "krátký", stem: "krátk" },
      { word: "široký", stem: "širok" }, { word: "úzký", stem: "úzk" }, { word: "těžký", stem: "těžk" },
      { word: "lehký", stem: "lehk" }, { word: "tmavý", stem: "tmav" }, { word: "světlý", stem: "světl" },
      { word: "čistý", stem: "čist" }, { word: "špinavý", stem: "špinav" }, { word: "mokrý", stem: "mokr" },
      { word: "suchý", stem: "such" }, { word: "tichý", stem: "tich" }, { word: "hlasitý", stem: "hlasit" },
      { word: "silný", stem: "siln" }, { word: "slabý", stem: "slab" }, { word: "chytrý", stem: "chytr" },
      { word: "hloupý", stem: "hloup" }, { word: "hodný", stem: "hodn" }, { word: "zlý", stem: "zl" },
      { word: "milý", stem: "mil" }, { word: "příjemný", stem: "příjemn" }, { word: "nepříjemný", stem: "nepříjemn" },
      { word: "zajímavý", stem: "zajímav" }, { word: "nudný", stem: "nudn" }, { word: "důležitý", stem: "důležit" },
      { word: "jednoduchý", stem: "jednoduch" }, { word: "složitý", stem: "složit" }
    ],
    "jarní": [
      { word: "jarní", stem: "jarn" }, { word: "letní", stem: "letn" }, { word: "zimní", stem: "zimn" },
      { word: "podzimní", stem: "podzimn" }, { word: "ranní", stem: "rann" }, { word: "večerní", stem: "večern" },
      { word: "denní", stem: "denn" }, { word: "noční", stem: "nočn" }, { word: "domácí", stem: "domác" },
      { word: "cizí", stem: "ciz" }, { word: "vedlejší", stem: "vedlejš" }, { word: "hlavní", stem: "hlavn" },
      { word: "poslední", stem: "posledn" }, { word: "první", stem: "prvn" }, { word: "přední", stem: "předn" },
      { word: "zadní", stem: "zadn" }, { word: "horní", stem: "horn" }, { word: "dolní", stem: "doln" },
      { word: "vnitřní", stem: "vnitřn" }, { word: "vnější", stem: "vnějš" }, { word: "osobní", stem: "osobn" },
      { word: "pracovní", stem: "pracovn" }, { word: "zdravotní", stem: "zdravotn" }, { word: "sportovní", stem: "sportovn" },
      { word: "moderní", stem: "modern" }
    ]
  };

  if (typeof window !== 'undefined') {
    window.INTERACTIVE_WORDS = INTERACTIVE_WORDS;
    window.INTERACTIVE_ADJECTIVES = INTERACTIVE_ADJECTIVES;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = INTERACTIVE_WORDS;
    module.exports.INTERACTIVE_ADJECTIVES = INTERACTIVE_ADJECTIVES;
  }
})();
