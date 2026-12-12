/* Leerhoek · Geschiedenis 1e jaar (Sapiens 1, Van In) · Hoofdstuk 1 en 2
   Data volgens de cursus: Ötzi 3300 v.C., oudheid 3500 v.C., middeleeuwen 476, vroegmoderne tijd 1492,
   moderne tijd 1789, hedendaagse tijd 1945. Mensensoorten volgens het werkboek (p. 36–37). */
window.HIST = {};

HIST.bronnen = {
  les: { naam: "Samenvatting examenleerstof geschiedenis (presentatie van Edis) + examenafspraken van de juf", url: "https://docs.google.com/presentation/d/1Z_ki0G3Fs2JEp9FbV8_oRqyFGR8OHvFwuRKhT_jf-AI/edit", land: "LES" },
  vanin: { naam: "Van In: Sapiens 1 (werkboek + Histokit), online oefenen via iDiddit", url: "https://www.vanin.be/secundair-onderwijs/geschiedenis/sapiens-graad-1/", land: "BE" },
  iceman: { naam: "Zuid-Tirools Archeologiemuseum (Bozen): het museum van Ötzi", url: "https://www.iceman.it/en/", land: "INT" }
};

/* ---------- Onderwerpen ---------- */
HIST.onderwerpen = [
  { id: "tijd", nr: 1, emoji: "🕰️", titel: "Wanneer leefde Ötzi? De tijdlijn", kort: "Hoofdstuk 1 · prehistorie en geschiedenis, de periodes en hun startdata (niet afronden!)",
    begrippen: ["otzi", "prehistorie", "geschiedenis", "schrift", "tijdlijn", "oudheid", "middeleeuwen", "vroegmodern", "modern", "hedendaags", "nietoveral"], spel: "tijdlijn" },
  { id: "rekenen", nr: 2, emoji: "🧮", titel: "Werken met tijd", kort: "Hoofdstuk 1 · eeuw en millennium bepalen, tijdbalk lezen, periodes herkennen",
    begrippen: ["vcnc", "eeuw", "millennium", "tijdbalk", "chronologisch"], spel: "rekenen" },
  { id: "ruimte", nr: 3, emoji: "🏔️", titel: "Waar leefde Ötzi?", kort: "Hoofdstuk 1 · vindplaats, ruraal en continentaal, feiten en hypotheses",
    begrippen: ["vindplaats", "ruraal", "stedelijk", "continentaal", "maritiem", "feit", "hypothese"], spel: "ruimte" },
  { id: "bronnen", nr: 4, emoji: "📜", titel: "Historische bronnen en historische werken", kort: "Hoofdstuk 1 · overblijfsel uit de tijd zelf of later gemaakt?",
    begrippen: ["hbron", "hwerk", "materieel", "geschreven"], spel: "bronnen" },
  { id: "domeinen", nr: 5, emoji: "🏛️", titel: "Maatschappelijke domeinen", kort: "Hoofdstuk 1 · politiek, economisch, sociaal en cultureel",
    begrippen: ["domeinen", "politiek", "economisch", "sociaal", "cultureel"], spel: "domeinen" },
  { id: "rechtop", nr: 6, emoji: "🚶", titel: "Waarom gingen mensen rechtop lopen?", kort: "Hoofdstuk 2 · klimaatverandering, savanne en handen vrij",
    begrippen: ["klimaat", "savanne", "rechtop"], spel: "rechtop" },
  { id: "soorten", nr: 7, emoji: "🧬", titel: "Wanneer leefden welke mensensoorten?", kort: "Hoofdstuk 2 · vier mensensoorten, evolutie en revolutie",
    begrippen: ["mensensoort", "australopithecus", "habilis", "ergaster", "sapiens", "evolutie", "revolutie"], spel: "soorten" },
  { id: "waar", nr: 8, emoji: "🌍", titel: "Waar kwamen mensensoorten voor?", kort: "Hoofdstuk 2 · ontstaan in Afrika, verspreid over de wereld",
    begrippen: ["afrika", "verspreiding"], spel: "waar" },
  { id: "overleven", nr: 9, emoji: "🔥", titel: "Hoe overleefden onze voorouders?", kort: "Hoofdstuk 2 · jagers-verzamelaars, werktuigen, vuur en de domeinen",
    begrippen: ["jagerverzamelaar", "nomade", "werktuig", "vuur"], spel: "overleven" }
];

/* ---------- Begrippen ---------- */
HIST.begrippen = {
  otzi: { titel: "Ötzi", def: "Ötzi is een man die rond 3300 v.C. leefde. Zijn bevroren lichaam (een mummie) werd in 1991 gevonden in de Ötztaler Alpen, op de grens van Italië en Oostenrijk.", uitleg: "Twee wandelaars vonden hem in het ijs. Omdat het ijs hem zo goed bewaarde, weten onderzoekers veel over hoe mensen 5000 jaar geleden leefden. Je kan hem bekijken in het museum van Bozen (Italië).", vb: ["koperen bijl", "boog en pijlenkoker", "kleding van dierenhuiden", "pijlpunt in zijn schouder"], tip: "Ötzi → ÖTZtaler Alpen.", bron: ["les", "iceman"] },
  prehistorie: { titel: "Prehistorie", def: "De prehistorie is de periode vóór de uitvinding van het schrift.", uitleg: "Uit de prehistorie zijn er geen geschreven bronnen, alleen materiële bronnen: werktuigen, botten, grotschilderingen, … Ötzi leefde in de prehistorie.", vb: ["vuistbijl", "grotschildering", "Ötzi"], tip: "PRE = vóór: vóór het schrift.", bron: ["les"] },
  geschiedenis: { titel: "Geschiedenis (als periode)", def: "De geschiedenis is de periode vanaf de uitvinding van het schrift, wanneer er ook geschreven bronnen zijn.", uitleg: "Ze begint met de oudheid (3500 v.C.) en loopt tot vandaag: oudheid, middeleeuwen, vroegmoderne tijd, moderne tijd en hedendaagse tijd.", vb: ["kleitabletten met spijkerschrift", "brieven", "kranten"], tip: "Geschiedenis = met GESCHREVEN bronnen.", bron: ["les"] },
  schrift: { titel: "Uitvinding van het schrift", def: "Het schrift werd rond 3500 v.C. uitgevonden in het Nabije Oosten (Mesopotamië). Het is de grens tussen prehistorie en geschiedenis.", uitleg: "Vanaf dan konden mensen dingen opschrijven. Daardoor hebben historici ook geschreven bronnen.", vb: ["spijkerschrift op kleitabletten", "hiërogliefen in Egypte"], tip: "Schrift = startschot van de geschiedenis.", bron: ["les"] },
  tijdlijn: { titel: "De tijdlijn (data van de cursus)", def: "Prehistorie → 3500 v.C. oudheid → 476 middeleeuwen → 1492 vroegmoderne tijd → 1789 moderne tijd → 1945 hedendaagse tijd.", uitleg: "Leer de data zoals in je werkboek (p. 17–18) en rond ze NIET af. Ötzi plaats je op 3300 v.C.", vb: ["3500 v.C.: uitvinding van het schrift", "476: einde West-Romeinse Rijk", "1492: Columbus bereikt Amerika", "1789: Franse Revolutie", "1945: einde Tweede Wereldoorlog"], tip: "Niet afronden: 476 is géén 500 en 1492 is géén 1500!", bron: ["les"] },
  oudheid: { titel: "Oudheid", def: "De oudheid loopt van 3500 v.C. (uitvinding van het schrift) tot 476 n.C.", uitleg: "De tijd van de eerste steden en rijken: Mesopotamië, Egypte, de Grieken en de Romeinen.", vb: ["piramides van Egypte", "Romeinse Rijk"], tip: "Oudheid start met het SCHRIFT.", bron: ["les"] },
  middeleeuwen: { titel: "Middeleeuwen", def: "De middeleeuwen lopen van 476 tot 1492.", uitleg: "Ze beginnen met het einde van het West-Romeinse Rijk (476). Denk aan ridders, kastelen, kloosters en steden met belforten.", vb: ["Karel de Grote", "Guldensporenslag (1302)"], tip: "Midden-eeuwen: tussen oudheid en vroegmoderne tijd.", bron: ["les"] },
  vroegmodern: { titel: "Vroegmoderne tijd", def: "De vroegmoderne tijd loopt van 1492 tot 1789.", uitleg: "Ze begint wanneer Columbus Amerika bereikt (1492). Tijd van ontdekkingsreizen, de boekdrukkunst en schilders als Rubens.", vb: ["ontdekkingsreizen", "Keizer Karel"], tip: "In 1492 zeilde Columbus de oceaan over.", bron: ["les"] },
  modern: { titel: "Moderne tijd", def: "De moderne tijd loopt van 1789 tot 1945.", uitleg: "Ze begint met de Franse Revolutie (1789). Tijd van fabrieken, treinen, het ontstaan van België (1830) en de wereldoorlogen.", vb: ["Franse Revolutie", "België onafhankelijk (1830)", "Eerste Wereldoorlog"], tip: "1789 = Franse Revolutie.", bron: ["les"] },
  hedendaags: { titel: "Hedendaagse tijd", def: "De hedendaagse tijd loopt van 1945 tot nu.", uitleg: "Ze begint na het einde van de Tweede Wereldoorlog (1945). Denk aan de eerste mens op de maan, de computer en de smartphone.", vb: ["eerste mens op de maan (1969)", "internet"], tip: "1945 = einde van de Tweede Wereldoorlog.", bron: ["les"] },
  nietoveral: { titel: "Prehistorie eindigt niet overal tegelijk", def: "De prehistorie eindigde niet overal op hetzelfde moment, omdat het schrift niet overal op hetzelfde moment gebruikt werd.", uitleg: "In Mesopotamië schreef men al rond 3500 v.C. In onze streken begon men pas veel later te schrijven, toen de Romeinen kwamen (rond het begin van onze jaartelling). Daarom leefde Ötzi (3300 v.C.) nog in de prehistorie, al was de oudheid in het Nabije Oosten al begonnen.", vb: ["Mesopotamië: geschiedenis vanaf ± 3500 v.C.", "onze streken: pas veel later"], tip: "Geen schrift = nog prehistorie, waar en wanneer ook.", bron: ["les"] },
  vcnc: { titel: "v.C. en n.C.", def: "v.C. betekent ‘vóór Christus’, n.C. betekent ‘na Christus’. Onze jaartelling begint bij de geboorte van Christus.", uitleg: "Vóór Christus tel je terug: 3500 v.C. is ouder dan 3300 v.C. Er is geen jaar 0: na 1 v.C. komt meteen 1 n.C.", vb: ["3300 v.C. (Ötzi)", "1302 n.C. (Guldensporenslag)"], tip: "v.C.: hoe GROTER het getal, hoe OUDER.", bron: ["les"] },
  eeuw: { titel: "Eeuw", def: "Een eeuw is een periode van 100 jaar.", uitleg: "De 1e eeuw n.C. loopt van 1 tot 100, de 15e eeuw van 1401 tot 1500. Snel rekenen: neem de honderdtallen en tel er 1 bij (1302 → 13 + 1 = 14e eeuw). Uitzondering: een rond jaartal zoals 1500 hoort nog bij de 15e eeuw. Vóór Christus werkt het net zo: 450 v.C. ligt in de 5e eeuw v.C.", vb: ["1302 → 14e eeuw", "2025 → 21e eeuw", "1500 → 15e eeuw", "450 v.C. → 5e eeuw v.C."], tip: "Honderdtallen + 1 (behalve bij ronde jaartallen).", bron: ["les"] },
  millennium: { titel: "Millennium", def: "Een millennium (of millenium) is een periode van 1000 jaar.", uitleg: "Het 1e millennium n.C. loopt van 1 tot 1000, het 3e van 2001 tot 3000. Rekenen: duizendtallen + 1 (behalve bij ronde jaartallen).", vb: ["2025 → 3e millennium", "1302 → 2e millennium", "3300 v.C. → 4e millennium v.C."], tip: "Mille = duizend.", bron: ["les"] },
  tijdbalk: { titel: "Tijdbalk", def: "Een tijdbalk is een lijn waarop je jaartallen en gebeurtenissen in de juiste volgorde en op de juiste afstand zet.", uitleg: "Elk stukje staat voor evenveel jaren (de schaal). Links staat het oudste, rechts het jongste.", vb: ["1 cm = 100 jaar"], tip: "Links = oud, rechts = nieuw.", bron: ["les"] },
  chronologisch: { titel: "Chronologisch", def: "Chronologisch betekent ‘in de volgorde van de tijd’: van oud naar nieuw.", uitleg: "Op een tijdlijn zet je gebeurtenissen chronologisch.", vb: ["prehistorie → oudheid → middeleeuwen"], tip: "Chronos = tijd (Grieks).", bron: ["les"] },
  vindplaats: { titel: "Vindplaats van Ötzi", def: "Ötzi werd gevonden in de Ötztaler Alpen, op de grens van Italië en Oostenrijk, hoog in de bergen (± 3200 m).", uitleg: "Situeren in de ruimte: Europa → de Alpen → grens Italië/Oostenrijk → Ötztaler Alpen. Een plek in de natuur, ver van steden en ver van de zee.", vb: ["Europa", "Alpen", "Italië/Oostenrijk"], tip: "Ötzi → ÖTZtaler Alpen.", bron: ["les", "iceman"] },
  ruraal: { titel: "Ruraal", def: "Ruraal betekent ‘op het platteland of in de natuur’: niet stedelijk.", uitleg: "Ötzi’s vindplaats is ruraal: hoog in de bergen, ver van een stad. Het tegenovergestelde is stedelijk.", vb: ["de Alpen", "een boerderij", "een bos"], tip: "RURaal = RUSTig platteland.", bron: ["les"] },
  stedelijk: { titel: "Stedelijk", def: "Stedelijk betekent ‘in of van de stad’: veel mensen en gebouwen dicht bij elkaar.", uitleg: "Het tegenovergestelde van ruraal.", vb: ["Brussel", "Antwerpen"], tip: "Stedelijk = STAD.", bron: ["les"] },
  continentaal: { titel: "Continentaal", def: "Continentaal betekent ‘op het vasteland, in het binnenland’: ver van de zee.", uitleg: "Ötzi’s vindplaats is continentaal: midden op het Europese vasteland. Het tegenovergestelde is maritiem.", vb: ["de Alpen", "Zwitserland"], tip: "Continentaal = CONTINENT = vasteland.", bron: ["les"] },
  maritiem: { titel: "Maritiem", def: "Maritiem betekent ‘aan of bij de zee’.", uitleg: "Het tegenovergestelde van continentaal.", vb: ["Oostende", "een havenstad"], tip: "Maritiem = MARE = zee (Latijn).", bron: ["les"] },
  feit: { titel: "Feit", def: "Een feit is iets wat zeker is en bewezen werd door onderzoek.", uitleg: "Bij Ötzi: onderzoekers hebben het gezien of gemeten.", vb: ["er zat een pijlpunt in zijn schouder", "hij had een koperen bijl bij zich"], tip: "Feit = ZEKER.", bron: ["les"] },
  hypothese: { titel: "Hypothese", def: "Een hypothese is een veronderstelling zonder 100% bewijs.", uitleg: "Onderzoekers denken dat het zo kan zijn, maar ze zijn het niet zeker. Je herkent het vaak aan woorden als ‘misschien’, ‘waarschijnlijk’, ‘we denken dat’.", vb: ["waarom hij gedood werd", "dat hij een herder was"], tip: "Hypothese = MISSCHIEN.", bron: ["les"] },
  hbron: { titel: "Historische bron", def: "Een historische bron is een overblijfsel uit de tijd zelf.", uitleg: "Het werd gemaakt of gebruikt in de periode die je onderzoekt. Historici halen er informatie uit.", vb: ["Ötzi’s koperen bijl", "een grotschildering", "een brief uit 1500"], tip: "Bron = UIT die tijd.", bron: ["les", "vanin"] },
  hwerk: { titel: "Historisch werk", def: "Een historisch werk is later gemaakt door onderzoekers, op basis van bronnen.", uitleg: "Het vertelt over het verleden, maar komt niet uit die tijd zelf.", vb: ["je handboek", "een documentaire over Ötzi", "een reconstructie van Ötzi in het museum"], tip: "Werk = LATER gemaakt, OVER die tijd.", bron: ["les", "vanin"] },
  materieel: { titel: "Materiële bron", def: "Een materiële bron is een voorwerp, gebouw of overblijfsel zonder tekst.", uitleg: "Uit de prehistorie zijn er alleen materiële bronnen, want er was nog geen schrift.", vb: ["vuistbijl", "botten", "Ötzi’s kleding"], tip: "Materieel = iets wat je kan VASTNEMEN.", bron: ["les"] },
  geschreven: { titel: "Geschreven bron", def: "Een geschreven bron is een bron met tekst.", uitleg: "Die bestaan pas vanaf de uitvinding van het schrift (3500 v.C.).", vb: ["kleitablet met spijkerschrift", "een oude brief", "een krant"], tip: "Geschreven = met LETTERS of tekens.", bron: ["les"] },
  domeinen: { titel: "Maatschappelijke domeinen", def: "Een samenleving bekijk je vanuit 4 domeinen: politiek, economisch, sociaal en cultureel.", uitleg: "Zo deel je alles wat mensen doen netjes in. Bekijk het schema in je Histokit (p. 153).", vb: ["politiek: wie heeft de macht?", "economisch: hoe verdienen ze de kost?", "sociaal: hoe leven ze samen?", "cultureel: wat denken, geloven en maken ze?"], tip: "P-E-S-C: Politiek, Economisch, Sociaal, Cultureel.", bron: ["les", "vanin"] },
  politiek: { titel: "Politiek domein", def: "Het politieke domein gaat over macht en bestuur: wie de leiding heeft, regels maakt en beslist.", uitleg: "Ook oorlog, vrede en conflicten tussen groepen horen hierbij.", vb: ["een leider van de groep", "wetten", "oorlog"], tip: "Politiek = MACHT.", bron: ["les"] },
  economisch: { titel: "Economisch domein", def: "Het economische domein gaat over hoe mensen in hun levensonderhoud voorzien: voedsel, werk, productie en handel.", uitleg: "In de prehistorie: jagen, verzamelen, werktuigen maken en later landbouw.", vb: ["jagen op steenbokken", "ruilhandel", "werktuigen maken"], tip: "Economisch = de KOST verdienen.", bron: ["les"] },
  sociaal: { titel: "Sociaal domein", def: "Het sociale domein gaat over hoe mensen samenleven: in groepen of families, en hoe ze met elkaar omgaan.", uitleg: "Ook de verschillen tussen mensen (rijk en arm) en zorg voor elkaar horen hierbij.", vb: ["samenleven in een familiegroep", "zorgen voor zieken"], tip: "Sociaal = SAMEN leven.", bron: ["les"] },
  cultureel: { titel: "Cultureel domein", def: "Het culturele domein gaat over wat mensen denken, geloven, weten en maken: geloof, kunst, taal, kennis en gewoonten.", uitleg: "In de prehistorie: grotschilderingen, beeldjes, versieringen en het begraven van doden.", vb: ["grotschilderingen", "geloof", "muziek"], tip: "Cultureel = KUNST, GELOOF en KENNIS.", bron: ["les"] },
  klimaat: { titel: "Klimaatverandering in Oost-Afrika", def: "Miljoenen jaren geleden werd het klimaat in Oost-Afrika droger. Bossen maakten plaats voor savanne.", uitleg: "De voorouders van de mens konden minder in bomen leven en moesten zich over open vlakten verplaatsen.", vb: ["droger klimaat", "minder bomen"], tip: "Droger → minder bos → savanne.", bron: ["les"] },
  savanne: { titel: "Savanne", def: "Een savanne is een open grasvlakte met hier en daar een boom.", uitleg: "Op de savanne was het belangrijk om over het hoge gras te kunnen kijken.", vb: ["Oost-Afrika", "Serengeti"], tip: "Savanne = veel gras, weinig bomen.", bron: ["les"] },
  rechtop: { titel: "Waarom rechtop lopen?", def: "Door de klimaatverandering leefden de eerste mensensoorten op de savanne. Rechtop lopen had daar voordelen: je handen waren vrij en je kon verder kijken.", uitleg: "Met vrije handen kon je voedsel en kinderen dragen en werktuigen gebruiken. Rechtop zag je gevaar en prooi boven het gras, kreeg je minder zon op je lichaam en kon je zuiniger lange afstanden lopen.", vb: ["handen vrij voor werktuigen", "over het gras kijken"], tip: "Rechtop = HANDEN vrij + VER kijken.", bron: ["les"] },
  mensensoort: { titel: "Mensensoorten (werkboek p. 36–37)", def: "Australopithecus (± 3,5 miljoen jaar geleden) → Homo habilis (± 2 miljoen) → Homo ergaster (± 1,6 miljoen) → Homo sapiens (± 27.000 jaar geleden).", uitleg: "Er waren verschillende mensensoorten na elkaar en soms naast elkaar. Ze veranderden heel langzaam: dat is evolutie. Leer de data zoals in je werkboek.", vb: ["Australopithecus", "Homo habilis", "Homo ergaster", "Homo sapiens"], tip: "A-H-E-S: Aap, Handig, Ergaster (werkman), Sapiens (verstandig).", bron: ["les"] },
  australopithecus: { titel: "Australopithecus", def: "De Australopithecus leefde ± 3,5 miljoen jaar geleden in Afrika. Hij liep al rechtop maar klom ook nog in bomen.", uitleg: "De naam betekent ‘zuidelijke aap’. Hij had nog een kleine hersenpan. Het bekendste skelet heet Lucy.", vb: ["Lucy"], tip: "Austral = zuid, pithecus = aap.", bron: ["les"] },
  habilis: { titel: "Homo habilis", def: "Homo habilis leefde ± 2 miljoen jaar geleden in Afrika en maakte de eerste eenvoudige stenen werktuigen.", uitleg: "Habilis betekent ‘handig’: de handige mens.", vb: ["hakstenen"], tip: "Habilis = handig (vgl. ‘habiel’).", bron: ["les"] },
  ergaster: { titel: "Homo ergaster", def: "Homo ergaster leefde ± 1,6 miljoen jaar geleden. Hij maakte betere werktuigen, zoals de vuistbijl.", uitleg: "Ergaster betekent ‘werkman’. Mensen van dit type trokken als eersten uit Afrika weg.", vb: ["vuistbijl"], tip: "Ergaster = werkman.", bron: ["les"] },
  sapiens: { titel: "Homo sapiens", def: "Homo sapiens (volgens het werkboek ± 27.000 jaar geleden) is de ‘verstandige mens’: onze eigen soort.", uitleg: "Homo sapiens verspreidde zich over de hele wereld, maakte grotschilderingen en verfijnde werktuigen. Ötzi was ook een Homo sapiens.", vb: ["grotschilderingen", "Ötzi"], tip: "Sapiens = verstandig/wijs.", bron: ["les"] },
  evolutie: { titel: "Evolutie", def: "Evolutie is een geleidelijke, trage verandering over een heel lange tijd.", uitleg: "Mensensoorten veranderden over miljoenen jaren heel langzaam.", vb: ["van Australopithecus naar Homo sapiens"], tip: "Evolutie = LANGZAAM, stap voor stap.", bron: ["les"] },
  revolutie: { titel: "Revolutie", def: "Een revolutie is een snelle, ingrijpende verandering: een plotselinge omwenteling.", uitleg: "Op korte tijd verandert er heel veel.", vb: ["Franse Revolutie (1789)", "de komst van internet en smartphones"], tip: "Revolutie = SNEL en GROOT.", bron: ["les"] },
  afrika: { titel: "Afrika: wieg van de mensheid", def: "Alle mensensoorten zijn ontstaan in Afrika.", uitleg: "Daarom noemt men Afrika de ‘wieg van de mensheid’. De Australopithecus en Homo habilis leefden alleen in Afrika.", vb: ["Oost-Afrika", "Lucy in Ethiopië"], tip: "Alles begon in Afrika.", bron: ["les"] },
  verspreiding: { titel: "Verspreiding over de wereld", def: "Vanuit Afrika verspreidden mensen zich over de wereld: eerst naar Azië en Europa, later naar Australië en als laatste naar Amerika.", uitleg: "Homo ergaster trok als eerste uit Afrika weg. Homo sapiens raakte uiteindelijk op alle werelddelen (behalve Antarctica).", vb: ["Afrika → Azië → Europa", "Azië → Australië", "Azië → Amerika"], tip: "Van Afrika naar de hele wereld.", bron: ["les"] },
  jagerverzamelaar: { titel: "Jagers-verzamelaars", def: "Jagers-verzamelaars leefden van jagen, vissen en het verzamelen van planten, noten, vruchten en wortels.", uitleg: "Ze kweekten zelf (nog) geen voedsel.", vb: ["jagen op mammoeten en herten", "bessen plukken"], tip: "Ze VONDEN hun voedsel, ze kweekten het niet.", bron: ["les"] },
  nomade: { titel: "Nomaden", def: "Nomaden zijn mensen die rondtrekken en geen vaste woonplaats hebben.", uitleg: "Jagers-verzamelaars volgden de dieren en de seizoenen. Ze woonden in grotten, tenten of hutten.", vb: ["trekken met de seizoenen"], tip: "Nomade = altijd ONDERWEG.", bron: ["les"] },
  werktuig: { titel: "Werktuigen", def: "Werktuigen zijn gereedschappen die mensen maakten om te jagen, te snijden en te bewerken.", uitleg: "Eerst eenvoudige hakstenen, later vuistbijlen, speren, harpoenen en naalden van been.", vb: ["vuistbijl", "speer", "naald van been"], tip: "Werktuig = gereedschap.", bron: ["les"] },
  vuur: { titel: "Vuur", def: "Vuur gaf warmte en licht, hield wilde dieren weg en werd gebruikt om vlees te bakken.", uitleg: "Gebakken voedsel is makkelijker te eten en te verteren. Rond het vuur kwam de groep samen.", vb: ["koken", "verwarmen", "beschermen"], tip: "Vuur = warmte, licht, veiligheid, eten.", bron: ["les"] }
};

/* ---------- Tijdlijn ---------- */
HIST.periodes = [
  { k: "pre", n: "Prehistorie", start: null, startTxt: "", reden: "vóór het schrift", kleur: "#d6b38a" },
  { k: "oud", n: "Oudheid", start: -3500, startTxt: "3500 v.C.", reden: "uitvinding van het schrift", kleur: "#f6c453" },
  { k: "mid", n: "Middeleeuwen", start: 476, startTxt: "476", reden: "einde West-Romeinse Rijk", kleur: "#8fc7a6" },
  { k: "vro", n: "Vroegmoderne tijd", start: 1492, startTxt: "1492", reden: "Columbus bereikt Amerika", kleur: "#8ab4e8" },
  { k: "mod", n: "Moderne tijd", start: 1789, startTxt: "1789", reden: "Franse Revolutie", kleur: "#c3a3e6" },
  { k: "hed", n: "Hedendaagse tijd", start: 1945, startTxt: "1945", reden: "einde Tweede Wereldoorlog", kleur: "#f2a0a0" }
];
/* gebeurtenissen (jaartal: negatief = v.C.), niet te dicht bij een grens */
HIST.gebeurtenissen = [
  { t: "Grotschilderingen in Lascaux (Frankrijk)", j: -15000, p: "pre", txt: "± 15.000 v.C." },
  { t: "Eerste landbouwers in het Nabije Oosten", j: -9000, p: "pre", txt: "± 9000 v.C." },
  { t: "Bouw van de grote piramide van Gizeh", j: -2560, p: "oud", txt: "± 2560 v.C." },
  { t: "Julius Caesar verovert onze streken", j: -57, p: "oud", txt: "57 v.C." },
  { t: "Bouw van het Colosseum in Rome", j: 80, p: "oud", txt: "80" },
  { t: "Karel de Grote wordt keizer", j: 800, p: "mid", txt: "800" },
  { t: "Guldensporenslag", j: 1302, p: "mid", txt: "1302" },
  { t: "Keizer Karel wordt geboren in Gent", j: 1500, p: "vro", txt: "1500" },
  { t: "Rubens schildert in Antwerpen", j: 1610, p: "vro", txt: "± 1610" },
  { t: "Slag bij Waterloo", j: 1815, p: "mod", txt: "1815" },
  { t: "België wordt onafhankelijk", j: 1830, p: "mod", txt: "1830" },
  { t: "Begin van de Eerste Wereldoorlog", j: 1914, p: "mod", txt: "1914" },
  { t: "Eerste mens op de maan", j: 1969, p: "hed", txt: "1969" },
  { t: "Val van de Berlijnse Muur", j: 1989, p: "hed", txt: "1989" },
  { t: "De eerste smartphone met touchscreen", j: 2007, p: "hed", txt: "2007" }
];

/* ---------- Ötzi: feit of hypothese ---------- */
HIST.otziFH = [
  ["Ötzi werd in 1991 gevonden in de Ötztaler Alpen.", "f"],
  ["Er zat een pijlpunt in Ötzi’s linkerschouder.", "f"],
  ["Ötzi had een bijl met een koperen blad bij zich.", "f"],
  ["Ötzi had tatoeages op zijn lichaam.", "f"],
  ["Ötzi droeg kleding en schoenen van dierenhuid.", "f"],
  ["In Ötzi’s maag zaten resten van steenbokvlees en graan.", "f"],
  ["Ötzi had een boog en een pijlenkoker met pijlen bij zich.", "f"],
  ["Ötzi werd gedood door een vijand die jaloers was.", "h"],
  ["Ötzi was een herder die met zijn schapen de bergen in trok.", "h"],
  ["Ötzi was een stamhoofd, want een koperen bijl was heel kostbaar.", "h"],
  ["Ötzi vluchtte de bergen in omdat hij achtervolgd werd.", "h"],
  ["De tatoeages waren een soort medische behandeling tegen pijn.", "h"],
  ["Ötzi was op weg om koper te ruilen met een ander dorp.", "h"],
  ["Vrienden van Ötzi hebben hem na zijn dood begraven in het ijs.", "h"]
];

/* ---------- Sorteerspellen ---------- */
HIST.sorteer = {
  bronwerk: {
    label: "Historische bron of historisch werk?",
    manden: [{ id: "b", naam: "Historische bron", emoji: "🏺" }, { id: "w", naam: "Historisch werk", emoji: "📗" }],
    uitleg: { b: "Een overblijfsel uit de tijd zelf.", w: "Later gemaakt door onderzoekers, over die tijd." },
    items: [["Ötzi’s koperen bijl", "b"], ["de mummie van Ötzi", "b"], ["Ötzi’s schoenen van dierenhuid", "b"], ["een grotschildering in Lascaux", "b"], ["een prehistorische vuistbijl", "b"], ["een kleitablet met spijkerschrift", "b"], ["een Romeinse munt", "b"], ["een brief van Keizer Karel", "b"], ["een foto uit 1914", "b"],
      ["je Sapiens-handboek", "w"], ["een documentaire over Ötzi", "w"], ["een beeld van hoe Ötzi eruitzag, gemaakt in het museum", "w"], ["een website over de prehistorie", "w"], ["een tekening van een prehistorisch kamp door een tekenaar van nu", "w"], ["een strip over de Romeinen", "w"], ["een spreekbeurt over Ötzi", "w"]]
  },
  domein: {
    label: "Welk maatschappelijk domein?",
    manden: [{ id: "p", naam: "Politiek", emoji: "👑" }, { id: "e", naam: "Economisch", emoji: "🍖" }, { id: "s", naam: "Sociaal", emoji: "👨‍👩‍👧" }, { id: "c", naam: "Cultureel", emoji: "🎨" }],
    uitleg: { p: "Macht en bestuur: leiding, regels, conflicten.", e: "Levensonderhoud: voedsel, werk, werktuigen, handel.", s: "Samenleven: groep, familie, zorg voor elkaar.", c: "Denken en maken: geloof, kunst, taal, kennis." },
    items: [["de leider beslist waar de groep naartoe trekt", "p"], ["afspraken over wie in welk gebied mag jagen", "p"], ["een gevecht tussen twee groepen", "p"], ["een koning die wetten maakt", "p"],
      ["jagen op steenbokken", "e"], ["bessen en noten verzamelen", "e"], ["een vuistbijl maken", "e"], ["koper ruilen tegen vlees", "e"], ["graan telen", "e"],
      ["samenleven in een kleine familiegroep", "s"], ["zorgen voor zieken en ouderen in de groep", "s"], ["samen rond het vuur zitten en praten", "s"], ["verschil tussen rijke en arme mensen", "s"],
      ["grotschilderingen maken", "c"], ["doden begraven met voorwerpen (geloof)", "c"], ["muziek maken op een fluit van bot", "c"], ["een taal spreken", "c"], ["beeldjes snijden uit ivoor", "c"]]
  },
  ruraal: {
    label: "Ruraal of stedelijk?",
    manden: [{ id: "r", naam: "Ruraal", emoji: "🌾" }, { id: "s", naam: "Stedelijk", emoji: "🏙️" }],
    uitleg: { r: "Op het platteland of in de natuur.", s: "In de stad: veel mensen en gebouwen." },
    items: [["de vindplaats van Ötzi", "r"], ["een boerderij in de Ardennen", "r"], ["een bergweide in de Alpen", "r"], ["een bos in de Kempen", "r"], ["een klein dorp tussen de akkers", "r"], ["het centrum van Brussel", "s"], ["de Grote Markt van Antwerpen", "s"], ["het oude Rome", "s"], ["een drukke winkelstraat in Gent", "s"], ["Parijs", "s"]]
  },
  conti: {
    label: "Continentaal of maritiem?",
    manden: [{ id: "c", naam: "Continentaal", emoji: "⛰️" }, { id: "m", naam: "Maritiem", emoji: "🌊" }],
    uitleg: { c: "Op het vasteland, in het binnenland, ver van zee.", m: "Aan of bij de zee." },
    items: [["de vindplaats van Ötzi", "c"], ["Zwitserland", "c"], ["de Ardennen", "c"], ["Luxemburg (het land)", "c"], ["Hongarije", "c"], ["Oostende", "m"], ["de haven van Zeebrugge", "m"], ["een vissersdorp aan de kust", "m"], ["een eiland in de Middellandse Zee", "m"], ["Venetië", "m"]]
  },
  evorev: {
    label: "Evolutie of revolutie?",
    manden: [{ id: "e", naam: "Evolutie", emoji: "🐢" }, { id: "r", naam: "Revolutie", emoji: "⚡" }],
    uitleg: { e: "Geleidelijk, traag, over een lange tijd.", r: "Snel en ingrijpend: een plotselinge omwenteling." },
    items: [["mensensoorten veranderen over miljoenen jaren", "e"], ["de hersenen van mensen worden langzaam groter", "e"], ["de vuistbijl wordt over duizenden jaren steeds beter", "e"], ["een rivier slijt heel traag een vallei uit", "e"],
      ["de Franse Revolutie (1789)", "r"], ["het volk zet op korte tijd de koning af", "r"], ["smartphones veranderen op enkele jaren hoe iedereen leeft", "r"], ["de komst van fabrieken en machines verandert snel het werk", "r"]]
  }
};

HIST.sorteer.fh = {
  label: "Feit of hypothese over Ötzi?",
  manden: [{ id: "f", naam: "Feit", emoji: "✅" }, { id: "h", naam: "Hypothese", emoji: "🤔" }],
  uitleg: { f: "Zeker en bewezen door onderzoek.", h: "Een veronderstelling zonder 100% bewijs." },
  items: HIST.otziFH
};
HIST.sorteer.matges = {
  label: "Materiële of geschreven bron?",
  manden: [{ id: "m", naam: "Materiële bron", emoji: "🪓" }, { id: "g", naam: "Geschreven bron", emoji: "✍️" }],
  uitleg: { m: "Een voorwerp of gebouw zonder tekst.", g: "Een bron met tekst." },
  items: [["een vuistbijl", "m"], ["Ötzi’s koperen bijl", "m"], ["botten van een mammoet", "m"], ["een aarden pot", "m"], ["Ötzi’s kleding", "m"], ["een piramide", "m"],
    ["een kleitablet met spijkerschrift", "g"], ["een brief uit 1500", "g"], ["een oude krant", "g"], ["een dagboek", "g"], ["een wet gebeiteld in steen", "g"]]
};

/* ---------- Rechtop lopen: juiste en foute redenen ---------- */
HIST.rechtop = [
  ["Het klimaat in Oost-Afrika werd droger: bossen maakten plaats voor savanne.", true],
  ["Rechtop konden ze over het hoge gras kijken en gevaar of prooi zien.", true],
  ["Hun handen waren vrij om voedsel en kinderen te dragen.", true],
  ["Met vrije handen konden ze werktuigen gebruiken en maken.", true],
  ["Rechtop kreeg hun lichaam minder zon en werd het minder snel te warm.", true],
  ["Op twee benen konden ze zuiniger lange afstanden afleggen.", true],
  ["Er kwamen plots veel meer bossen, dus ze moesten beter klimmen.", false],
  ["Ze wilden sneller kunnen zwemmen in de rivieren.", false],
  ["Rechtop lopen ging sneller dan op vier poten lopen voor alle dieren.", false],
  ["Ze hadden een smartphone nodig om de weg te vinden.", false],
  ["Het werd kouder en er lag overal sneeuw.", false]
];

/* ---------- Mensensoorten ---------- */
HIST.mensen = [
  { k: "aus", n: "Australopithecus", j: 3500000, txt: "± 3,5 miljoen jaar geleden", bet: "zuidelijke aap", kenm: "liep rechtop maar klom nog in bomen", waar: ["af"] },
  { k: "hab", n: "Homo habilis", j: 2000000, txt: "± 2 miljoen jaar geleden", bet: "handige mens", kenm: "maakte de eerste stenen werktuigen", waar: ["af"] },
  { k: "erg", n: "Homo ergaster", j: 1600000, txt: "± 1,6 miljoen jaar geleden", bet: "werkman", kenm: "maakte vuistbijlen en trok als eerste uit Afrika weg", waar: ["af", "az", "eu"] },
  { k: "sap", n: "Homo sapiens", j: 27000, txt: "± 27.000 jaar geleden", bet: "verstandige mens", kenm: "verspreidde zich over de hele wereld en maakte grotschilderingen", waar: ["af", "az", "eu", "oc", "na", "za"] }
];

/* ---------- Overleven: wat gebruikten ze waarvoor? ---------- */
HIST.overleven = [
  { q: "Waarmee sneden ze vlees en bewerkten ze hout en huiden?", a: "🪓 vuistbijl", fout: ["🔥 vuur", "🏕️ tent van huiden", "🪡 naald van been"] },
  { q: "Wat gebruikten ze om warm te blijven, licht te maken en vlees te bakken?", a: "🔥 vuur", fout: ["🪓 vuistbijl", "🗿 beeldje", "🏹 speer"] },
  { q: "Waarmee joegen ze op grote dieren van op een afstand?", a: "🏹 speer", fout: ["🪡 naald van been", "🔥 vuur", "🎨 kleurstof"] },
  { q: "Waar schuilden ze tegen regen, kou en wilde dieren?", a: "🏕️ grot of tent van huiden", fout: ["🏰 kasteel", "🏠 stenen huis met dak", "🚗 auto"] },
  { q: "Waarmee naaiden ze kleding van dierenhuiden?", a: "🪡 naald van been", fout: ["🪓 vuistbijl", "🏹 speer", "🔥 vuur"] },
  { q: "Hoe kwamen jagers-verzamelaars aan voedsel?", a: "🍓 jagen, vissen en verzamelen", fout: ["🌾 graan telen op hun akker", "🛒 boodschappen in een winkel", "🐄 koeien melken op hun boerderij"] },
  { q: "Waarom trokken ze voortdurend rond (nomaden)?", a: "🦌 ze volgden de dieren en de seizoenen", fout: ["🏖️ ze wilden op vakantie", "🏙️ ze zochten een stad", "🚂 ze namen de trein"] },
  { q: "Waarom leefden ze in groepen?", a: "👨‍👩‍👧 samen jagen en elkaar beschermen", fout: ["⚽ om voetbal te spelen", "🏫 om naar school te gaan", "💰 om geld te verdienen"] }
];

/* ---------- Invuloefening: begrippen in context ---------- */
HIST.invul = [
  ["De periode vóór de uitvinding van het schrift noemen we de ___.", "prehistorie"],
  ["Het schrift werd rond ___ v.C. uitgevonden: dan begint de oudheid.", "3500"],
  ["Ötzi leefde rond ___ v.C.", "3300"],
  ["De middeleeuwen beginnen in het jaar ___.", "476"],
  ["De vroegmoderne tijd begint in ___, wanneer Columbus Amerika bereikt.", "1492"],
  ["De moderne tijd begint in ___ met de Franse Revolutie.", "1789"],
  ["De hedendaagse tijd begint in ___, na de Tweede Wereldoorlog.", "1945"],
  ["De prehistorie eindigde niet overal tegelijk, want het ___ werd niet overal op hetzelfde moment gebruikt.", "schrift"],
  ["Ötzi werd gevonden in de natuur, ver van een stad: zijn vindplaats is ___.", "ruraal"],
  ["Ötzi werd gevonden midden op het vasteland, ver van de zee: zijn vindplaats is ___.", "continentaal"],
  ["Een stad aan de kust zoals Oostende ligt ___.", "maritiem"],
  ["Ötzi’s koperen bijl komt uit de tijd zelf: het is een historische ___.", "bron"],
  ["Een documentaire over Ötzi werd later gemaakt: het is een historisch ___.", "werk"],
  ["Dat er een pijlpunt in Ötzi’s schouder zat, is bewezen: het is een ___.", "feit"],
  ["Dat Ötzi een stamhoofd was, is niet bewezen: het is een ___.", "hypothese"],
  ["Uit de prehistorie zijn er alleen ___ bronnen, want er was nog geen schrift.", "materiële"],
  ["Jagen en verzamelen hoort bij het ___ domein.", "economisch"],
  ["Wie de leiding heeft over de groep, hoort bij het ___ domein.", "politiek"],
  ["Grotschilderingen en geloof horen bij het ___ domein.", "cultureel"],
  ["Samenleven in een familiegroep hoort bij het ___ domein.", "sociaal"],
  ["Een trage, geleidelijke verandering over een heel lange tijd heet ___.", "evolutie"],
  ["Een snelle, ingrijpende verandering heet een ___.", "revolutie"],
  ["Door een droger klimaat maakten de bossen in Oost-Afrika plaats voor ___.", "savanne"],
  ["Door rechtop te lopen hadden de eerste mensen hun ___ vrij.", "handen"],
  ["De oudste mensensoort uit de les is de ___ (± 3,5 miljoen jaar geleden).", "Australopithecus"],
  ["De ‘handige mens’ die de eerste stenen werktuigen maakte, is de Homo ___.", "habilis"],
  ["Alle mensensoorten zijn ontstaan in ___.", "Afrika"],
  ["Mensen die rondtrekken zonder vaste woonplaats noemen we ___.", "nomaden"],
  ["Het jaar 1302 ligt in de ___ eeuw.", "14e"],
  ["Het jaar 2025 ligt in het ___ millennium.", "3e"],
  ["Gebeurtenissen in de volgorde van de tijd zetten noemen we ___ ordenen.", "chronologisch"]
];

/* ---------- Examenquiz ---------- */
HIST.quiz = [
  { q: "Wanneer leefde Ötzi?", a: ["rond 3300 v.C.", "rond 3300 n.C.", "rond 330 v.C.", "rond 33.000 v.C."], c: 0, e: "Ötzi leefde rond 3300 v.C. (niet afronden!)." },
  { q: "Wat is de grens tussen prehistorie en geschiedenis?", a: ["de uitvinding van het schrift", "de uitvinding van het vuur", "het einde van het Romeinse Rijk", "de geboorte van Christus"], c: 0, e: "Vóór het schrift = prehistorie; vanaf het schrift = geschiedenis." },
  { q: "Wanneer begint de oudheid volgens je cursus?", a: ["3500 v.C.", "3000 v.C.", "3300 v.C.", "500 v.C."], c: 0, e: "De oudheid begint in 3500 v.C. met de uitvinding van het schrift." },
  { q: "Wanneer beginnen de middeleeuwen?", a: ["476", "500", "1000", "1492"], c: 0, e: "476: het einde van het West-Romeinse Rijk. Niet afronden naar 500!" },
  { q: "Wanneer begint de vroegmoderne tijd?", a: ["1492", "1500", "1789", "1302"], c: 0, e: "1492: Columbus bereikt Amerika. Niet afronden naar 1500!" },
  { q: "Wanneer begint de moderne tijd?", a: ["1789", "1800", "1830", "1914"], c: 0, e: "1789: de Franse Revolutie." },
  { q: "Wanneer begint de hedendaagse tijd?", a: ["1945", "1918", "1900", "2000"], c: 0, e: "1945: het einde van de Tweede Wereldoorlog." },
  { q: "Welke periodes staan in de juiste volgorde?", a: ["prehistorie – oudheid – middeleeuwen – vroegmoderne tijd – moderne tijd – hedendaagse tijd", "oudheid – prehistorie – middeleeuwen – moderne tijd – vroegmoderne tijd – hedendaagse tijd", "prehistorie – middeleeuwen – oudheid – moderne tijd – vroegmoderne tijd – hedendaagse tijd", "prehistorie – oudheid – vroegmoderne tijd – middeleeuwen – moderne tijd – hedendaagse tijd"], c: 0, e: "Chronologisch: van oud naar nieuw." },
  { q: "Waarom eindigde de prehistorie niet overal op hetzelfde moment?", a: ["Omdat het schrift niet overal op hetzelfde moment gebruikt werd", "Omdat de mensen overal even oud werden", "Omdat het klimaat overal anders was", "Omdat Ötzi stierf"], c: 0, e: "Zolang men ergens niet schrijft, is het daar nog prehistorie." },
  { q: "Ötzi leefde in 3300 v.C. In welke periode leefde hij?", a: ["de prehistorie, want in Europa schreef men toen nog niet", "de oudheid, want 3300 v.C. komt na 3500 v.C.", "de middeleeuwen", "de vroegmoderne tijd"], c: 0, e: "In Mesopotamië was de oudheid al begonnen, maar in de Alpen schreef men nog niet: daar was het nog prehistorie." },
  { q: "Welke bronnen zijn er uit de prehistorie?", a: ["alleen materiële bronnen", "alleen geschreven bronnen", "kranten en brieven", "foto’s en filmpjes"], c: 0, e: "Er was nog geen schrift, dus geen geschreven bronnen." },
  { q: "In welke eeuw ligt het jaar 1302?", a: ["14e eeuw", "13e eeuw", "15e eeuw", "3e eeuw"], c: 0, e: "Honderdtallen + 1: 13 + 1 = 14e eeuw." },
  { q: "In welke eeuw ligt het jaar 1500?", a: ["15e eeuw", "16e eeuw", "14e eeuw", "5e eeuw"], c: 0, e: "Een rond jaartal sluit de eeuw af: de 15e eeuw loopt van 1401 tot 1500." },
  { q: "In welke eeuw ligt 450 v.C.?", a: ["5e eeuw v.C.", "4e eeuw v.C.", "5e eeuw n.C.", "45e eeuw v.C."], c: 0, e: "Vóór Christus werkt het hetzelfde: 4 + 1 = 5e eeuw v.C." },
  { q: "In welk millennium ligt 2025?", a: ["3e millennium", "2e millennium", "21e millennium", "20e millennium"], c: 0, e: "Duizendtallen + 1: 2 + 1 = 3e millennium." },
  { q: "In welk millennium leefde Ötzi (3300 v.C.)?", a: ["4e millennium v.C.", "3e millennium v.C.", "33e millennium v.C.", "4e millennium n.C."], c: 0, e: "3 + 1 = 4e millennium v.C." },
  { q: "Welke jaren horen bij de 15e eeuw?", a: ["1401 tot 1500", "1500 tot 1599", "1400 tot 1499", "1501 tot 1600"], c: 0, e: "De 15e eeuw begint in 1401 en eindigt in 1500." },
  { q: "Wat is ouder: 3500 v.C. of 3300 v.C.?", a: ["3500 v.C.", "3300 v.C.", "ze zijn even oud", "dat kan je niet weten"], c: 0, e: "Vóór Christus: hoe groter het getal, hoe ouder." },
  { q: "In welke periode ligt de Guldensporenslag (1302)?", a: ["middeleeuwen", "oudheid", "vroegmoderne tijd", "moderne tijd"], c: 0, e: "1302 ligt tussen 476 en 1492." },
  { q: "In welke periode wordt België onafhankelijk (1830)?", a: ["moderne tijd", "vroegmoderne tijd", "hedendaagse tijd", "middeleeuwen"], c: 0, e: "1830 ligt tussen 1789 en 1945." },
  { q: "Waar werd Ötzi gevonden?", a: ["in de Ötztaler Alpen, op de grens van Italië en Oostenrijk", "in een grot in België", "in de woestijn van Egypte", "aan de kust van Frankrijk"], c: 0, e: "Hoog in de Alpen, in het ijs." },
  { q: "Wat betekent ruraal?", a: ["op het platteland of in de natuur", "aan de zee", "in de stad", "op het vasteland"], c: 0, e: "Ruraal = platteland, het tegenovergestelde van stedelijk." },
  { q: "Wat betekent continentaal?", a: ["op het vasteland, ver van zee", "aan de zee", "in de stad", "in de bergen"], c: 0, e: "Continentaal = vasteland/binnenland, het tegenovergestelde van maritiem." },
  { q: "Hoe kan je de vindplaats van Ötzi omschrijven met structuurbegrippen?", a: ["ruraal en continentaal", "stedelijk en maritiem", "ruraal en maritiem", "stedelijk en continentaal"], c: 0, e: "In de natuur (ruraal) en midden op het vasteland (continentaal)." },
  { q: "‘Ötzi werd gedood door een jaloerse vijand.’ Is dat een feit of een hypothese?", a: ["een hypothese", "een feit"], c: 0, e: "Waarom hij gedood werd, weten we niet zeker." },
  { q: "‘Er zat een pijlpunt in Ötzi’s schouder.’ Is dat een feit of een hypothese?", a: ["een feit", "een hypothese"], c: 0, e: "Dat is gezien op scans: bewezen door onderzoek." },
  { q: "Wat is een historische bron?", a: ["een overblijfsel uit de tijd zelf", "een boek dat nu geschreven wordt over vroeger", "een film over het verleden", "een verhaal dat je zelf verzint"], c: 0, e: "Bv. Ötzi’s koperen bijl." },
  { q: "Een documentaire over Ötzi is …", a: ["een historisch werk", "een historische bron", "een materiële bron", "een hypothese"], c: 0, e: "Later gemaakt door onderzoekers: een historisch werk." },
  { q: "Welke 4 maatschappelijke domeinen ken je?", a: ["politiek, economisch, sociaal, cultureel", "politiek, sportief, sociaal, muzikaal", "economisch, ruraal, stedelijk, cultureel", "jagen, verzamelen, vuur, werktuigen"], c: 0, e: "P-E-S-C." },
  { q: "Jagen op steenbokken hoort bij het …", a: ["economisch domein", "politiek domein", "sociaal domein", "cultureel domein"], c: 0, e: "Voedsel = levensonderhoud = economisch." },
  { q: "Grotschilderingen horen bij het …", a: ["cultureel domein", "economisch domein", "politiek domein", "sociaal domein"], c: 0, e: "Kunst en geloof = cultureel." },
  { q: "Wie de leiding heeft over de groep, hoort bij het …", a: ["politiek domein", "sociaal domein", "cultureel domein", "economisch domein"], c: 0, e: "Macht en bestuur = politiek." },
  { q: "Waarom gingen mensensoorten rechtop lopen?", a: ["Door een droger klimaat kwam er savanne; rechtop had je je handen vrij en kon je over het gras kijken", "Omdat er meer bossen kwamen", "Omdat ze beter wilden zwemmen", "Omdat het kouder werd en er sneeuw lag"], c: 0, e: "Klimaatverandering → savanne → voordelen van rechtop lopen." },
  { q: "Wat is een savanne?", a: ["een open grasvlakte met hier en daar een boom", "een dicht regenwoud", "een zandwoestijn zonder planten", "een gebergte met sneeuw"], c: 0, e: "Veel gras, weinig bomen." },
  { q: "Welke mensensoort is de oudste?", a: ["Australopithecus", "Homo habilis", "Homo ergaster", "Homo sapiens"], c: 0, e: "Australopithecus: ± 3,5 miljoen jaar geleden." },
  { q: "Wanneer leefde Homo habilis volgens je werkboek?", a: ["± 2 miljoen jaar geleden", "± 3,5 miljoen jaar geleden", "± 1,6 miljoen jaar geleden", "± 27.000 jaar geleden"], c: 0, e: "Homo habilis: ± 2 miljoen jaar geleden." },
  { q: "Wanneer leefde Homo ergaster volgens je werkboek?", a: ["± 1,6 miljoen jaar geleden", "± 2 miljoen jaar geleden", "± 3,5 miljoen jaar geleden", "± 27.000 jaar geleden"], c: 0, e: "Homo ergaster: ± 1,6 miljoen jaar geleden." },
  { q: "Wat betekent ‘Homo habilis’?", a: ["handige mens", "verstandige mens", "werkman", "zuidelijke aap"], c: 0, e: "Habilis = handig: hij maakte de eerste stenen werktuigen." },
  { q: "Tot welke mensensoort behoorde Ötzi?", a: ["Homo sapiens", "Homo habilis", "Homo ergaster", "Australopithecus"], c: 0, e: "Ötzi was een Homo sapiens, net als wij." },
  { q: "Wat is evolutie?", a: ["een geleidelijke, trage verandering over een lange tijd", "een snelle, plotselinge omwenteling", "een oorlog tussen twee groepen", "de uitvinding van het schrift"], c: 0, e: "Evolutie = langzaam, stap voor stap." },
  { q: "Wat is een revolutie?", a: ["een snelle, ingrijpende verandering", "een trage verandering over miljoenen jaren", "een soort werktuig", "een periode in de prehistorie"], c: 0, e: "Revolutie = snel en groot, bv. de Franse Revolutie." },
  { q: "Waar zijn alle mensensoorten ontstaan?", a: ["in Afrika", "in Europa", "in Azië", "in Amerika"], c: 0, e: "Afrika is de wieg van de mensheid." },
  { q: "Welke mensensoort verspreidde zich over de hele wereld?", a: ["Homo sapiens", "Australopithecus", "Homo habilis", "geen enkele"], c: 0, e: "Homo sapiens raakte op alle werelddelen behalve Antarctica." },
  { q: "Wat zijn nomaden?", a: ["mensen die rondtrekken zonder vaste woonplaats", "mensen die in een stad wonen", "boeren met een vaste akker", "mensen die vis kweken"], c: 0, e: "Ze volgden de dieren en de seizoenen." },
  { q: "Hoe kwamen jagers-verzamelaars aan voedsel?", a: ["door te jagen, te vissen en planten te verzamelen", "door graan te telen", "door voedsel te kopen", "door koeien te houden"], c: 0, e: "Ze kweekten zelf geen voedsel." },
  { q: "Waarvoor gebruikten prehistorische mensen vuur?", a: ["warmte, licht, bescherming tegen dieren en vlees bakken", "alleen om te koken", "om metalen te smelten in fabrieken", "om berichten te sturen met rooksignalen"], c: 0, e: "Vuur had heel veel voordelen." }
];
