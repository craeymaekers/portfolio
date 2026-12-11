/* Lesinhoud: Materie & het deeltjesmodel (1e middelbaar, natuurwetenschappen)
   Alle tekst staat hier, zodat je ze makkelijk kan aanpassen aan de cursus. */

window.LES = {};

/* ---------- Bronnen ---------- */
LES.bronnen = {
  kovfiche: {
    naam: "Katholiek Onderwijs Vlaanderen: inspiratiefiche ‘Materie: zuivere stoffen, homogene en heterogene mengsels’ (2021)",
    url: "https://pro.katholiekonderwijs.vlaanderen/download/content/a756c4a7-a698-443e-b95a-8b9450655ccc/attachments/2021-08-23%20Inspiratiefiche%20%20materie%20-%20zuivere%20stoffen,%20homogene%20en%20heterogene%20mengsels.pdf",
    land: "BE"
  },
  kovleerplan: {
    naam: "Katholiek Onderwijs Vlaanderen: leerplan Natuurwetenschappen 1ste graad A-stroom (I-Nat-a)",
    url: "https://pro.katholiekonderwijs.vlaanderen/download/content/d5c84cb7-a9c7-482c-b6dc-b6e3261910d9/attachments/I-Nat-a_januari_25.pdf",
    land: "BE"
  },
  kovleerplanb: {
    naam: "Katholiek Onderwijs Vlaanderen: leerplan Natuurwetenschappen 1ste graad B-stroom (I-Nat-b)",
    url: "https://pro.katholiekonderwijs.vlaanderen/download/content/369c2672-3ef6-45e0-86a7-0e4bed467fc0/attachments/I-Nat-b_januari_25.pdf",
    land: "BE"
  },
  golp: {
    naam: "GO! onderwijs van de Vlaamse Gemeenschap: leerplan 1ste graad A-stroom, Basisvorming",
    url: "https://pro.g-o.be/download/GOPRO-1830562155-27333/GO!%20SO%201ste%20graad%20A-stroom%20-%20leerplan%20Basisvorming",
    land: "BE"
  },
  kuleuven: {
    naam: "KU Leuven, Departement Chemie: Vademecum Chemie (SOHO, secundair onderwijs)",
    url: "https://chem.kuleuven.be/leraren/documenten/SOHOtekstH1H2H3H4H5H6SEDESVnov16.pdf",
    land: "BE"
  },
  ehb: {
    naam: "Erasmushogeschool Brussel: lespakket 3 ‘Aggregatietoestanden’",
    url: "https://www.erasmushogeschool.be/sites/ehb/files/inline-files/lespakket%203_Aggregatietoestanden.pdf",
    land: "BE"
  },
  wikiwijsdm: {
    naam: "Wikiwijs (NL): ‘Het deeltjesmodel’",
    url: "https://maken.wikiwijs.nl/bestanden/910700/Het%20deeltjesmodel.pdf",
    land: "NL"
  },
  wikiwijsbeg: {
    naam: "Wikiwijs (NL): begrippenlijst ‘Stoffen’ (stofeigenschappen)",
    url: "https://maken.wikiwijs.nl/bestanden/917845/Begrippenlijst%20stoffen.docx",
    land: "NL"
  },
  wikiwijsfase: {
    naam: "Wikiwijs (NL): arrangement ‘Fase-overgangen’",
    url: "https://maken.wikiwijs.nl/174208/Fase_overgangen",
    land: "NL"
  },
  utwente: {
    naam: "Universiteit Twente (NL): Lesmodule Deeltjesmodel",
    url: "https://www.utwente.nl/nl/bms/deeltjesmodel/water/smelten/",
    land: "NL"
  }
};

/* ---------- Begrippen (schema + flitskaarten) ----------
   def      = de definitie om te leren (kort!)
   uitleg   = extra uitleg in gewone taal
   vb       = voorbeelden
   tip      = ezelsbruggetje / examentip
   extra    = true als het niet in het schrift stond
   bron     = sleutels uit LES.bronnen */
LES.begrippen = {
  materie: {
    titel: "Materie", tag: "Start",
    def: "Materie is alles wat massa heeft en ruimte (volume) inneemt.",
    uitleg: "Alles wat je kan vastnemen, wegen of wat plaats inneemt is materie: jij, je fiets, water, zelfs de lucht. Licht, geluid en gedachten zijn géén materie.",
    vb: ["een boek", "water", "lucht in een ballon", "een hond"],
    tip: "Twee vragen: Heeft het een massa? Neemt het plaats in? Twee keer ja → materie!",
    bron: ["kovleerplan", "golp"]
  },
  organismen: {
    titel: "Organismen", tag: "Soorten materie",
    def: "Organismen zijn levende wezens: ze groeien, ademen, voeden zich en planten zich voort.",
    uitleg: "Planten, dieren, schimmels, bacteriën en mensen zijn organismen. Ze zijn ook materie, want ze hebben massa en nemen ruimte in.",
    vb: ["een eik", "een kat", "een paddenstoel", "jij!"],
    tip: "Organisme ↔ ‘orgaan’: levende dingen.",
    bron: ["kovleerplan"]
  },
  voorwerpen: {
    titel: "Voorwerpen", tag: "Soorten materie",
    def: "Een voorwerp is een niet-levend ding met een bepaalde vorm en functie. Het is gemaakt uit één of meer stoffen.",
    uitleg: "Bij een voorwerp kijk je naar de vorm en waarvoor je het gebruikt. Een lepel blijft een lepel, of hij nu uit metaal, hout of plastic is.",
    vb: ["een stoel", "een fles", "een fiets", "een lepel"],
    tip: "Voorwerp = WAT is het? Stof = WAARUIT is het gemaakt?",
    bron: ["kovleerplan", "golp"]
  },
  stoffen: {
    titel: "Stoffen", tag: "Kern",
    def: "Een stof is het materiaal waaruit voorwerpen (en organismen) bestaan.",
    uitleg: "Een fles (voorwerp) kan uit glas of uit plastic (stoffen) gemaakt zijn. Stoffen herken je aan hun stofeigenschappen. Er zijn zuivere stoffen en mengsels.",
    vb: ["glas", "hout", "ijzer", "water", "suiker"],
    tip: "Hamer = voorwerp. IJzer en hout = stoffen.",
    bron: ["kovleerplan", "wikiwijsbeg"]
  },
  eigenschappen: {
    titel: "Stofeigenschappen", tag: "Herkennen",
    def: "Stofeigenschappen zijn kenmerken waaraan je een stof herkent, zoals kleur, geur, smaak en brandbaarheid.",
    uitleg: "Andere stofeigenschappen zijn smeltpunt, kookpunt, oplosbaarheid en dichtheid. Massa en volume zijn GEEN stofeigenschappen: een emmer water en een glas water zijn allebei water.",
    vb: ["kleur: koper is roodbruin", "geur: azijn ruikt zuur", "smaak: suiker is zoet", "brandbaarheid: hout brandt, steen niet"],
    tip: "Proef of ruik NOOIT zomaar aan stoffen in het labo! Wapperen met je hand richting je neus.",
    bron: ["wikiwijsbeg", "kuleuven"]
  },
  kleur: { titel: "Kleur", tag: "Stofeigenschap", def: "Welke kleur een stof heeft, bijvoorbeeld koper is roodbruin en zwavel is geel.", uitleg: "Kijk je met je ogen. Let op: veel stoffen zijn kleurloos of wit.", vb: ["koper: roodbruin", "zwavel: geel", "water: kleurloos"], tip: "Kleurloos ≠ wit! Water is kleurloos, melk is wit.", bron: ["wikiwijsbeg"] },
  geur: { titel: "Geur", tag: "Stofeigenschap", def: "Hoe een stof ruikt, bijvoorbeeld azijn ruikt zuur en water is reukloos.", uitleg: "Ruik veilig: wapper de lucht met je hand naar je neus.", vb: ["azijn: zuur", "water: reukloos"], tip: "Wapperen, niet snuiven!", bron: ["wikiwijsbeg"] },
  smaak: { titel: "Smaak", tag: "Stofeigenschap", def: "Hoe een stof smaakt: zoet, zout, zuur of bitter.", uitleg: "Smaak gebruik je alleen bij voedingsmiddelen in de keuken, NOOIT in het labo.", vb: ["suiker: zoet", "keukenzout: zout"], tip: "Labo = niet proeven.", bron: ["wikiwijsbeg"] },
  brandbaarheid: { titel: "Brandbaarheid", tag: "Stofeigenschap", def: "Of een stof kan branden of niet.", uitleg: "Hout, papier en alcohol zijn brandbaar. Water, zand en steen niet.", vb: ["hout: brandbaar", "zand: niet brandbaar"], tip: "Brandbare stoffen herken je vaak aan een pictogram met een vlam.", bron: ["wikiwijsbeg"] },
  zuiver: {
    titel: "Zuivere stof", tag: "Kern",
    def: "Een zuivere stof bestaat uit maar één soort stofdeeltjes.",
    uitleg: "Een zuivere stof heeft vaste stofeigenschappen. Water smelt altijd bij 0 °C en kookt bij 100 °C. Tijdens het smelten of koken blijft de temperatuur gelijk.",
    vb: ["gedestilleerd water", "suiker", "keukenzout", "goud", "zuurstofgas"],
    tip: "ZUIVER = 1 soort deeltjes. Denk aan 1 kleur knikkers in een zak.",
    bron: ["kovfiche", "kuleuven", "wikiwijsdm"]
  },
  eensoort: {
    titel: "1 soort stofdeeltjes", tag: "Zuivere stof",
    def: "Alle stofdeeltjes van een zuivere stof zijn hetzelfde.",
    uitleg: "In zuiver water zijn alle deeltjes waterdeeltjes (watermoleculen). Er zit niets anders tussen.",
    vb: ["water: alleen watermoleculen", "suiker: alleen suikermoleculen"],
    tip: "Teken het: allemaal dezelfde bolletjes.",
    bron: ["kovfiche", "wikiwijsdm"]
  },
  mengsel: {
    titel: "Mengsel", tag: "Kern",
    def: "Een mengsel bestaat uit twee of meer zuivere stoffen, dus uit meer dan één soort stofdeeltjes.",
    uitleg: "De meeste stoffen rond ons zijn mengsels: lucht, kraantjeswater, melk, cola. Een mengsel heeft geen vast smeltpunt of kookpunt: de temperatuur verandert tijdens het smelten of koken.",
    vb: ["lucht", "zeewater", "limonade", "melk", "soep"],
    tip: "MENGSEL = MEER soorten deeltjes. Allebei met een M!",
    bron: ["kovfiche", "kovleerplanb", "kuleuven"]
  },
  homogeen: {
    titel: "Homogeen mengsel", tag: "Extra", extra: true,
    def: "Een homogeen mengsel is een mengsel waarin je de verschillende stoffen met het blote oog (of een loep) niet kan onderscheiden.",
    uitleg: "Het ziet er overal hetzelfde uit. Je kan de stoffen niet apart zien.",
    vb: ["suikerwater", "lucht", "kraantjeswater", "thee"],
    tip: "HOMO = gelijk: overal gelijk.",
    bron: ["kovfiche"]
  },
  heterogeen: {
    titel: "Heterogeen mengsel", tag: "Extra", extra: true,
    def: "Een heterogeen mengsel is een mengsel waarin je de verschillende stoffen wél kan onderscheiden.",
    uitleg: "Je ziet stukjes, korrels, druppels of laagjes van verschillende stoffen.",
    vb: ["zand in water", "olie op water", "muesli", "granito"],
    tip: "HETERO = verschillend: je ziet verschillende stukjes.",
    bron: ["kovfiche"]
  },
  deeltjesmodel: {
    titel: "Deeltjesmodel", tag: "Model",
    def: "Het deeltjesmodel is een vereenvoudigde voorstelling van materie. Het helpt verklaren hoe stoffen zich gedragen.",
    uitleg: "Een model is geen echte foto, maar een hulpmiddel om iets uit te leggen. Het deeltjesmodel heeft 4 afspraken (zie je schrift). Tik op elke afspraak.",
    vb: ["verklaren waarom gas samendrukbaar is", "verklaren waarom een stof smelt"],
    tip: "4 afspraken: DEELTJES · AFSTAND · BEWEGING · KRACHTEN (DABK).",
    bron: ["kovleerplan", "kovfiche", "wikiwijsdm"]
  },
  regel1: {
    titel: "Afspraak 1: materie bestaat uit deeltjes", tag: "Deeltjesmodel",
    def: "Alle materie bestaat uit heel kleine deeltjes: de stofdeeltjes.",
    uitleg: "Ze zijn zo klein dat je ze zelfs met een schoolmicroscoop niet kan zien. Elke stof heeft haar eigen soort deeltjes.",
    vb: ["in één druppel water zitten miljarden keer miljarden waterdeeltjes"],
    tip: "D van DEELTJES.",
    bron: ["wikiwijsdm", "kovleerplan"]
  },
  regel2: {
    titel: "Afspraak 2: afstand tussen de deeltjes", tag: "Deeltjesmodel",
    def: "Tussen de stofdeeltjes zit lege ruimte. Die afstand is klein bij een vaste stof, iets groter bij een vloeistof en heel groot bij een gas.",
    uitleg: "Daarom kan je een gas samendrukken (denk aan een fietspomp), maar een vaste stof niet. Het symbool >< in je schrift betekent: de afstand tussen de deeltjes.",
    vb: ["vast: dicht opeen", "vloeibaar: dicht bij elkaar maar kunnen schuiven", "gas: ver uit elkaar"],
    tip: "A van AFSTAND. Tussen de deeltjes zit NIETS, ook geen lucht!",
    bron: ["wikiwijsdm", "utwente"]
  },
  regel3: {
    titel: "Afspraak 3: deeltjes bewegen", tag: "Deeltjesmodel",
    def: "Stofdeeltjes bewegen altijd. Hoe hoger de temperatuur, hoe sneller ze bewegen.",
    uitleg: "In een vaste stof trillen ze op hun plaats. In een vloeistof schuiven ze langs elkaar. In een gas vliegen ze alle kanten op. ↑ temperatuur = ↑ snelheid.",
    vb: ["suiker lost sneller op in warme thee", "geur verspreidt zich sneller als het warm is"],
    tip: "B van BEWEGING. Warm = wild!",
    bron: ["wikiwijsdm", "utwente"]
  },
  regel4: {
    titel: "Afspraak 4: deeltjes oefenen krachten uit", tag: "Deeltjesmodel",
    def: "Stofdeeltjes trekken elkaar aan (aantrekkingskracht). Hoe dichter bij elkaar, hoe sterker die kracht.",
    uitleg: "In een vaste stof zijn de krachten sterk: de deeltjes blijven op hun plaats. In een gas zijn ze bijna nul: de deeltjes vliegen vrij rond.",
    vb: ["een steen blijft één geheel", "gas vult de hele ruimte"],
    tip: "K van KRACHTEN. Dichtbij = sterk, ver weg = zwak.",
    bron: ["wikiwijsdm", "kovleerplan"]
  },
  stofdeeltjes: {
    titel: "Stofdeeltjes", tag: "Bouw van stoffen",
    def: "Stofdeeltjes zijn de kleinste deeltjes van een stof die nog de eigenschappen van die stof hebben. Meestal zijn het moleculen.",
    uitleg: "In je schrift staan drie cirkels in elkaar: stofdeeltjes → moleculen → atomen. Stoffen bestaan uit stofdeeltjes (moleculen), en die bestaan op hun beurt uit nog kleinere atomen.",
    vb: ["water → watermolecule → 2 waterstofatomen + 1 zuurstofatoom (H₂O)"],
    tip: "Russische poppetjes: stof ⊃ molecule ⊃ atoom.",
    bron: ["wikiwijsdm", "kovleerplan"]
  },
  moleculen: {
    titel: "Molecule", tag: "Bouw van stoffen",
    def: "Een molecule is een deeltje dat bestaat uit twee of meer atomen die aan elkaar vastzitten.",
    uitleg: "Een watermolecule (H₂O) bestaat uit 2 waterstofatomen en 1 zuurstofatoom. Elke zuivere stof heeft haar eigen soort moleculen.",
    vb: ["water: H₂O", "zuurstofgas: O₂", "koolstofdioxide: CO₂"],
    tip: "In Vlaanderen zeg je ‘de molecule’, in Nederland ‘het molecuul’.",
    bron: ["wikiwijsdm", "utwente"]
  },
  atomen: {
    titel: "Atoom", tag: "Bouw van stoffen",
    def: "Een atoom is het kleinste bouwsteentje van materie. Moleculen zijn gemaakt uit atomen.",
    uitleg: "Er bestaan ongeveer 118 soorten atomen (de elementen), zoals waterstof (H), zuurstof (O) en koolstof (C). Met die bouwsteentjes maak je alle stoffen, zoals letters woorden maken.",
    vb: ["waterstofatoom H", "zuurstofatoom O", "koolstofatoom C"],
    tip: "Atomen = letters, moleculen = woorden, stoffen = boeken.",
    bron: ["utwente", "wikiwijsdm"]
  },
  faseovergangen: {
    titel: "Faseovergangen", tag: "Veranderen",
    def: "Een faseovergang is de overgang van een stof van de ene aggregatietoestand (vast, vloeibaar, gas) naar een andere.",
    uitleg: "Bij een faseovergang verandert de stof NIET: ijs, water en waterdamp zijn allemaal water. Alleen de afstand, de beweging en de krachten tussen de deeltjes veranderen. Opwarmen geeft smelten, verdampen en sublimeren. Afkoelen geeft stollen, condenseren en rijpen.",
    vb: ["ijs smelt", "water kookt", "de spiegel beslaat"],
    tip: "Faseovergang = zelfde stof, andere toestand.",
    bron: ["ehb", "wikiwijsfase", "kovleerplan"]
  },
  vast: {
    titel: "Vaste stof", tag: "Aggregatietoestand",
    def: "Een vaste stof heeft een eigen vorm en een eigen volume.",
    uitleg: "Deeltjes zitten dicht opeen in een vaste plaats en trillen alleen. De aantrekkingskrachten zijn sterk. Niet samendrukbaar.",
    vb: ["ijs", "ijzer", "hout"],
    tip: "Vast = vaste vorm + vast volume.",
    bron: ["ehb", "wikiwijsdm"]
  },
  vloeistof: {
    titel: "Vloeistof", tag: "Aggregatietoestand",
    def: "Een vloeistof heeft een eigen volume maar geen eigen vorm: ze neemt de vorm aan van het recipiënt.",
    uitleg: "Deeltjes zitten dicht bij elkaar maar kunnen langs elkaar schuiven. Nauwelijks samendrukbaar.",
    vb: ["water", "olie", "melk"],
    tip: "Vloeistof = vast volume, vorm van het glas.",
    bron: ["ehb", "wikiwijsdm"]
  },
  gas: {
    titel: "Gas", tag: "Aggregatietoestand",
    def: "Een gas heeft geen eigen vorm en geen eigen volume: het vult de hele ruimte.",
    uitleg: "Deeltjes zitten ver uit elkaar en bewegen snel in alle richtingen. De krachten zijn bijna nul. Goed samendrukbaar.",
    vb: ["waterdamp", "lucht", "helium in een ballon"],
    tip: "Gas = gaat overal naartoe.",
    bron: ["ehb", "wikiwijsdm"]
  },
  smelten: { titel: "Smelten", tag: "Faseovergang", def: "Smelten: van vast naar vloeibaar.", uitleg: "Je warmt op. De deeltjes trillen harder en komen los van hun vaste plaats. Bij een zuivere stof gebeurt dat bij het smeltpunt (water: 0 °C).", vb: ["ijsblokje smelt", "boter in de pan"], tip: "Zelfde temperatuur als stollen!", bron: ["ehb", "wikiwijsfase"] },
  stollen: { titel: "Stollen", tag: "Faseovergang", def: "Stollen: van vloeibaar naar vast.", uitleg: "Je koelt af. Bij water zeg je ook ‘bevriezen’. Het stolpunt is even hoog als het smeltpunt.", vb: ["water bevriest tot ijs", "kaarsvet wordt hard"], tip: "Bevriezen = stollen van water.", bron: ["ehb", "wikiwijsfase"] },
  verdampen: { titel: "Verdampen", tag: "Faseovergang", def: "Verdampen: van vloeibaar naar gas.", uitleg: "Dat kan bij elke temperatuur (een plas droogt op). Bij het kookpunt verdampt de vloeistof overal tegelijk: dat is koken.", vb: ["natte was droogt", "water kookt"], tip: "Koken = heel snel verdampen.", bron: ["ehb", "wikiwijsfase"] },
  condenseren: { titel: "Condenseren", tag: "Faseovergang", def: "Condenseren: van gas naar vloeibaar.", uitleg: "Gasdeeltjes koelen af, gaan trager en komen dichter bij elkaar.", vb: ["badkamerspiegel beslaat", "dauw op het gras", "druppels aan een koud blikje"], tip: "C van ‘Ccccold’: afkoelen.", bron: ["ehb", "wikiwijsfase"] },
  sublimeren: { titel: "Sublimeren", tag: "Faseovergang · extra", extra: true, def: "Sublimeren: van vast meteen naar gas, zonder eerst vloeibaar te worden.", uitleg: "Dit staat niet in de minimumdoelen, maar is goed om te kennen.", vb: ["droog ijs (CO₂) ‘rookt’", "sneeuw verdwijnt bij vriesweer"], tip: "Sublimeren = superstap: vloeibaar overslaan.", bron: ["ehb"] },
  rijpen: { titel: "Rijpen", tag: "Faseovergang · extra", extra: true, def: "Rijpen (ook desublimeren of uitkristalliseren): van gas meteen naar vast.", uitleg: "Het omgekeerde van sublimeren. Leer het woord dat in je cursus staat.", vb: ["rijp op de autoruit", "ijsbloemen op het raam"], tip: "‘Rijp’ op het gras in de winter.", bron: ["ehb"] }
};

/* Volgorde voor de rondleiding en flitskaarten */
LES.volgorde = ["materie", "organismen", "voorwerpen", "stoffen", "eigenschappen", "zuiver", "eensoort", "mengsel", "homogeen", "heterogeen",
  "deeltjesmodel", "regel1", "regel2", "regel3", "regel4", "stofdeeltjes", "moleculen", "atomen",
  "faseovergangen", "vast", "vloeistof", "gas", "smelten", "stollen", "verdampen", "condenseren", "sublimeren", "rijpen"];

/* ---------- Quiz ---------- */
LES.quiz = [
  { q: "Wat is materie?", a: ["Alles wat massa heeft en ruimte inneemt", "Alles wat leeft", "Alleen vaste stoffen", "Alles wat je kan zien"], c: 0, e: "Materie = massa + ruimte (volume). Lucht zie je niet, maar het is wél materie." },
  { q: "Is lucht materie?", a: ["Ja", "Nee"], c: 0, e: "Ja! Lucht heeft massa en neemt ruimte in. Denk aan een opgeblazen ballon." },
  { q: "Is licht materie?", a: ["Ja", "Nee"], c: 1, e: "Nee. Licht heeft geen massa en neemt geen ruimte in." },
  { q: "Een fles is een … en glas is een …", a: ["voorwerp, stof", "stof, voorwerp", "organisme, stof", "stof, mengsel"], c: 0, e: "Voorwerp = wat is het (fles). Stof = waaruit is het gemaakt (glas)." },
  { q: "Welke van deze is een organisme?", a: ["een paddenstoel", "een stoel", "hout", "water"], c: 0, e: "Een paddenstoel (schimmel) leeft: het is een organisme." },
  { q: "Welke is GEEN stofeigenschap?", a: ["massa", "kleur", "brandbaarheid", "smeltpunt"], c: 0, e: "Massa hangt af van hoeveel je hebt. 1 kg water en 1 g water zijn allebei water, dus massa is geen stofeigenschap." },
  { q: "Welke 4 stofeigenschappen staan in je schrift?", a: ["kleur, geur, smaak, brandbaarheid", "massa, volume, kleur, geur", "vorm, grootte, kleur, prijs", "temperatuur, massa, geur, smaak"], c: 0, e: "Kleur, geur, smaak en brandbaarheid. Andere zijn smeltpunt, kookpunt en oplosbaarheid." },
  { q: "Mag je in het labo aan een stof proeven om ze te herkennen?", a: ["Ja", "Nee"], c: 1, e: "NOOIT proeven in het labo! Ruiken doe je veilig door te wapperen met je hand." },
  { q: "Een zuivere stof bestaat uit …", a: ["één soort stofdeeltjes", "twee soorten stofdeeltjes", "alleen atomen", "verschillende stoffen"], c: 0, e: "Zuivere stof = 1 soort stofdeeltjes." },
  { q: "Welke is een zuivere stof?", a: ["gedestilleerd water", "zeewater", "lucht", "cola"], c: 0, e: "Gedestilleerd water bevat alleen watermoleculen. De andere zijn mengsels." },
  { q: "Welke is een mengsel?", a: ["lucht", "goud", "suiker", "keukenzout"], c: 0, e: "Lucht bestaat uit stikstof, zuurstof, koolstofdioxide, … Dat zijn meerdere soorten deeltjes." },
  { q: "Kraantjeswater is een zuivere stof.", a: ["Juist", "Fout"], c: 1, e: "Fout! Kraantjeswater bevat opgeloste stoffen (zouten, kalk). Het is een (homogeen) mengsel." },
  { q: "Zand in water is een …", a: ["heterogeen mengsel", "homogeen mengsel", "zuivere stof"], c: 0, e: "Je ziet de zandkorrels, dus is het een heterogeen mengsel." },
  { q: "Suikerwater is een …", a: ["homogeen mengsel", "heterogeen mengsel", "zuivere stof"], c: 0, e: "Je ziet de suiker niet meer: het mengsel is overal gelijk, dus homogeen." },
  { q: "Hoe herken je een zuivere stof bij het smelten?", a: ["De temperatuur blijft gelijk tijdens het smelten", "De temperatuur stijgt tijdens het smelten", "Ze smelt nooit", "Ze verandert van kleur"], c: 0, e: "Een zuivere stof heeft een vast smeltpunt. Een mengsel smelt over een temperatuurtraject." },
  { q: "Afspraak 1 van het deeltjesmodel:", a: ["Materie bestaat uit heel kleine deeltjes", "Deeltjes zijn altijd in rust", "Tussen deeltjes zit lucht", "Deeltjes zijn zichtbaar met een loep"], c: 0, e: "Alle materie bestaat uit kleine stofdeeltjes." },
  { q: "Wat zit er tussen de stofdeeltjes?", a: ["lege ruimte", "lucht", "water", "kleinere deeltjes"], c: 0, e: "Lege ruimte! Lucht bestaat zelf uit deeltjes, dus daar kan het niet tussen zitten." },
  { q: "Wat gebeurt er met de deeltjes als de temperatuur stijgt?", a: ["Ze bewegen sneller", "Ze bewegen trager", "Ze worden groter", "Ze verdwijnen"], c: 0, e: "↑ temperatuur = ↑ snelheid (afspraak 3). De deeltjes zelf worden NIET groter." },
  { q: "Een metalen bol zet uit als je hem verwarmt. Waarom?", a: ["De afstand tussen de deeltjes wordt groter", "De deeltjes worden groter", "Er komen deeltjes bij", "De deeltjes smelten"], c: 0, e: "De deeltjes bewegen sneller en gaan verder uit elkaar. Ze worden zelf niet groter!" },
  { q: "Afspraak 4: stofdeeltjes …", a: ["oefenen aantrekkingskrachten op elkaar uit", "stoten elkaar altijd af", "hebben geen massa", "staan altijd stil"], c: 0, e: "Ze trekken elkaar aan. Hoe dichter bij elkaar, hoe sterker." },
  { q: "In welke toestand zijn de aantrekkingskrachten het sterkst?", a: ["vast", "vloeibaar", "gas"], c: 0, e: "In een vaste stof zitten de deeltjes het dichtst bij elkaar, dus zijn de krachten het sterkst." },
  { q: "Waarom kan je een gas samendrukken (fietspomp)?", a: ["Er is veel lege ruimte tussen de deeltjes", "Gasdeeltjes zijn zacht", "Gasdeeltjes zijn kleiner", "Gas heeft geen deeltjes"], c: 0, e: "Gasdeeltjes zitten ver uit elkaar: je kan ze dichter bij elkaar duwen." },
  { q: "Zet in de goede volgorde van groot naar klein:", a: ["stof → molecule → atoom", "atoom → molecule → stof", "molecule → stof → atoom", "stof → atoom → molecule"], c: 0, e: "Een stof bestaat uit moleculen, en moleculen bestaan uit atomen (de cirkels in je schrift)." },
  { q: "Een watermolecule (H₂O) bestaat uit …", a: ["2 waterstofatomen en 1 zuurstofatoom", "1 waterstofatoom en 2 zuurstofatomen", "2 watermoleculen", "1 atoom"], c: 0, e: "H₂ = 2 waterstof, O = 1 zuurstof." },
  { q: "Van vast naar vloeibaar heet …", a: ["smelten", "stollen", "verdampen", "condenseren"], c: 0, e: "Smelten: ijs → water." },
  { q: "Van gas naar vloeibaar heet …", a: ["condenseren", "verdampen", "sublimeren", "stollen"], c: 0, e: "Condenseren: de badkamerspiegel beslaat." },
  { q: "Van vloeibaar naar vast heet …", a: ["stollen", "smelten", "rijpen", "verdampen"], c: 0, e: "Stollen. Bij water zeg je ook bevriezen." },
  { q: "Droog ijs gaat meteen van vast naar gas. Dat heet …", a: ["sublimeren", "verdampen", "smelten", "condenseren"], c: 0, e: "Sublimeren: de vloeibare toestand wordt overgeslagen." },
  { q: "Bij een faseovergang verandert de stof in een andere stof.", a: ["Juist", "Fout"], c: 1, e: "Fout! IJs, water en waterdamp zijn allemaal water. Alleen de toestand verandert." },
  { q: "Welke toestand heeft een eigen volume maar géén eigen vorm?", a: ["vloeistof", "vaste stof", "gas"], c: 0, e: "Een vloeistof neemt de vorm van het glas aan, maar het volume blijft gelijk." },
  { q: "Een plas water droogt op in de zon. Welke faseovergang?", a: ["verdampen", "condenseren", "smelten", "sublimeren"], c: 0, e: "Vloeibaar → gas = verdampen, ook al kookt het water niet." }
];

/* ---------- Sorteerspel ---------- */
LES.sorteer = {
  zuiver: {
    manden: [{ id: "z", naam: "Zuivere stof", emoji: "💎" }, { id: "m", naam: "Mengsel", emoji: "🥣" }],
    items: [
      ["gedestilleerd water", "z"], ["suiker", "z"], ["keukenzout", "z"], ["goud", "z"], ["zuurstofgas", "z"], ["koper", "z"], ["alcohol (ethanol)", "z"],
      ["lucht", "m"], ["zeewater", "m"], ["melk", "m"], ["cola", "m"], ["kraantjeswater", "m"], ["limonade", "m"], ["mayonaise", "m"], ["soep", "m"], ["granito", "m"]
    ],
    uitleg: { z: "Eén soort stofdeeltjes.", m: "Meer dan één soort stofdeeltjes." }
  },
  ovs: {
    manden: [{ id: "o", naam: "Organisme", emoji: "🌱" }, { id: "v", naam: "Voorwerp", emoji: "🪑" }, { id: "s", naam: "Stof", emoji: "🧱" }],
    items: [
      ["hond", "o"], ["eik", "o"], ["paddenstoel", "o"], ["bacterie", "o"], ["mens", "o"],
      ["fiets", "v"], ["stoel", "v"], ["gsm", "v"], ["lepel", "v"], ["fles", "v"],
      ["hout", "s"], ["plastic", "s"], ["ijzer", "s"], ["glas", "s"], ["katoen", "s"]
    ],
    uitleg: { o: "Het leeft.", v: "Een ding met een vorm en functie.", s: "Het materiaal waaruit iets gemaakt is." }
  },
  homo: {
    manden: [{ id: "ho", naam: "Homogeen", emoji: "🥛" }, { id: "he", naam: "Heterogeen", emoji: "🥗" }],
    items: [
      ["suikerwater", "ho"], ["lucht", "ho"], ["kraantjeswater", "ho"], ["thee", "ho"], ["zout water", "ho"], ["limonade (helder)", "ho"],
      ["zand in water", "he"], ["olie op water", "he"], ["muesli", "he"], ["granito", "he"], ["sinaasappelsap met vruchtvlees", "he"], ["modder", "he"]
    ],
    uitleg: { ho: "Je ziet de stoffen niet apart.", he: "Je ziet verschillende stukjes of lagen." }
  },
  toestand: {
    manden: [{ id: "va", naam: "Vast", emoji: "🧊" }, { id: "vl", naam: "Vloeibaar", emoji: "💧" }, { id: "ga", naam: "Gas", emoji: "💨" }],
    items: [
      ["ijs", "va"], ["ijzer", "va"], ["suiker", "va"], ["hout", "va"],
      ["water", "vl"], ["olie", "vl"], ["melk", "vl"], ["azijn", "vl"],
      ["waterdamp", "ga"], ["lucht", "ga"], ["helium", "ga"], ["zuurstofgas", "ga"]
    ],
    uitleg: { va: "Eigen vorm en volume (bij kamertemperatuur).", vl: "Eigen volume, vorm van het recipiënt.", ga: "Vult de hele ruimte." }
  }
};

/* ---------- Pijlenspel faseovergangen ---------- */
LES.fasen = [
  { van: "vast", naar: "vloeibaar", naam: "smelten", vb: "🧊 → 💧 Een ijsje in de zon" },
  { van: "vloeibaar", naar: "vast", naam: "stollen", vb: "💧 → 🧊 Water in de diepvries" },
  { van: "vloeibaar", naar: "gas", naam: "verdampen", vb: "💧 → 💨 Een plas droogt op" },
  { van: "gas", naar: "vloeibaar", naam: "condenseren", vb: "💨 → 💧 De badkamerspiegel beslaat" },
  { van: "vast", naar: "gas", naam: "sublimeren", vb: "🧊 → 💨 Droog ijs ‘rookt’" },
  { van: "gas", naar: "vast", naam: "rijpen", vb: "💨 → 🧊 Rijp op de autoruit" }
];
