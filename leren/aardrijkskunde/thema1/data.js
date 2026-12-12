/* Lesinhoud: Aardrijkskunde Thema 1 "Aardrijkskunde rondom ons" (1e middelbaar, GO!)
   Gebaseerd op de samenvatting uit de les, nagekeken met Vlaamse leerplannen.
   Alle tekst staat hier, zodat je ze makkelijk kan aanpassen. */

window.GEO = {};

GEO.bronnen = {
  les: {
    naam: "Samenvatting uit de les: ‘Aardrijkskunde Thema 1: Aardrijkskunde rondom ons’ (1e jaar, december 2026)",
    url: "https://docs.google.com/presentation/d/1t0kDffpvmhBYpgdtee_td4y7imqXwbmuVmTanoySKU0/edit",
    land: "LES"
  },
  golp: {
    naam: "GO! onderwijs van de Vlaamse Gemeenschap: leerplan 1ste graad A-stroom, Basisvorming",
    url: "https://pro.g-o.be/download/GOPRO-1830562155-27333/GO!%20SO%201ste%20graad%20A-stroom%20-%20leerplan%20Basisvorming",
    land: "BE"
  },
  govisie: {
    naam: "GO! Pedagogische begeleidingsdienst: Visietekst aardrijkskunde",
    url: "https://pro.g-o.be/download/GOPRO-1830562155-29313/Visietekst%20aardrijkskunde",
    land: "BE"
  },
  kovlp: {
    naam: "Katholiek Onderwijs Vlaanderen: leerplan Aardrijkskunde 1ste graad A-stroom (I-Aar-a, 2024)",
    url: "https://pro.katholiekonderwijs.vlaanderen/download/content/ddc95fb5-5729-4394-b2ee-98c1d4c3a0a0/attachments/I-Aar-a_oktober_24.pdf",
    land: "BE"
  },
  kovdiff: {
    naam: "Katholiek Onderwijs Vlaanderen: ‘Differentiatie: voorbeeld aardrijkskunde 1ste graad’ (doel: verschillen tussen landschappen verklaren vanuit relaties tussen landschapsvormende lagen)",
    url: "https://pro.katholiekonderwijs.vlaanderen/download/content/8e94833f-883e-4363-9ab1-71eafed62ba6/attachments/Differentiatie_-_voorbeeld_aardr_1ste_graad.pdf",
    land: "BE"
  },
  kovlpd: {
    naam: "Katholiek Onderwijs Vlaanderen: toelichting bij leerplandoelen aardrijkskunde (vegetatie als landschapsvormende laag, verbonden met klimaat, bodem en reliëf)",
    url: "https://pro.katholiekonderwijs.vlaanderen/download/content/1be10cfe-b1cb-4ea0-aff6-f826152088ab/attachments/LPD4.pdf",
    land: "BE"
  },
  plantyn: {
    naam: "Plantyn: Algemene Wereldatlas (de atlas uit de klas: gebruik de uitleg vooraan over register en kaartvakken)",
    url: "https://www.plantyn.com",
    land: "BE"
  },
  ne: { naam: "Natural Earth: vrije kaartgegevens (publiek domein), gebruikt voor de kaarten van de wereld en België", url: "https://www.naturalearthdata.com", land: "INT" },
  decreet: {
    naam: "Vlaamse overheid: decreet onderwijsdoelen eerste graad secundair onderwijs (eindtermen)",
    url: "https://themis.vlaanderen.be/files/1c4821b0-d653-11e9-99f3-0242ac1b0003/download",
    land: "BE"
  }
};

/* ---------- De 6 onderwerpen ---------- */
GEO.onderwerpen = [
  { id: "buiten", nr: 1, emoji: "👀", titel: "Wat zien we buiten rondom ons?", kort: "Landschap, natuurlijke en menselijke elementen",
    begrippen: ["landschap", "natuurlijk", "menselijk", "observatie"], spel: "speurtocht" },
  { id: "lagen", nr: 2, emoji: "🍰", titel: "Landschapsvormende lagen", kort: "De fysische laag en het landgebruik door de mens, en hun relaties",
    begrippen: ["lagen", "fysisch", "ondergrond", "landgebruik", "infrastructuur", "wisselwerking", "verticaal", "horizontaal"], spel: "lagen" },
  { id: "soorten", nr: 3, emoji: "🏞️", titel: "Soorten landschappen", kort: "Natuurlandschap en cultuurlandschap (landelijk, stedelijk, industrieel, haven, verkeer, toeristisch)",
    begrippen: ["natuurlandschap", "cultuurlandschap", "landelijk", "stedelijk", "industrieel", "havenlandschap", "verkeerslandschap", "toeristisch"], spel: "soorten" },
  { id: "orient", nr: 4, emoji: "🧭", titel: "Oriënteren of situeren", kort: "Windrichtingen, oriënteren met kaart, zon en uurwerk, hulpmiddelen, wereldgradennet, ligging",
    begrippen: ["orienteren", "windrichtingen", "manieren", "kaartorient", "kompas", "landschapsel", "zon", "uurwerk", "hulpmiddelen", "papierkaart", "routeplanner", "gnss", "situeren", "wereldgradennet", "parallel", "evenaar", "meridiaan", "nulmeridiaan", "keerkringen", "sterrenkundig", "relatief"], spel: "kompas" },
  { id: "naarkaart", nr: 5, emoji: "🛩️", titel: "Van landschap naar kaart", kort: "Luchtfoto’s, kaartsymbolen en plaatsen zoeken in de atlas",
    begrippen: ["hulpbronnen", "luchtfoto", "kaartbegrip", "vannaarkaart", "symbolen", "puntsymbool", "lijnsymbool", "vlaksymbool", "gis", "atlas", "register", "kaartvak"], spel: "naarkaart" },
  { id: "kaart", nr: 6, emoji: "🗺️", titel: "Kaart en schaal", kort: "Kaartonderdelen, breukschaal en lijnschaal",
    begrippen: ["titel", "legende", "schaal", "orientatie", "hoogtelijnen", "breukschaal", "lijnschaal", "groteschaal"], spel: "kaart" },
  { id: "stappen", nr: 7, emoji: "🪜", titel: "Het aardrijkskundig stappenplan", kort: "Waarnemen, vraag, hypothese, verzamelen, verwerken, besluiten, controleren",
    begrippen: ["stappenplan", "stap1", "stap2", "stap3", "stap4", "stap5", "stap6", "stap7"], spel: "stappen" },
  { id: "wereld", nr: 8, emoji: "🌍", titel: "De wereld in delen", kort: "Continenten, werelddelen en oceanen",
    begrippen: ["continent", "werelddeel", "contverschil", "oceaan"], spel: "wereld" },
  { id: "belgie", nr: 9, emoji: "🇧🇪", titel: "België in delen", kort: "Gewesten, provincies, provinciehoofdsteden en rivieren",
    begrippen: ["gewest", "provincie", "provhoofdstad", "schelde", "maas"], spel: "belgie" }
];

/* ---------- Begrippen ---------- */
GEO.begrippen = {
  continent: { titel: "Continent", def: "Een continent is een groot, aaneengesloten deel van het aardoppervlak (land).", uitleg: "De continenten zijn Eurazië, Afrika, Amerika, Australië en Antarctica. Afrika hangt bij Suez en Noord- en Zuid-Amerika hangen bij Panama maar met een smalle strook aan elkaar vast. Daarom tellen sommige boeken ze apart.", vb: ["Eurazië = Europa + Azië samen", "Amerika = Noord- + Zuid-Amerika"], tip: "Continent = land dat aan elkaar HANGT (zoals ‘continu’).", bron: ["les"] },
  werelddeel: { titel: "Werelddeel", def: "Een werelddeel is een politieke, culturele en historische onderverdeling van de wereld.", uitleg: "Er zijn 7 werelddelen: Europa, Azië, Afrika, Noord-Amerika, Zuid-Amerika, Oceanië en Antarctica. Europa en Azië liggen op hetzelfde continent. De grens tussen beide is een afspraak: het Oeralgebergte, de Oeralrivier, de Kaspische Zee, de Kaukasus en de Bosporus.", vb: ["Europa en Azië: 2 werelddelen, 1 continent", "Oceanië = Australië + Nieuw-Zeeland + de eilanden in de Stille Oceaan"], tip: "Werelddeel = door MENSEN afgesproken.", bron: ["les"] },
  contverschil: { titel: "Continent of werelddeel?", def: "Een continent bepaal je met de natuur (aaneengesloten land), een werelddeel met politiek, cultuur en geschiedenis.", uitleg: "Daarom is Eurazië één continent maar zijn Europa en Azië twee werelddelen. Australië is een continent, Oceanië een werelddeel (met ook Nieuw-Zeeland en vele eilanden).", vb: ["continent: Eurazië", "werelddelen: Europa en Azië"], tip: "Continent = NATUUR, werelddeel = MENS.", bron: ["les"] },
  oceaan: { titel: "Oceanen", def: "Een oceaan is een zeer grote watermassa tussen de continenten. Er zijn 5 oceanen: de Stille Oceaan, de Atlantische Oceaan, de Indische Oceaan, de Noordelijke IJszee en de Zuidelijke Oceaan.", uitleg: "De Stille Oceaan is de grootste, tussen Azië/Australië en Amerika. De Atlantische Oceaan ligt tussen Europa/Afrika en Amerika. De Indische Oceaan ligt tussen Afrika, Azië en Australië. De Noordelijke IJszee ligt rond de Noordpool, de Zuidelijke Oceaan rond Antarctica.", vb: ["België ligt aan de Noordzee, een deel van de Atlantische Oceaan"], tip: "Van groot naar klein: Stille, Atlantische, Indische, Zuidelijke, IJszee.", bron: ["les"] },
  gewest: { titel: "Gewesten", def: "België is verdeeld in 3 gewesten: het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest.", uitleg: "Een gewest regelt zaken die met het grondgebied te maken hebben, zoals wegen, ruimtelijke ordening en milieu. Het Vlaams Gewest heeft 5 provincies, het Waals Gewest ook. Het Brussels Hoofdstedelijk Gewest heeft geen provincies. Brussel is de hoofdstad van België en van Vlaanderen; Namen is de hoofdstad van Wallonië.", vb: ["Vlaams Gewest (noorden)", "Waals Gewest (zuiden)", "Brussels Hoofdstedelijk Gewest (19 gemeenten)"], tip: "3 gewesten, 10 provincies, 1 Brussel zonder provincie.", bron: ["les"] },
  provincie: { titel: "Provincies", def: "België telt 10 provincies: 5 in het Vlaams Gewest en 5 in het Waals Gewest.", uitleg: "Vlaanderen: West-Vlaanderen, Oost-Vlaanderen, Antwerpen, Limburg en Vlaams-Brabant. Wallonië: Henegouwen, Waals-Brabant, Namen, Luik en Luxemburg. Brussel hoort bij geen enkele provincie.", vb: ["Limburg ligt in het oosten van Vlaanderen", "Luxemburg is de grootste provincie"], tip: "Let op: de provincie Luxemburg is niet hetzelfde als het land Luxemburg!", bron: ["les"] },
  provhoofdstad: { titel: "Provinciehoofdsteden", def: "Elke provincie heeft een hoofdstad waar het provinciebestuur zit.", uitleg: "West-Vlaanderen → Brugge · Oost-Vlaanderen → Gent · Antwerpen → Antwerpen · Limburg → Hasselt · Vlaams-Brabant → Leuven · Waals-Brabant → Waver · Henegouwen → Bergen · Namen → Namen · Luik → Luik · Luxemburg → Aarlen.", vb: ["Waver (Fr. Wavre)", "Bergen (Fr. Mons)", "Aarlen (Fr. Arlon)"], tip: "Antwerpen, Namen en Luik: provincie en hoofdstad hebben dezelfde naam.", bron: ["les"] },
  schelde: { titel: "Schelde en Leie", def: "De Schelde ontspringt in Frankrijk en stroomt via Doornik, Oudenaarde, Gent en Antwerpen naar de Noordzee. De Leie is een zijrivier die in Gent in de Schelde uitmondt.", uitleg: "Ook de Leie komt uit Frankrijk. Ze stroomt langs Kortrijk en Deinze naar Gent. Via de Westerschelde (in Nederland) kunnen zeeschepen de haven van Antwerpen bereiken.", vb: ["Gent: samenvloeiing van Leie en Schelde", "Antwerpen ligt aan de Schelde"], tip: "Leie + Schelde = Gent.", bron: ["les"] },
  maas: { titel: "Maas en Samber", def: "De Maas ontspringt in Frankrijk en stroomt via Dinant, Namen en Luik naar Nederland. De Samber is een zijrivier die in Namen in de Maas uitmondt.", uitleg: "Ook de Samber komt uit Frankrijk. Ze stroomt langs Charleroi naar Namen. Na Luik vormt de Maas een stuk van de grens tussen Limburg en Nederland.", vb: ["Namen: samenvloeiing van Samber en Maas", "Luik ligt aan de Maas"], tip: "Samber + Maas = Namen.", bron: ["les"] },
  landschap: { titel: "Landschap", def: "Een landschap is het zichtbare deel van het aardoppervlak.", uitleg: "Alles wat je ziet als je buiten rondkijkt: heuvels, rivieren, bossen, maar ook huizen, wegen en fabrieken.", vb: ["het uitzicht vanaf een heuvel", "een foto van je straat"], tip: "Landschap = wat je ZIET.", bron: ["les", "kovlp"] },
  natuurlijk: { titel: "Natuurlijke elementen", def: "Natuurlijke elementen zijn delen van het landschap die niet door de mens gemaakt zijn: reliëf, water, bodem en vegetatie.", uitleg: "Reliëf = de hoogteverschillen (heuvels, dalen). Vegetatie = de planten (bos, gras, heide).", vb: ["een heuvel", "een rivier", "een bos", "zandgrond"], tip: "Reliëf, Water, Bodem, Vegetatie: ‘Rode Wolven Bijten Vaak’.", bron: ["les", "kovlpd"] },
  menselijk: { titel: "Menselijke elementen", def: "Menselijke elementen zijn delen van het landschap die door de mens gemaakt of veranderd zijn: gebouwen, wegen, landbouw en industrie.", uitleg: "Een akker is ook menselijk, want de boer heeft het land omgeploegd en ingezaaid!", vb: ["huizen", "een autosnelweg", "een maïsveld", "een fabriek"], tip: "Heeft een mens het gemaakt of aangelegd? Dan is het menselijk.", bron: ["les"] },
  observatie: { titel: "Observatieprotocol", def: "Een observatieprotocol is een systematische beschrijving van het landschap: je kijkt volgens een vast plan.", uitleg: "Je werkt stap voor stap, bijvoorbeeld van voorgrond naar middengrond naar achtergrond, en je noteert eerst de natuurlijke en dan de menselijke elementen. Zo vergeet je niets.", vb: ["Voorgrond: een weide met koeien", "Middengrond: een dorp met kerk", "Achtergrond: beboste heuvels"], tip: "Systematisch = met een vaste volgorde.", bron: ["les"] },

  lagen: { titel: "Landschapsvormende lagen", def: "Landschapsvormende lagen zijn de onderdelen die samen een landschap vormen. Er zijn twee groepen: de fysische laag (reliëf, vegetatie, bodem, ondergrond) en het landgebruik door de mens (bebouwing, infrastructuur, landbouw, industrie).", uitleg: "Stel je het landschap voor als een taart met laagjes. Onderaan de natuur, bovenaan wat de mens ermee doet. Elke laag kan je apart bestuderen, maar ze beïnvloeden elkaar.", vb: ["reliëf", "ondergrond", "bebouwing", "infrastructuur"], tip: "Onder = natuur (fysisch), boven = mens (landgebruik).", bron: ["les", "kovdiff", "golp"] },
  fysisch: { titel: "Fysische laag", def: "De fysische laag is het natuurlijke deel van het landschap: reliëf, vegetatie, bodem en ondergrond.", uitleg: "Reliëf = de hoogteverschillen (heuvels, dalen, vlaktes). Vegetatie = de plantengroei (bos, gras, heide). Bodem = de bovenste laag waarin planten wortelen. Ondergrond = de gesteenten onder de bodem. Deze lagen zijn er ook zonder de mens.", vb: ["reliëf: heuvels", "vegetatie: loofbos", "bodem: zandgrond", "ondergrond: krijtgesteente"], tip: "‘Rare Vissen Bijten Onder water’: Reliëf, Vegetatie, Bodem, Ondergrond.", bron: ["les", "kovlpd"] },
  ondergrond: { titel: "Ondergrond", def: "De ondergrond is de laag onder de bodem: het gesteente (bv. zand, klei, krijt, zandsteen of leisteen).", uitleg: "De bodem is het bovenste laagje waarin planten groeien. Daaronder zit de ondergrond. Uit de ondergrond ontstaat (heel langzaam) de bodem, en ze bepaalt mee of de grond nat of droog is.", vb: ["leisteen in de Ardennen", "zand in de Kempen", "klei in de Polders"], tip: "Bodem = boven (planten), ondergrond = eronder (gesteente).", bron: ["les"] },
  landgebruik: { titel: "Landgebruik door de mens", def: "Het landgebruik door de mens toont hoe mensen het land gebruiken: bebouwing, infrastructuur, landbouw en industrie.", uitleg: "Bebouwing = huizen en andere gebouwen om te wonen, winkelen, naar school te gaan… Infrastructuur = de verbindingen (wegen, spoorwegen, kanalen…). Landbouw = akkers en weiden. Industrie = fabrieken en bedrijven.", vb: ["bebouwing: een dorp", "infrastructuur: een spoorlijn", "landbouw: weiden", "industrie: een fabriek"], tip: "‘Boeren Isoleren Liever Iglo’s’: Bebouwing, Infrastructuur, Landbouw, Industrie.", bron: ["les"] },
  infrastructuur: { titel: "Infrastructuur", def: "Infrastructuur zijn de voorzieningen om mensen, goederen en energie te verplaatsen: wegen, spoorwegen, kanalen, bruggen, havens, luchthavens en leidingen.", uitleg: "Infrastructuur verbindt plaatsen met elkaar. Daardoor zorgt ze vaak voor horizontale relaties.", vb: ["de E40", "het Albertkanaal", "een hoogspanningslijn"], tip: "Infrastructuur = alles wat VERBINDT.", bron: ["les"] },
  wisselwerking: { titel: "Wisselwerking", def: "Wisselwerking betekent dat de landschapsvormende lagen elkaar voortdurend beïnvloeden.", uitleg: "Een vruchtbare bodem trekt landbouw aan. Waar mensen gaan wonen (bebouwing), komen wegen (infrastructuur). En de mens verandert de natuur: voor akkers kapt hij bossen (vegetatie).", vb: ["vlak reliëf → makkelijk wegen aanleggen", "vruchtbare bodem → landbouw", "nieuwe wijk → bos verdwijnt"], tip: "Wissel = heen en weer: lagen werken op elkaar in.", bron: ["les", "kovdiff"] },
  verticaal: { titel: "Verticale relatie", def: "Een verticale relatie is een verband tussen verschillende lagen op dezelfde plaats.", uitleg: "Denk aan de taart: je snijdt recht naar beneden door de lagen op één plek.", vb: ["vruchtbare bodem zorgt voor akkerbouw", "steile hellingen → bos in plaats van akkers"], tip: "VERTICAAL = op dezelfde plaats, lagen boven elkaar ↕.", bron: ["les", "kovdiff"] },
  horizontaal: { titel: "Horizontale relatie", def: "Een horizontale relatie is een verband tussen verschillende plaatsen: er is uitwisseling over een afstand.", uitleg: "Mensen, goederen of water verplaatsen zich van de ene plek naar de andere.", vb: ["pendelaars reizen naar de stad", "groenten van het platteland naar de supermarkt in de stad"], tip: "HORIZONTAAL = tussen plaatsen ↔ (zoals de horizon).", bron: ["les"] },

  natuurlandschap: { titel: "Natuurlandschap", def: "Een natuurlandschap is een landschap zonder menselijke ingrepen: alleen de natuur (reliëf, vegetatie, bodem, ondergrond) bepaalt hoe het eruitziet.", uitleg: "In België bestaat er bijna geen echt natuurlandschap meer: bijna overal heeft de mens iets veranderd. Denk aan het regenwoud of de poolgebieden.", vb: ["tropisch regenwoud", "Antarctica", "hooggebergte"], tip: "Geen mens te bekennen!", bron: ["les"] },
  cultuurlandschap: { titel: "Cultuurlandschap", def: "Een cultuurlandschap is een landschap dat door de mens veranderd of ingericht is.", uitleg: "Bijna alle landschappen in België zijn cultuurlandschappen. Er zijn zes soorten: het landelijk, stedelijk, industrieel, haven-, verkeers- en toeristisch landschap. Ook een park of een aangeplant bos is cultuurlandschap!", vb: ["landelijk: akkers en weiden", "stedelijk: een stadscentrum", "industrieel: een industriezone", "havenlandschap: de haven van Zeebrugge", "verkeerslandschap: een snelwegknooppunt", "toeristisch: de dijk van Blankenberge"], tip: "CULTUUR = gemaakt door mensen. Natuur ↔ cultuur.", bron: ["les"] },
  landelijk: { titel: "Landelijk landschap", def: "In een landelijk landschap overheersen landbouw en natuur.", uitleg: "Een soort cultuurlandschap. Weinig huizen, veel akkers, weiden en bossen. Ook ‘platteland’ genoemd.", vb: ["de Polders", "de Kempen met bossen en weiden", "een dorp tussen akkers"], tip: "Landelijk = landbouw.", bron: ["les"] },
  stedelijk: { titel: "Stedelijk landschap", def: "Een stedelijk landschap heeft dichte bebouwing en veel diensten.", uitleg: "Een soort cultuurlandschap. Diensten zijn bv. winkels, scholen, ziekenhuizen, banken. Veel mensen op een kleine oppervlakte.", vb: ["het centrum van Gent", "Brussel", "Antwerpen"], tip: "Stedelijk = stad.", bron: ["les"] },
  industrieel: { titel: "Industrieel landschap", def: "In een industrieel landschap overheersen fabrieken en bedrijven.", uitleg: "Een soort cultuurlandschap. Grote fabrieksgebouwen, schoorstenen, opslagtanks en loodsen, vaak langs een kanaal, spoorlijn of snelweg. Industrie en havens liggen vaak naast elkaar: kijk wat het meest opvalt. Zie je vooral fabrieken, dan is het industrieel.", vb: ["een industriezone langs het Albertkanaal", "een staalbedrijf met hoogovens in Gent"], tip: "Industrieel = industrie = fabrieken.", bron: ["les"] },
  havenlandschap: { titel: "Havenlandschap", def: "In een havenlandschap overheersen de haven en wat erbij hoort: dokken, kaaien, kranen, sluizen en schepen.", uitleg: "Een soort cultuurlandschap. Hier worden goederen van schepen geladen en gelost en verder vervoerd met vrachtwagens, treinen en binnenschepen.", vb: ["de haven van Antwerpen", "de haven van Zeebrugge", "de haven van Gent"], tip: "Haven = schepen + kranen + containers.", bron: ["les"] },
  verkeerslandschap: { titel: "Verkeerslandschap", def: "In een verkeerslandschap overheerst de infrastructuur voor verkeer en vervoer: snelwegen, knooppunten, spoorwegen, stations en luchthavens.", uitleg: "Een soort cultuurlandschap. Veel ruimte wordt ingenomen door wegen, sporen of startbanen, en alles draait om het verplaatsen van mensen en goederen.", vb: ["het knooppunt van de Brusselse ring", "de luchthaven van Zaventem", "een groot rangeerstation"], tip: "Verkeerslandschap = alles draait om verplaatsen.", bron: ["les"] },
  toeristisch: { titel: "Toeristisch landschap", def: "In een toeristisch landschap overheersen voorzieningen voor toeristen en recreatie: hotels, vakantiewoningen, campings, pretparken en strandvoorzieningen.", uitleg: "Een soort cultuurlandschap. Het landschap is ingericht voor mensen die er op vakantie komen of zich ontspannen.", vb: ["de dijk van Blankenberge met hotels", "een pretpark zoals Plopsaland", "een skigebied in de Alpen"], tip: "Toeristisch = vakantie en vrije tijd.", bron: ["les"] },

  orienteren: { titel: "Oriënteren", def: "Oriënteren is bepalen in welke richting (windrichting) iets ligt of hoe je moet gaan.", uitleg: "Je gebruikt windrichtingen, de zon, een kompas of GPS.", vb: ["‘De school ligt ten noorden van mijn huis.’"], tip: "Oriënteren = RICHTING.", bron: ["les", "golp"] },
  windrichtingen: { titel: "Windrichtingen", def: "De hoofdwindstreken zijn noord (N), oost (O), zuid (Z) en west (W). Daartussen liggen de tussenstreken: NO, ZO, ZW en NW.", uitleg: "Kloksgewijs: N → O → Z → W. In het Nederlands schrijf je O voor oost (in het Engels E).", vb: ["NO = noordoost", "ZW = zuidwest"], tip: "‘Nooit Oefenen Zonder Woordenlijst’ = N, O, Z, W met de klok mee.", bron: ["les"] },
  zon: { titel: "Oriënteren met de zon", def: "Om 12 uur zonnetijd staat de zon in het zuiden.", uitleg: "De zon komt op in het oosten en gaat onder in het westen. Zonnetijd is niet hetzelfde als de tijd op je klok: in België staat de zon pas rond 13u40 (zomertijd) of 12u40 (wintertijd) in het zuiden.", vb: ["’s ochtends: zon in het oosten", "’s middags: zon in het zuiden", "’s avonds: zon in het westen"], tip: "Oost = Opkomst, West = Weg.", bron: ["les"] },
  manieren: { titel: "Manieren van oriënteren", def: "Je kunt je oriënteren met een kaart (samen met een kompas of met herkenbare landschapselementen), met de zon of met een uurwerk.", uitleg: "Bij alle manieren zoek je eerst één windrichting (meestal het noorden of het zuiden). Daarna vind je de andere windrichtingen met de windroos.", vb: ["kaart + kompas in het bos", "de zon ’s middags in het zuiden", "uurwerk + zon"], tip: "Kaart, Zon, Uurwerk: 3 manieren.", bron: ["les"] },
  kaartorient: { titel: "Oriënteren met een kaart", def: "Je oriënteert een kaart door ze zo te draaien dat het noorden van de kaart naar het echte noorden wijst. Dan ligt alles op de kaart in dezelfde richting als in het landschap.", uitleg: "Dat kan op twee manieren: met een kompas, of met herkenbare landschapselementen die je zowel in het landschap als op de kaart terugvindt.", vb: ["kaart draaien tot de noordpijl en de kompasnaald dezelfde kant op wijzen", "kaart draaien tot de kerk op de kaart in de richting van de echte kerk ligt"], tip: "Kaart juist gedraaid = wat vóór je ligt, ligt ook vóór je op de kaart.", bron: ["les"] },
  landschapsel: { titel: "Oriënteren met landschapselementen", def: "Je zoekt herkenbare elementen in het landschap (bv. een kerktoren, molen, rivier of brug) op de kaart en draait de kaart tot die elementen in dezelfde richting liggen als in het echt.", uitleg: "Handig als je geen kompas hebt. Kies elementen die opvallen en die zeker op de kaart staan.", vb: ["de kerktoren vóór je → draai de kaart tot de kerk boven ligt", "de rivier links van je → de rivier ligt links op de kaart"], tip: "Wat je ZIET = wat je op de kaart ZOEKT.", bron: ["les"] },
  uurwerk: { titel: "Oriënteren met een uurwerk", def: "Richt de kleine wijzer van een (wijzer)uurwerk naar de zon. Halverwege tussen de kleine wijzer en de 12 ligt het zuiden.", uitleg: "In de zomertijd gebruik je de 1 in plaats van de 12, want de klok staat dan een uur voor. Neem de kortste weg tussen de kleine wijzer en de 12 (of de 1). Het noorden ligt er recht tegenover. Dit werkt op het noordelijk halfrond en is een benadering.", vb: ["10 uur (wintertijd): halverwege tussen 10 en 12 = bij de 11 → zuiden", "16 uur (zomertijd): halverwege tussen 4 en 1 → bij half 3 → zuiden"], tip: "Wijzer naar de zon, de helft naar 12 (winter) of 1 (zomer) = Zuiden.", bron: ["les"] },
  hulpmiddelen: { titel: "Hulpmiddelen om de weg te vinden", def: "Om je weg te vinden kun je een papieren kaart, een routeplanner of een gps gebruiken. Welk hulpmiddel het best past, hangt af van de situatie.", uitleg: "Papieren kaart: overzicht, geen batterij of netwerk nodig. Routeplanner: vooraf een route plannen met afstand en reistijd. Gps: onderweg live de weg wijzen met je positie.", vb: ["wandelen in de stad → stadsplan", "reis voorbereiden → routeplanner", "met de auto onderweg → gps"], tip: "VOORAF = routeplanner, ONDERWEG = gps, OVERZICHT zonder batterij = papieren kaart.", bron: ["les"] },
  papierkaart: { titel: "Papieren kaart", def: "Een papieren kaart (bv. een stadsplan of wandelkaart) geeft een overzicht van een gebied en werkt zonder batterij, netwerk of satelliet.", uitleg: "Ideaal om rond te wandelen in een stad, in de natuur zonder bereik, of als je het overzicht van een gebied wilt zien.", vb: ["stadsplan van het toeristenbureau", "wandelkaart op een berghut"], tip: "Papier valt nooit zonder batterij.", bron: ["les"] },
  routeplanner: { titel: "Routeplanner", def: "Met een routeplanner (op computer of gsm) plan je vooraf een route. Je ziet de afstand, de reistijd en de wegen die je neemt.", uitleg: "Je gebruikt hem vóór je vertrekt, bv. om te kiezen tussen routes, een reis voor te bereiden of te weten hoe laat je moet vertrekken.", vb: ["thuis kijken hoe lang je naar zee rijdt", "een fietsroute plannen voor zondag"], tip: "Routeplanner = Reis voorbereiden.", bron: ["les"] },
  kompas: { titel: "Kompas", def: "Een kompas heeft een magneetnaald die steeds naar het noorden wijst.", uitleg: "Draai het kompas tot de naald op de N staat, dan weet je alle andere richtingen.", vb: ["wandelen in het bos", "oriënteringsloop"], tip: "Houd een kompas weg van metaal en magneten.", bron: ["les"] },
  gnss: { titel: "GPS / GNSS", def: "GPS of GNSS is plaatsbepaling via satellietnavigatie.", uitleg: "Een gps wijst je onderweg live de weg, want hij weet waar je bent. GNSS = Global Navigation Satellite System. GPS is het Amerikaanse systeem, Galileo het Europese. Je gsm ontvangt signalen van satellieten en berekent zo waar je bent.", vb: ["Google Maps op je gsm", "de gps in de auto"], tip: "GNSS = de algemene naam, GPS = één bekend systeem.", bron: ["les"] },
  situeren: { titel: "Situeren", def: "Situeren is de ligging van een plaats aangeven. Dat kan sterrenkundig (met coördinaten) of relatief (ten opzichte van iets anders).", uitleg: "Situeren = zeggen WAAR iets ligt. Oriënteren = zeggen in welke RICHTING.", vb: ["Brussel: 50°51' NB, 4°21' OL", "Brussel ligt centraal in België"], tip: "Situeren = SITUATIE = ligging.", bron: ["les", "golp"] },
  wereldgradennet: { titel: "Wereldgradennet", def: "Het wereldgradennet is een net van denkbeeldige lijnen rond de aarde: parallellen en meridianen.", uitleg: "Met dit net kan je elke plaats op aarde precies aanduiden met een breedtegraad en een lengtegraad.", vb: ["Brussel: 50°51' NB, 4°21' OL"], tip: "Zoals het rooster bij zeeslag: rij + kolom.", bron: ["les", "golp"] },
  parallel: { titel: "Parallellen (breedtecirkels)", def: "Parallellen of breedtecirkels lopen van oost naar west rond de aarde.", uitleg: "Ze geven de breedtegraad: hoe ver een plaats ten noorden (NB) of ten zuiden (ZB) van de evenaar ligt, van 0° tot 90°.", vb: ["50° NB loopt door België"], tip: "Parallel = evenwijdig, ze raken elkaar nooit. Breedte = NB/ZB.", bron: ["les"] },
  evenaar: { titel: "Evenaar (0°)", def: "De evenaar is de parallel van 0°. Ze verdeelt de aarde in het noordelijk en het zuidelijk halfrond.", uitleg: "De evenaar is de langste parallel, ongeveer 40 000 km.", vb: ["loopt door Ecuador, Kenia en Indonesië"], tip: "Evenaar = even ver van beide polen.", bron: ["les"] },
  keerkringen: { titel: "Bijzondere parallellen", def: "Bijzondere parallellen zijn de Kreeftskeerkring (23°26' NB), de Steenbokskeerkring (23°26' ZB) en de poolcirkels (66°34' NB en ZB).", uitleg: "Tussen de keerkringen liggen de tropen.", vb: ["Kreeftskeerkring: door de Sahara", "Steenbokskeerkring: door Australië"], tip: "Alfabetisch van boven naar onder: K(reeft) komt vóór S(teenbok), dus Kreeft boven (noord), Steenbok onder (zuid).", bron: ["les"] },
  meridiaan: { titel: "Meridianen (lengtelijnen)", def: "Meridianen of lengtelijnen lopen van de noordpool naar de zuidpool.", uitleg: "Ze geven de lengtegraad: hoe ver een plaats ten oosten (OL) of ten westen (WL) van de nulmeridiaan ligt, van 0° tot 180°.", vb: ["4° OL loopt door Brussel"], tip: "Meridianen zijn allemaal even lang, ze komen samen aan de polen. Lengte = OL/WL.", bron: ["les"] },
  nulmeridiaan: { titel: "Nulmeridiaan (0°)", def: "De nulmeridiaan is de meridiaan van 0°. Ze verdeelt de aarde in het oostelijk en het westelijk halfrond.", uitleg: "Ze loopt door Greenwich bij Londen.", vb: ["Greenwich (Londen)"], tip: "Nul-meridiaan = start van de lengtegraden.", bron: ["les"] },
  sterrenkundig: { titel: "Sterrenkundige ligging", def: "De sterrenkundige ligging geeft de exacte plaats met coördinaten op het wereldgradennet: breedtegraad (NB/ZB) en lengtegraad (OL/WL).", uitleg: "Je vertrekt van de evenaar en de nulmeridiaan. Eerst de breedte, dan de lengte.", vb: ["Brussel: 50°51' NB, 4°21' OL"], tip: "Sterrenkundig = met graden. Eerst breedte (NB/ZB), dan lengte (OL/WL).", bron: ["les"] },
  relatief: { titel: "Relatieve ligging", def: "De relatieve ligging beschrijft waar iets ligt ten opzichte van andere referentiepunten, met windrichting, afstand en nabije elementen.", uitleg: "Referentiepunten kunnen zijn: een continent, land, regio, zee, rivier of reliëf.", vb: ["Brussel ligt centraal in België", "Oostende ligt aan de Noordzee", "Luik ligt aan de Maas"], tip: "Relatief = in RELATIE tot iets anders.", bron: ["les"] },

  hulpbronnen: { titel: "Geografische hulpbronnen", def: "Geografische hulpbronnen zijn bronnen om informatie over de ruimte te vinden: kaarten, beeldmateriaal (luchtfoto’s, satellietbeelden) en de atlas.", uitleg: "Een luchtfoto wordt gemaakt vanuit een vliegtuig of drone, een satellietbeeld vanuit de ruimte.", vb: ["papieren kaart", "Google Earth", "atlas"], tip: "Kaart, beeld, atlas: KBA.", bron: ["les"] },
  gis: { titel: "Digitale kaart (GIS)", def: "Een GIS (geografisch informatiesysteem) is een digitale kaart waarop je lagen met informatie aan of uit kan zetten.", uitleg: "In Vlaanderen kan je bv. Geopunt gebruiken. Je kan in- en uitzoomen en lagen tonen (wegen, rivieren, bodem…).", vb: ["Geopunt Vlaanderen", "Google Maps"], tip: "GIS = kaart met lagen, net als de landschapsvormende lagen!", bron: ["les"] },
  atlas: { titel: "Atlas", def: "Een atlas is een boek met kaarten. Je zoekt erin met de inhoudstafel, het register en de kaartwijzer.", uitleg: "Inhoudstafel: kaarten per onderwerp/gebied met paginanummer. Register: alfabetische lijst van plaatsnamen met pagina en zoekvak. Kaartwijzer: overzichtskaart die toont op welke pagina een gebied staat.", vb: ["‘Luik’ opzoeken in het register"], tip: "Register = alfabetisch, achteraan in de atlas.", bron: ["les", "plantyn"] },
  register: { titel: "Register", def: "Het register is de alfabetische lijst van namen achteraan in de atlas. Achter elke naam staan het paginanummer en het kaartvak.", uitleg: "Zo zoek je: 1) zoek de naam alfabetisch in het register; 2) noteer de pagina en het kaartvak; 3) sla de atlas open op die pagina; 4) zoek het kaartvak (letter + cijfer langs de rand van de kaart); 5) zoek de naam in dat vakje. Kijk in de uitleg vooraan in jouw atlas hoe het register precies werkt.", vb: ["een regel in het register: naam → pagina → kaartvak"], tip: "Register = REgister = REcht naar de juiste pagina.", bron: ["les", "plantyn"] },
  kaartvak: { titel: "Kaartvak", def: "Een kaartvak is een vakje van het rooster op een atlaskaart. Je vindt het met een letter en een cijfer langs de rand van de kaart, bv. C4.", uitleg: "De letters en cijfers staan langs de randen van de kaart. Volg de kolom van de letter en de rij van het cijfer: waar ze elkaar kruisen, ligt het kaartvak. Daarbinnen zoek je de naam.", vb: ["C4: kolom C, rij 4"], tip: "Zoals bij zeeslag: letter + cijfer.", bron: ["les", "plantyn"] },
  luchtfoto: { titel: "Luchtfoto", def: "Een luchtfoto is een foto van het aardoppervlak, genomen vanuit een vliegtuig, helikopter of drone.", uitleg: "Een verticale luchtfoto is recht van boven genomen (zoals een kaart). Een schuine luchtfoto is schuin genomen: je ziet ook de zijkanten van gebouwen. Een satellietbeeld wordt vanuit de ruimte gemaakt en toont een veel groter gebied.", vb: ["verticale luchtfoto van je dorp", "Google Earth"], tip: "Luchtfoto = foto uit de lucht.", bron: ["les"] },
  kaartbegrip: { titel: "Kaart", def: "Een kaart is een verkleinde en vereenvoudigde voorstelling van (een deel van) het aardoppervlak, van bovenaf gezien, met symbolen en kleuren.", uitleg: "Verkleind: met een schaal. Vereenvoudigd: alleen wat belangrijk is staat erop. Met symbolen: in de legende staat wat ze betekenen.", vb: ["wandelkaart", "atlaskaart", "stadsplan"], tip: "Kaart = Kleiner + Simpeler + Symbolen.", bron: ["les"] },
  vannaarkaart: { titel: "Van luchtfoto naar kaart", def: "Om van een luchtfoto een kaart te maken, verklein je, vereenvoudig je en stel je landschapselementen voor met symbolen en kleuren. Je voegt namen, een legende, een schaal en een noordpijl toe.", uitleg: "Details zoals auto’s, schaduwen en losse bomen laat je weg. Een bos wordt een groen vlak, een weg een rode lijn, een kerk een kruisje.", vb: ["bos op de foto → groen vlak op de kaart", "kerk op de foto → kruisje op de kaart"], tip: "Weglaten, vereenvoudigen, symbolen.", bron: ["les"] },
  symbolen: { titel: "Kaartsymbolen", def: "Op een kaart worden landschapselementen voorgesteld door symbolen: punt-, lijn- en vlaksymbolen. De legende verklaart ze.", uitleg: "Puntsymbool: één plaats (kerk, station). Lijnsymbool: iets langs (weg, rivier, spoorweg). Vlaksymbool: een oppervlakte (bos, meer, bebouwing).", vb: ["✝ kerk", "rode lijn = autosnelweg", "groen vlak = bos"], tip: "Punt · Lijn · Vlak, de legende zegt wat het is.", bron: ["les"] },
  puntsymbool: { titel: "Puntsymbool", def: "Een puntsymbool stelt een element op één plaats voor, bv. een kerk, station, kasteel of vuurtoren.", uitleg: "Meestal een klein tekentje: een kruisje, een stip, een vierkantje.", vb: ["✝ kerk", "■ station", "★ hoofdstad"], tip: "Punt = één plek.", bron: ["les"] },
  lijnsymbool: { titel: "Lijnsymbool", def: "Een lijnsymbool stelt een element voor dat lang en smal is, bv. een weg, rivier, spoorweg, kanaal of grens.", uitleg: "De kleur en de soort lijn (vol, streepjes, dubbel) tonen wat het is.", vb: ["rode lijn = autosnelweg", "blauwe lijn = rivier", "streep-stip = grens"], tip: "Lijn = iets langs.", bron: ["les"] },
  vlaksymbool: { titel: "Vlaksymbool", def: "Een vlaksymbool stelt een oppervlakte voor, bv. een bos, meer, akker of bebouwing.", uitleg: "Meestal een gekleurd vlak, soms met een patroontje (boompjes voor bos).", vb: ["groen = bos", "blauw = meer", "rood/roze = bebouwing"], tip: "Vlak = een stuk oppervlakte.", bron: ["les"] },
  titel: { titel: "Titel", def: "De titel vertelt het onderwerp en het gebied van de kaart.", uitleg: "Bv. ‘België: bevolkingsdichtheid’: gebied = België, onderwerp = bevolkingsdichtheid.", vb: ["Europa: reliëf"], tip: "WAT en WAAR.", bron: ["les"] },
  legende: { titel: "Legende", def: "De legende verklaart de kleuren en symbolen op de kaart.", uitleg: "Zonder legende weet je niet wat een blauwe lijn of een rood vierkantje betekent.", vb: ["blauw = water", "✈ = luchthaven"], tip: "Legende = de ‘vertaling’ van de kaart.", bron: ["les"] },
  schaal: { titel: "Schaal", def: "De schaal is de verhouding tussen de afstand op de kaart en de afstand in werkelijkheid.", uitleg: "Er zijn twee soorten: de breukschaal (1 : 50 000) en de lijnschaal (een balkje met afstanden).", vb: ["1 : 50 000", "0 — 5 km"], tip: "Schaal = hoeveel keer kleiner.", bron: ["les"] },
  orientatie: { titel: "Oriëntatie (noordpijl)", def: "De noordpijl toont de juiste richting: waar het noorden ligt op de kaart.", uitleg: "Meestal ligt het noorden bovenaan, maar niet altijd!", vb: ["een pijl met N"], tip: "Altijd eerst de noordpijl zoeken.", bron: ["les"] },
  hoogtelijnen: { titel: "Hoogtelijnen", def: "Hoogtelijnen zijn lijnen die punten met dezelfde hoogte verbinden.", uitleg: "Liggen ze dicht bij elkaar, dan is het steil. Liggen ze ver uit elkaar, dan is het vlak.", vb: ["een heuvel ziet eruit als ringen in elkaar"], tip: "Dicht = steil, ver = vlak.", bron: ["les"] },
  breukschaal: { titel: "Breukschaal", def: "Een breukschaal schrijf je als een breuk, bv. 1 : 50 000. 1 cm op de kaart = 50 000 cm in het echt.", uitleg: "50 000 cm = 500 m. Dus bij 1 : 50 000 is 1 cm op de kaart = 500 m in het echt. Reken: cm → m (÷ 100) → km (÷ 1000).", vb: ["1 : 50 000 → 1 cm = 500 m", "1 : 100 000 → 1 cm = 1 km"], tip: "Schrap 2 nullen = meter, schrap 5 nullen = kilometer.", bron: ["les"] },
  lijnschaal: { titel: "Lijnschaal", def: "Een lijnschaal is een balkje op de kaart waarmee je afstanden direct kan meten met je meetlat.", uitleg: "Voordeel: als je de kaart vergroot of verkleint (kopie, scherm), blijft de lijnschaal juist, want ze verandert mee.", vb: ["0 — 5 km"], tip: "Lijnschaal = meten zonder rekenen.", bron: ["les"] },
  groteschaal: { titel: "Grote vs. kleine schaal", def: "Een kaart op grote schaal toont een klein gebied met veel detail. Een kaart op kleine schaal toont een groot gebied met weinig detail.", uitleg: "Hoe kleiner het getal achter de 1 :, hoe groter de schaal. 1 : 10 000 (stadsplan) is een grotere schaal dan 1 : 10 000 000 (wereldkaart).", vb: ["grote schaal: stadsplan 1 : 10 000", "kleine schaal: wereldkaart 1 : 50 000 000"], tip: "GROTE schaal = GROTE details (maar klein gebied).", bron: ["les"] },

  stappenplan: { titel: "Aardrijkskundig stappenplan", def: "Het aardrijkskundig stappenplan is een vaste werkwijze in 7 stappen om een aardrijkskundig verschijnsel te onderzoeken: waarnemen, onderzoeksvraag, hypothese, informatie verzamelen, informatie verwerken, besluit, hypothese controleren.", uitleg: "Zo werk je als een echte geograaf: je ziet iets, stelt een vraag, gokt een antwoord, zoekt het uit en kijkt of je gok klopte.", vb: ["Waarom overstroomt de Dender zo vaak?", "Waarom ligt er een grote haven in Antwerpen?"], tip: "Zien → Vragen → Vermoeden → Zoeken → Verwerken → Besluiten → Controleren.", bron: ["les", "govisie"] },
  stap1: { titel: "Stap 1: verschijnsel waarnemen", def: "Je neemt een aardrijkskundig verschijnsel waar: je merkt iets op in het landschap, in het nieuws, op een foto of kaart.", uitleg: "Een verschijnsel is iets wat je kunt zien of meten, zoals een overstroming, een file, een haven of een droge rivier.", vb: ["Je ziet op het nieuws dat de Dender buiten haar oevers is getreden."], tip: "Stap 1 = ZIEN: ‘Ik zie / ik merk op dat …’", bron: ["les"] },
  stap2: { titel: "Stap 2: onderzoeksvraag opstellen", def: "Je zet wat je waarnam om in een duidelijke onderzoeksvraag.", uitleg: "Goede vragen beginnen met Waar? Waarom daar? Hoe? Wat zijn de gevolgen? Je kunt ze beantwoorden door onderzoek.", vb: ["Waarom overstroomt de Dender zo vaak?"], tip: "Stap 2 eindigt met een VRAAGTEKEN.", bron: ["les"] },
  stap3: { titel: "Stap 3: hypothese formuleren", def: "Een hypothese is een voorlopig antwoord (een vermoeden) op je onderzoeksvraag.", uitleg: "Je bedenkt vóór je onderzoek wat het antwoord zou kunnen zijn. Later controleer je of het klopt.", vb: ["‘Ik denk dat de Dender overstroomt omdat het veel geregend heeft.’"], tip: "Hypothese = ‘Ik DENK dat … omdat …’", bron: ["les"] },
  stap4: { titel: "Stap 4: informatie verzamelen", def: "Je zoekt bronnen die je helpen om de vraag te beantwoorden.", uitleg: "Bronnen zijn bv. kaarten en de atlas, luchtfoto’s, grafieken, tabellen, teksten, cijfers, interviews, tellingen en terreinwerk.", vb: ["een reliëfkaart en neerslagcijfers opzoeken", "auto’s tellen aan de schoolpoort"], tip: "Stap 4 = ZOEKEN en VERZAMELEN.", bron: ["les"] },
  stap5: { titel: "Stap 5: informatie verwerken", def: "Je ordent en bekijkt de verzamelde informatie: je maakt tabellen, grafieken of kaarten en zoekt verbanden.", uitleg: "Je situeert het gebied op een kaart en zoekt relaties tussen de landschapsvormende lagen (verticaal en horizontaal).", vb: ["de neerslag in een grafiek zetten", "laaggelegen gebieden inkleuren op een kaart"], tip: "Stap 5 = ORDENEN: tabel, grafiek, kaart.", bron: ["les"] },
  stap6: { titel: "Stap 6: besluit trekken", def: "Je formuleert een antwoord op de onderzoeksvraag op basis van de verwerkte informatie.", uitleg: "Kort en duidelijk, en je gebruikt wat je in stap 5 ontdekt hebt.", vb: ["‘De Dender overstroomt vaak omdat …’"], tip: "Het besluit antwoordt op de vraag van stap 2.", bron: ["les"] },
  stap7: { titel: "Stap 7: hypothese controleren", def: "Je vergelijkt je besluit met je hypothese: klopte je vermoeden of niet?", uitleg: "Klopt het, dan is je hypothese bevestigd. Klopt het niet (helemaal), dan is ze weerlegd en leg je uit wat anders was.", vb: ["‘Mijn hypothese klopte: …’", "‘Mijn vermoeden was maar gedeeltelijk juist, want …’"], tip: "Stap 7 kijkt terug naar stap 3.", bron: ["les"] },
};

/* ---------- Quiz ---------- */
GEO.quiz = [
  { q: "Wat is stap 3 van het aardrijkskundig stappenplan?", a: ["een hypothese formuleren", "informatie verzamelen", "een onderzoeksvraag opstellen", "een besluit trekken"], c: 0, e: "1 waarnemen, 2 onderzoeksvraag, 3 hypothese, 4 verzamelen, 5 verwerken, 6 besluit, 7 hypothese controleren." },
  { q: "Wat is een hypothese?", a: ["Een voorlopig antwoord (vermoeden) op de onderzoeksvraag", "Het definitieve antwoord", "Een kaart van het gebied", "Een vraag over een plaats"], c: 0, e: "Hypothese = ‘Ik denk dat … omdat …’ vóór het onderzoek." },
  { q: "‘Je zet de neerslagcijfers in een grafiek.’ Welke stap is dat?", a: ["informatie verwerken", "informatie verzamelen", "een besluit trekken", "een verschijnsel waarnemen"], c: 0, e: "Ordenen in een tabel, grafiek of kaart = stap 5: informatie verwerken." },
  { q: "Wat doe je in de laatste stap van het stappenplan?", a: ["Je controleert of je hypothese klopte", "Je stelt een onderzoeksvraag op", "Je verzamelt informatie", "Je neemt een verschijnsel waar"], c: 0, e: "Stap 7: hypothese controleren (bevestigd of weerlegd)." },
  { q: "Met welke stap begint het aardrijkskundig stappenplan?", a: ["een aardrijkskundig verschijnsel waarnemen", "een hypothese formuleren", "informatie verzamelen", "een onderzoeksvraag opstellen"], c: 0, e: "Eerst zie je iets (waarnemen), daarna stel je er een vraag over." },
  { q: "Wat is een landschap?", a: ["Het zichtbare deel van het aardoppervlak", "Alleen de natuur", "Een kaart van een gebied", "Alles onder de grond"], c: 0, e: "Landschap = zichtbaar deel van het aardoppervlak." },
  { q: "Welk element is NATUURLIJK?", a: ["een rivier", "een autosnelweg", "een akker", "een kerk"], c: 0, e: "Een rivier is niet door de mens gemaakt. Een akker wel: de boer heeft die aangelegd." },
  { q: "Een maïsveld is een natuurlijk element.", a: ["Juist", "Fout"], c: 1, e: "Fout: landbouw is een menselijk element." },
  { q: "Wat is een observatieprotocol?", a: ["Een systematische beschrijving van het landschap", "Een soort kaart", "Een regel om te tekenen", "Een satellietfoto"], c: 0, e: "Je beschrijft het landschap volgens een vast plan." },
  { q: "Welke laag hoort bij de fysische laag?", a: ["ondergrond", "infrastructuur", "bebouwing", "industrie"], c: 0, e: "De fysische laag: reliëf, vegetatie, bodem en ondergrond." },
  { q: "Welke laag hoort bij het landgebruik door de mens?", a: ["infrastructuur", "reliëf", "bodem", "vegetatie"], c: 0, e: "Landgebruik door de mens: bebouwing, infrastructuur, landbouw en industrie." },
  { q: "Welke 4 lagen vormen de fysische laag?", a: ["reliëf, vegetatie, bodem, ondergrond", "reliëf, water, klimaat, bodem", "bebouwing, infrastructuur, landbouw, industrie", "bodem, ondergrond, landbouw, industrie"], c: 0, e: "Reliëf, vegetatie, bodem en ondergrond." },
  { q: "Wat is het verschil tussen bodem en ondergrond?", a: ["De bodem is de bovenste laag waarin planten groeien, de ondergrond is het gesteente eronder", "Er is geen verschil", "De ondergrond ligt boven de bodem", "De bodem is altijd zand, de ondergrond altijd klei"], c: 0, e: "Bodem = boven (planten wortelen erin), ondergrond = gesteente eronder." },
  { q: "Een spoorweg, een kanaal en een snelweg zijn voorbeelden van …", a: ["infrastructuur", "bebouwing", "vegetatie", "industrie"], c: 0, e: "Infrastructuur = alles wat plaatsen verbindt." },
  { q: "‘Vruchtbare bodem zorgt voor akkerbouw.’ Welke relatie is dit?", a: ["verticale relatie", "horizontale relatie"], c: 0, e: "Verticaal: verband tussen lagen op dezelfde plaats." },
  { q: "‘Pendelaars reizen elke dag naar de stad.’ Welke relatie is dit?", a: ["horizontale relatie", "verticale relatie"], c: 0, e: "Horizontaal: uitwisseling tussen verschillende plaatsen." },
  { q: "Wat betekent ‘wisselwerking’ tussen de lagen?", a: ["De lagen beïnvloeden elkaar voortdurend", "De lagen wisselen van plaats", "Er is maar één laag", "De lagen staan los van elkaar"], c: 0, e: "Lagen beïnvloeden elkaar voortdurend." },
  { q: "Een landschap zonder menselijke ingrepen is een …", a: ["natuurlandschap", "landelijk landschap", "stedelijk landschap", "industrieel landschap"], c: 0, e: "Natuurlandschap: geen menselijke ingrepen." },
  { q: "Wat is een cultuurlandschap?", a: ["Een landschap dat door de mens veranderd of ingericht is", "Een landschap zonder mensen", "Een landschap met musea", "Alleen een stad"], c: 0, e: "Cultuurlandschap = door de mens veranderd. Landelijk, stedelijk en industrieel zijn allemaal cultuurlandschappen." },
  { q: "Een landelijk landschap is een …", a: ["cultuurlandschap", "natuurlandschap"], c: 0, e: "Akkers en weiden zijn door de mens aangelegd, dus cultuurlandschap." },
  { q: "Welk landschap komt in België bijna niet meer voor?", a: ["natuurlandschap", "cultuurlandschap", "stedelijk landschap", "landelijk landschap"], c: 0, e: "Bijna overal in België heeft de mens het landschap veranderd." },
  { q: "De haven van Antwerpen met kranen, dokken en containerschepen is een …", a: ["havenlandschap", "toeristisch landschap", "landelijk landschap", "natuurlandschap"], c: 0, e: "Dokken, kaaien, kranen en schepen = havenlandschap." },
  { q: "Een industriezone met fabrieken en schoorstenen is een …", a: ["industrieel landschap", "verkeerslandschap", "stedelijk landschap", "havenlandschap"], c: 0, e: "Fabrieken en bedrijven overheersen = industrieel landschap." },
  { q: "De luchthaven van Zaventem met startbanen en een snelweg ernaast is een …", a: ["verkeerslandschap", "havenlandschap", "industrieel landschap", "stedelijk landschap"], c: 0, e: "Alles draait om verplaatsen: verkeerslandschap." },
  { q: "De dijk van Blankenberge met hotels, terrasjes en strandcabines is een …", a: ["toeristisch landschap", "stedelijk landschap", "havenlandschap", "natuurlandschap"], c: 0, e: "Ingericht voor vakantie en vrije tijd: toeristisch landschap." },
  { q: "Hoeveel soorten cultuurlandschap leer je?", a: ["6", "3", "4", "2"], c: 0, e: "Landelijk, stedelijk, industrieel, haven-, verkeers- en toeristisch landschap." },
  { q: "Dichte bebouwing en veel diensten: welk landschap?", a: ["stedelijk", "landelijk", "industrieel", "natuur"], c: 0, e: "Stedelijk landschap = stad." },
  { q: "Welke windrichting ligt tegenover noordoost?", a: ["zuidwest", "zuidoost", "noordwest", "west"], c: 0, e: "Tegenover NO ligt ZW." },
  { q: "Waar staat de zon om 12 uur zonnetijd?", a: ["in het zuiden", "in het noorden", "in het oosten", "in het westen"], c: 0, e: "Om 12u zonnetijd staat de zon in het zuiden." },
  { q: "Waar komt de zon op?", a: ["in het oosten", "in het westen", "in het zuiden", "in het noorden"], c: 0, e: "Oost = Opkomst." },
  { q: "Waarnaar wijst de magneetnaald van een kompas?", a: ["naar het noorden", "naar het zuiden", "naar de zon", "naar de evenaar"], c: 0, e: "De naald wijst steeds naar het noorden." },
  { q: "Wat is GNSS?", a: ["Plaatsbepaling via satellietnavigatie", "Een soort kompas", "Een atlasregister", "Een schaal"], c: 0, e: "GNSS = Global Navigation Satellite System; GPS is er één van." },
  { q: "Parallellen lopen …", a: ["van oost naar west", "van noordpool naar zuidpool", "schuin over de aarde", "alleen in Europa"], c: 0, e: "Parallellen (breedtecirkels) lopen oost-west." },
  { q: "Meridianen lopen …", a: ["van noordpool naar zuidpool", "van oost naar west", "rond de evenaar", "alleen op zee"], c: 0, e: "Meridianen (lengtelijnen) lopen van pool tot pool." },
  { q: "De evenaar verdeelt de aarde in …", a: ["een noordelijk en zuidelijk halfrond", "een oostelijk en westelijk halfrond", "vier delen", "land en zee"], c: 0, e: "Evenaar (0°): noordelijk en zuidelijk halfrond." },
  { q: "De nulmeridiaan verdeelt de aarde in …", a: ["een oostelijk en westelijk halfrond", "een noordelijk en zuidelijk halfrond", "tropen en poolgebieden"], c: 0, e: "Nulmeridiaan (0°): oostelijk en westelijk halfrond. Ze loopt door Greenwich." },
  { q: "Welke is GEEN bijzondere parallel?", a: ["nulmeridiaan", "Kreeftskeerkring", "Steenbokskeerkring", "noordpoolcirkel"], c: 0, e: "De nulmeridiaan is een meridiaan, geen parallel!" },
  { q: "‘Brussel: 50°51' NB, 4°21' OL’ is een …", a: ["sterrenkundige ligging", "relatieve ligging"], c: 0, e: "Met coördinaten = sterrenkundig." },
  { q: "‘Oostende ligt aan de Noordzee’ is een …", a: ["relatieve ligging", "sterrenkundige ligging"], c: 0, e: "Ten opzichte van een referentiepunt (de zee) = relatief." },
  { q: "NB en ZB horen bij de …", a: ["breedtegraad", "lengtegraad"], c: 0, e: "Noorder- en Zuiderbreedte = breedtegraad (parallellen)." },
  { q: "Welke 5 kaartonderdelen leer je?", a: ["titel, legende, schaal, oriëntatie, hoogtelijnen", "titel, register, prijs, kleur, schaal", "legende, kompas, zon, GPS, atlas", "titel, auteur, datum, schaal, bladzijde"], c: 0, e: "Titel, legende, schaal, oriëntatie (noordpijl) en hoogtelijnen." },
  { q: "Wat verklaart de kleuren en symbolen op een kaart?", a: ["de legende", "de titel", "de schaal", "de noordpijl"], c: 0, e: "De legende." },
  { q: "Hoogtelijnen liggen heel dicht bij elkaar. Het terrein is daar …", a: ["steil", "vlak", "nat", "bebost"], c: 0, e: "Dicht bij elkaar = steil." },
  { q: "Wat is een luchtfoto?", a: ["Een foto van het aardoppervlak genomen vanuit een vliegtuig of drone", "Een kaart met symbolen", "Een foto van wolken", "Een tekening van een landschap"], c: 0, e: "Luchtfoto = foto uit de lucht." },
  { q: "Wat doe je NIET als je van een luchtfoto een kaart maakt?", a: ["Alle details zoals auto’s en schaduwen tekenen", "Verkleinen", "Vereenvoudigen", "Symbolen en kleuren gebruiken"], c: 0, e: "Een kaart is vereenvoudigd: details laat je weg." },
  { q: "Een kerk op een kaart is meestal een …", a: ["puntsymbool", "lijnsymbool", "vlaksymbool"], c: 0, e: "Eén plaats = puntsymbool." },
  { q: "Een autosnelweg op een kaart is een …", a: ["lijnsymbool", "puntsymbool", "vlaksymbool"], c: 0, e: "Lang en smal = lijnsymbool." },
  { q: "Een bos op een kaart is een …", a: ["vlaksymbool", "lijnsymbool", "puntsymbool"], c: 0, e: "Een oppervlakte = vlaksymbool." },
  { q: "Achter een naam in het register vind je …", a: ["de pagina en het kaartvak", "de hoofdstad en het aantal inwoners", "de schaal en de legende", "de breedtegraad"], c: 0, e: "Register: naam → pagina + kaartvak." },
  { q: "Kaartvak C4 betekent …", a: ["kolom C en rij 4", "pagina C, lijn 4", "4 km ten oosten van C", "het 4de land op pagina C"], c: 0, e: "Letter + cijfer langs de rand van de kaart." },
  { q: "In de atlas zoek je een plaatsnaam alfabetisch op in …", a: ["het register", "de inhoudstafel", "de legende", "de kaartwijzer"], c: 0, e: "Het register is een alfabetische lijst met plaatsnamen." },
  { q: "Schaal 1 : 50 000. 1 cm op de kaart is in het echt …", a: ["500 m", "50 m", "5 km", "50 km"], c: 0, e: "50 000 cm = 500 m." },
  { q: "Schaal 1 : 100 000. 4 cm op de kaart is in het echt …", a: ["4 km", "40 km", "400 m", "40 m"], c: 0, e: "1 cm = 100 000 cm = 1 km, dus 4 cm = 4 km." },
  { q: "Welke kaart heeft de GROOTSTE schaal?", a: ["1 : 10 000", "1 : 100 000", "1 : 1 000 000", "1 : 50 000 000"], c: 0, e: "Kleinste getal achter de 1 : = grootste schaal = meeste detail." },
  { q: "Een kaart op grote schaal toont …", a: ["een klein gebied met veel detail", "een groot gebied met weinig detail", "de hele wereld", "alleen hoogtelijnen"], c: 0, e: "Grote schaal = veel detail." },
  { q: "Wat is het voordeel van een lijnschaal?", a: ["Ze blijft juist als je de kaart vergroot of verkleint", "Je hoeft geen meetlat te gebruiken", "Ze toont de hoogte", "Ze toont het noorden"], c: 0, e: "De lijnschaal groeit en krimpt mee met de kaart." },
];

/* ---------- Sorteerspel ---------- */
GEO.sorteer = {
  symbolen: {
    label: "Punt-, lijn- of vlaksymbool?",
    manden: [{ id: "p", naam: "Puntsymbool", emoji: "📍" }, { id: "l", naam: "Lijnsymbool", emoji: "〰️" }, { id: "v", naam: "Vlaksymbool", emoji: "🟩" }],
    items: [["kerk", "p"], ["station", "p"], ["kasteel", "p"], ["vuurtoren", "p"], ["windmolen", "p"], ["hoofdstad op een wereldkaart", "p"],
      ["rivier", "l"], ["autosnelweg", "l"], ["spoorweg", "l"], ["landsgrens", "l"], ["kanaal", "l"], ["hoogtelijn", "l"],
      ["bos", "v"], ["meer", "v"], ["bebouwing", "v"], ["akker", "v"], ["weiland", "v"], ["zee", "v"]],
    uitleg: { p: "Eén plaats.", l: "Iets langs en smal.", v: "Een oppervlakte." }
  },
  natmens: {
    label: "Natuurlijk of menselijk?",
    manden: [{ id: "n", naam: "Natuurlijk", emoji: "🌳" }, { id: "m", naam: "Menselijk", emoji: "🏘️" }],
    items: [["heuvel", "n"], ["rivier", "n"], ["zandbodem", "n"], ["loofbos", "n"], ["meer", "n"], ["duinen", "n"], ["berg", "n"],
      ["autosnelweg", "m"], ["maïsveld", "m"], ["fabriek", "m"], ["kerk", "m"], ["spoorlijn", "m"], ["kanaal", "m"], ["weide met koeien", "m"], ["haven", "m"]],
    uitleg: { n: "Niet door de mens gemaakt.", m: "Door de mens gemaakt of aangelegd." }
  },
  lagen: {
    label: "Fysische laag of landgebruik?",
    manden: [{ id: "f", naam: "Fysische laag", emoji: "⛰️" }, { id: "s", naam: "Landgebruik door de mens", emoji: "🏗️" }],
    items: [["reliëf", "f"], ["vegetatie", "f"], ["bodem", "f"], ["ondergrond", "f"], ["heuvels", "f"], ["loofbos", "f"], ["zandgrond", "f"], ["leisteen in de diepte", "f"],
      ["bebouwing", "s"], ["infrastructuur", "s"], ["landbouw", "s"], ["industrie", "s"], ["autosnelweg", "s"], ["appartementen", "s"], ["maïsakker", "s"], ["fabriek", "s"]],
    uitleg: { f: "Reliëf, vegetatie, bodem, ondergrond.", s: "Bebouwing, infrastructuur, landbouw, industrie." }
  },
  natcult: {
    label: "Natuur- of cultuurlandschap?",
    manden: [{ id: "n", naam: "Natuurlandschap", emoji: "🌋" }, { id: "c", naam: "Cultuurlandschap", emoji: "🏘️" }],
    items: [["tropisch regenwoud", "n"], ["Antarctica", "n"], ["ongerepte berggletsjer", "n"], ["woestijn zonder wegen", "n"], ["Siberische toendra", "n"],
      ["akkers in de Polders", "c"], ["stadscentrum van Gent", "c"], ["haven van Antwerpen", "c"], ["aangeplant dennenbos", "c"], ["stadspark", "c"], ["dorp tussen weiden", "c"]],
    uitleg: { n: "Geen menselijke ingrepen.", c: "Door de mens veranderd of ingericht." }
  },
  relaties: {
    label: "Verticale of horizontale relatie?",
    manden: [{ id: "v", naam: "Verticaal ↕", emoji: "🍰" }, { id: "h", naam: "Horizontaal ↔", emoji: "🚆" }],
    items: [
      ["Vruchtbare bodem → akkerbouw", "v"], ["Steile helling → bos", "v"], ["Natte kleibodem → weiden", "v"], ["Zandige bodem → naaldbos", "v"], ["Vlak reliëf → veel wegen", "v"],
      ["Pendelaars reizen naar de stad", "h"], ["Melk van de boerderij naar de fabriek", "h"], ["Toeristen trekken naar de kust", "h"], ["Containers van de haven naar Duitsland", "h"], ["Leerlingen fietsen naar school in het dorp", "h"]
    ],
    uitleg: { v: "Op dezelfde plaats, tussen lagen.", h: "Tussen verschillende plaatsen." }
  },
  soorten: {
    label: "Welk soort landschap?",
    manden: [{ id: "na", naam: "Natuur", emoji: "🌋" }, { id: "la", naam: "Landelijk", emoji: "🚜" }, { id: "st", naam: "Stedelijk", emoji: "🏙️" }, { id: "in", naam: "Industrieel", emoji: "🏭" },
      { id: "ha", naam: "Haven", emoji: "⚓" }, { id: "ve", naam: "Verkeer", emoji: "🛣️" }, { id: "to", naam: "Toeristisch", emoji: "🏖️" }],
    items: [
      ["tropisch regenwoud", "na"], ["Antarctica", "na"], ["ongerepte berggletsjer", "na"],
      ["akkers en weiden in de Polders", "la"], ["boerderij tussen velden", "la"], ["klein dorp met kerk tussen akkers", "la"],
      ["winkelstraat met appartementen", "st"], ["stadscentrum met ziekenhuis en scholen", "st"], ["drukke stad met tram en metro", "st"],
      ["fabrieken met schoorstenen", "in"], ["industriezone langs een kanaal", "in"], ["staalbedrijf met hoogovens", "in"],
      ["containerkranen aan de kade", "ha"], ["dokken met zeeschepen", "ha"], ["sluizen en ligplaatsen voor schepen", "ha"],
      ["groot knooppunt van snelwegen", "ve"], ["luchthaven met startbanen", "ve"], ["rangeerstation met veel sporen", "ve"],
      ["dijk met hotels aan de kust", "to"], ["pretpark met achtbanen", "to"], ["skipistes met skiliften", "to"], ["camping aan een meer", "to"]
    ],
    uitleg: { na: "Geen menselijke ingrepen.", la: "Landbouw en natuur overheersen.", st: "Dichte bebouwing en diensten.", in: "Fabrieken en bedrijven.", ha: "Dokken, kranen en schepen.", ve: "Wegen, sporen, luchthavens.", to: "Vakantie en vrije tijd." }
  },

  ligging: {
    label: "Sterrenkundig of relatief?",
    manden: [{ id: "s", naam: "Sterrenkundig", emoji: "🌐" }, { id: "r", naam: "Relatief", emoji: "📍" }],
    items: [
      ["50°51' NB, 4°21' OL", "s"], ["51° NB, 3° OL", "s"], ["0°, 78° WL", "s"], ["34° ZB, 151° OL", "s"], ["40° NB, 74° WL", "s"],
      ["ligt centraal in België", "r"], ["ligt aan de Noordzee", "r"], ["ligt 50 km ten noorden van Brussel", "r"], ["ligt aan de Maas", "r"], ["ligt in het zuiden van Europa", "r"]
    ],
    uitleg: { s: "Met coördinaten op het wereldgradennet.", r: "Ten opzichte van andere referentiepunten." }
  }
};

/* ---------- Wereldgradennet: steden ---------- */
/* ---------- Atlasoefening: plaatsen zoeken (zelfcontrole) ----------
   land = juiste land; ook = andere schrijfwijzen die we goedkeuren */
GEO.plaatsen = [
  { naam: "Brugge", land: "België", deel: "België" }, { naam: "Luik", land: "België", deel: "België" }, { naam: "Hasselt", land: "België", deel: "België" },
  { naam: "Aarlen", land: "België", deel: "België" }, { naam: "Oostende", land: "België", deel: "België" }, { naam: "Mechelen", land: "België", deel: "België" },
  { naam: "Lissabon", land: "Portugal", deel: "Europa" }, { naam: "Wenen", land: "Oostenrijk", deel: "Europa" }, { naam: "Praag", land: "Tsjechië", ook: ["Tsjechische Republiek", "Czechia"], deel: "Europa" },
  { naam: "Kopenhagen", land: "Denemarken", deel: "Europa" }, { naam: "Barcelona", land: "Spanje", deel: "Europa" }, { naam: "München", land: "Duitsland", deel: "Europa" },
  { naam: "Napels", land: "Italië", deel: "Europa" }, { naam: "Rotterdam", land: "Nederland", deel: "Europa" }, { naam: "Lyon", land: "Frankrijk", deel: "Europa" },
  { naam: "Krakau", land: "Polen", deel: "Europa" }, { naam: "Marrakech", land: "Marokko", deel: "Afrika" }, { naam: "Kaapstad", land: "Zuid-Afrika", deel: "Afrika" },
  { naam: "Toronto", land: "Canada", deel: "Noord-Amerika" }, { naam: "Rio de Janeiro", land: "Brazilië", deel: "Zuid-Amerika" }, { naam: "Sydney", land: "Australië", deel: "Oceanië" },
  { naam: "Mumbai", land: "India", deel: "Azië" }, { naam: "Shanghai", land: "China", deel: "Azië" }, { naam: "Mexico-Stad", land: "Mexico", deel: "Noord-Amerika" }
];

/* ---------- Oefeneiland: fictieve atlaskaart om kaartvakken te oefenen ---------- */
GEO.eiland = [
  { naam: "Bergdorp", vak: "B1", x: 160, y: 70 }, { naam: "Rotsstad", vak: "C2", x: 250, y: 150 }, { naam: "Vissersdorp", vak: "A3", x: 70, y: 240 },
  { naam: "Weidegem", vak: "D2", x: 350, y: 120 }, { naam: "Zandhaven", vak: "E4", x: 460, y: 330 }, { naam: "Bosrode", vak: "C3", x: 270, y: 260 },
  { naam: "Kaapdorp", vak: "F2", x: 540, y: 170 }, { naam: "Molenstad", vak: "D4", x: 360, y: 350 }, { naam: "Meerkerke", vak: "B3", x: 150, y: 280 }
];

GEO.steden = [
  { naam: "Brussel", lat: 51, lon: 4 }, { naam: "New York", lat: 41, lon: -74 }, { naam: "Rio de Janeiro", lat: -23, lon: -43 },
  { naam: "Sydney", lat: -34, lon: 151 }, { naam: "Kaapstad", lat: -34, lon: 18 }, { naam: "Tokio", lat: 36, lon: 140 },
  { naam: "Nairobi", lat: -1, lon: 37 }, { naam: "Lima", lat: -12, lon: -77 }, { naam: "Moskou", lat: 56, lon: 38 },
  { naam: "Reykjavik", lat: 64, lon: -22 }, { naam: "Mumbai", lat: 19, lon: 73 }, { naam: "Los Angeles", lat: 34, lon: -118 },
  { naam: "Kaïro", lat: 30, lon: 31 }, { naam: "Buenos Aires", lat: -35, lon: -58 }, { naam: "Singapore", lat: 1, lon: 104 },
  { naam: "Oslo", lat: 60, lon: 11 }, { naam: "Madrid", lat: 40, lon: -4 }, { naam: "Mexico-Stad", lat: 19, lon: -99 },
  { naam: "Peking", lat: 40, lon: 116 }, { naam: "Kinshasa", lat: -4, lon: 15 }, { naam: "Jakarta", lat: -6, lon: 107 },
  { naam: "Perth", lat: -32, lon: 116 }, { naam: "Anchorage", lat: 61, lon: -150 }, { naam: "Lagos", lat: 6, lon: 3 },
  { naam: "Santiago", lat: -33, lon: -71 }, { naam: "Wellington", lat: -41, lon: 175 }, { naam: "Bangkok", lat: 14, lon: 100 },
  { naam: "Dakar", lat: 15, lon: -17 }, { naam: "Rome", lat: 42, lon: 12 }, { naam: "Ushuaia", lat: -55, lon: -68 },
  { naam: "Moermansk", lat: 69, lon: 33 }
];

/* ---------- Stappenplan: 7 stappen + volledige onderzoeken (zin per stap) ---------- */
GEO.stappen = [
  { naam: "Verschijnsel waarnemen", uitleg: "Je merkt iets op." },
  { naam: "Onderzoeksvraag opstellen", uitleg: "Je stelt er een vraag over." },
  { naam: "Hypothese formuleren", uitleg: "Je bedenkt een voorlopig antwoord." },
  { naam: "Informatie verzamelen", uitleg: "Je zoekt bronnen." },
  { naam: "Informatie verwerken", uitleg: "Je ordent: tabel, grafiek, kaart." },
  { naam: "Besluit trekken", uitleg: "Je beantwoordt de vraag." },
  { naam: "Hypothese controleren", uitleg: "Klopte je vermoeden?" }
];
GEO.onderzoeken = [
  { titel: "🌊 Overstromingen langs de Dender", zinnen: [
    "Op het nieuws zie je dat de Dender in Geraardsbergen buiten haar oevers is getreden.",
    "Waarom overstroomt de Dender zo vaak?",
    "Ik denk dat de Dender overstroomt omdat het veel geregend heeft.",
    "Je zoekt een reliëfkaart, neerslagcijfers van het KMI en krantenartikels over vroegere overstromingen.",
    "Je zet de neerslag in een grafiek en kleurt op de kaart de laaggelegen gebieden langs de rivier in.",
    "De Dender overstroomt vaak na veel regen, omdat het water uit een groot gebied naar een smalle, laaggelegen vallei stroomt.",
    "Mijn vermoeden was maar gedeeltelijk juist: niet alleen de regen, maar ook het lage reliëf speelt mee." ] },
  { titel: "🚢 De haven van Antwerpen", zinnen: [
    "Tijdens een uitstap zie je in Antwerpen enorme containerschepen en kranen.",
    "Waarom ligt er een grote haven in Antwerpen?",
    "Ik vermoed dat Antwerpen een haven heeft omdat het aan de Schelde ligt, niet ver van de zee.",
    "Je bekijkt een atlaskaart en een luchtfoto van de haven en zoekt cijfers over het aantal schepen.",
    "Je duidt op een kaart de Schelde, de dokken en de wegen en spoorlijnen naar het binnenland aan.",
    "Antwerpen heeft een grote haven omdat het via de Schelde met de zee verbonden is, op vlak land ligt en goede verbindingen met het binnenland heeft.",
    "Mijn hypothese klopte: de ligging aan de Schelde is belangrijk. Maar ook de verbindingen met het binnenland bleken belangrijk." ] },
  { titel: "🚗 File aan de schoolpoort", zinnen: [
    "Elke ochtend zie je een lange rij auto’s voor de schoolpoort.",
    "Waarom staat er elke ochtend file aan onze school?",
    "Ik denk dat er file staat omdat veel ouders hun kinderen met de auto brengen.",
    "Je telt een week lang ’s ochtends de auto’s, fietsers en bussen en je doet een enquête bij de leerlingen.",
    "Je zet je tellingen in een tabel en maakt er een staafdiagram van.",
    "Er staat file omdat 6 op de 10 leerlingen met de auto komen en bijna alle auto’s tussen 8.15 en 8.30 uur aankomen.",
    "Mijn hypothese was juist: de meeste leerlingen worden met de auto gebracht." ] },
  { titel: "🏜️ Droge zomers", zinnen: [
    "Je merkt dat het gras in het park in de zomer helemaal bruin ziet en de beek bijna droog staat.",
    "Waarom staat de beek in onze gemeente in de zomer bijna droog?",
    "Ik vermoed dat de beek droog staat omdat het in de zomer weinig regent.",
    "Je zoekt neerslag- en temperatuurcijfers op en bekijkt een kaart met de verharde oppervlakken in je gemeente.",
    "Je maakt een klimatogram en vergelijkt de kaart van vroeger met die van nu: er kwamen veel wegen en gebouwen bij.",
    "De beek staat droog door weinig regen en hoge temperaturen, maar ook omdat regenwater op verharde grond snel wegloopt en niet in de bodem zakt.",
    "Mijn hypothese was niet helemaal juist: ik was de verharde grond vergeten." ] }
];

/* ---------- Oriënteren: "X ligt ten ___ van Y" ----------
   Belgische steden: richting wordt berekend uit de coördinaten (alleen duidelijke gevallen).
   Europese landen: vaste lijst; ok = goedgekeurde antwoorden (windrichtingen). */
GEO.belgie = [
  { naam: "Brussel", lat: 50.85, lon: 4.35 }, { naam: "Antwerpen", lat: 51.22, lon: 4.40 }, { naam: "Gent", lat: 51.05, lon: 3.72 },
  { naam: "Brugge", lat: 51.21, lon: 3.22 }, { naam: "Oostende", lat: 51.23, lon: 2.92 }, { naam: "Leuven", lat: 50.88, lon: 4.70 },
  { naam: "Mechelen", lat: 51.03, lon: 4.48 }, { naam: "Hasselt", lat: 50.93, lon: 5.34 }, { naam: "Luik", lat: 50.63, lon: 5.57 },
  { naam: "Namen", lat: 50.47, lon: 4.87 }, { naam: "Charleroi", lat: 50.41, lon: 4.44 }, { naam: "Bergen", lat: 50.45, lon: 3.95 },
  { naam: "Aarlen", lat: 49.68, lon: 5.82 }, { naam: "Kortrijk", lat: 50.83, lon: 3.26 }, { naam: "Genk", lat: 50.97, lon: 5.50 },
  { naam: "Turnhout", lat: 51.32, lon: 4.94 }, { naam: "Bastenaken", lat: 50.00, lon: 5.72 }, { naam: "Doornik", lat: 50.61, lon: 3.39 },
  { naam: "Ieper", lat: 50.85, lon: 2.89 }
];
GEO.landen = {
  "Zweden": [62, 15], "Noorwegen": [61, 9], "Spanje": [40, -4], "Frankrijk": [46.5, 2.5], "Portugal": [39.5, -8], "Italië": [42.8, 12.5],
  "Zwitserland": [46.8, 8.2], "Duitsland": [51, 10.4], "België": [50.6, 4.6], "Nederland": [52.2, 5.3], "Luxemburg": [49.8, 6.1], "Polen": [52, 19.4],
  "Oostenrijk": [47.6, 14.1], "Denemarken": [56, 9.5], "Finland": [64, 26], "Griekenland": [39, 22], "Bulgarije": [42.7, 25.5], "Ierland": [53.2, -8],
  "Verenigd Koninkrijk": [53, -2], "Tsjechië": [49.8, 15.5], "Hongarije": [47.2, 19.5], "Kroatië": [45.1, 15.2], "Roemenië": [45.9, 25],
  "IJsland": [64.9, -18.6], "Estland": [58.6, 25], "Letland": [56.9, 24.6], "Oekraïne": [49, 31.5], "Slovakije": [48.7, 19.7]
};
GEO.landParen = [
  ["Zweden", "Noorwegen", ["O"]], ["Noorwegen", "Zweden", ["W"]], ["Portugal", "Spanje", ["W"]], ["Italië", "Zwitserland", ["Z"]],
  ["Duitsland", "België", ["O"]], ["Nederland", "België", ["N"]], ["Frankrijk", "België", ["Z", "ZW"]], ["Luxemburg", "België", ["ZO"]],
  ["Polen", "Duitsland", ["O"]], ["Oostenrijk", "Duitsland", ["ZO", "Z"]], ["Denemarken", "Duitsland", ["N"]], ["Finland", "Zweden", ["O"]],
  ["Griekenland", "Bulgarije", ["Z"]], ["Ierland", "Verenigd Koninkrijk", ["W"]], ["Verenigd Koninkrijk", "Frankrijk", ["N", "NW"]],
  ["Tsjechië", "Duitsland", ["O", "ZO"]], ["Hongarije", "Oostenrijk", ["O"]], ["Kroatië", "Hongarije", ["Z", "ZW"]], ["Roemenië", "Hongarije", ["O"]],
  ["IJsland", "Noorwegen", ["W"]], ["Estland", "Letland", ["N"]], ["Oekraïne", "Polen", ["O"]], ["Slovakije", "Polen", ["Z"]],
  ["Spanje", "Frankrijk", ["ZW", "Z"]], ["België", "Nederland", ["Z"]], ["Zwitserland", "Duitsland", ["Z"]], ["Bulgarije", "Roemenië", ["Z"]]
];

/* ---------- Welk hulpmiddel? (k = papieren kaart, r = routeplanner, g = gps) ---------- */
GEO.hulp = [
  { s: "Vandaag vertrek je met de auto op reis naar Barcelona.", a: "g", w: "Onderweg in de auto wijst de gps je live de weg en zegt hij wanneer je moet afslaan." },
  { s: "In Barcelona ga je te voet op zoek naar de grote markt.", a: "k", w: "Met een stadsplan zie je in één oogopslag waar de markt ligt en welke straten erheen gaan." },
  { s: "Thuis wil je vooraf weten hoeveel kilometer het is naar Barcelona en hoe lang de rit duurt.", a: "r", w: "Vooraf plannen met afstand en reistijd: dat doe je met een routeplanner." },
  { s: "Je maakt een bergwandeling in de Alpen, waar je gsm geen bereik heeft.", a: "k", w: "Een wandelkaart op papier werkt zonder netwerk en zonder batterij." },
  { s: "Je mama wil zondag een fietstocht van 30 km uitstippelen langs de kanalen.", a: "r", w: "Een route uitstippelen voor je vertrekt = routeplanner." },
  { s: "Je rijdt met de auto naar een adres in een stad waar je nog nooit geweest bent.", a: "g", w: "Tijdens het rijden kun je geen kaart lezen. De gps toont live waar je bent en waar je heen moet." },
  { s: "Op schoolreis naar Brugge wil de leerkracht dat iedereen ziet waar de belangrijkste gebouwen liggen.", a: "k", w: "Een stadsplan geeft het overzicht van de hele binnenstad, en iedereen kan het tegelijk bekijken." },
  { s: "Je ouders twijfelen of ze via Parijs of via Luxemburg naar Zuid-Frankrijk rijden. Welke route is korter?", a: "r", w: "Routes vergelijken voor je vertrekt doe je met een routeplanner." },
  { s: "De batterij van je gsm is plat en je bent op zoek naar het station in Gent.", a: "k", w: "Zonder batterij werken gps en routeplanner niet. Een stadsplan op papier wel." },
  { s: "Je fietst door een onbekende stad en wilt dat een stem zegt wanneer je links moet.", a: "g", w: "Live aanwijzingen onderweg met je positie = gps." },
  { s: "Je doet een oriënteringsloop in het bos met een kompas.", a: "k", w: "Bij een oriënteringsloop gebruik je een kaart samen met een kompas." },
  { s: "Je wilt weten hoe laat je moet vertrekken om om 9 uur aan de luchthaven te zijn.", a: "r", w: "De routeplanner berekent vooraf de reistijd, dus je weet wanneer je moet vertrekken." },
  { s: "Je bent met de auto onderweg naar zee en er komt plots een file. Je zoekt een andere weg.", a: "g", w: "De gps kent je positie en kan onderweg meteen een nieuwe route berekenen." },
  { s: "Je bereidt een spreekbeurt voor en wilt in de klas tonen hoe de Maas door België stroomt.", a: "k", w: "Voor het overzicht van een groot gebied gebruik je een (atlas)kaart." },
  { s: "Je plant thuis een treinreis naar Amsterdam en wilt de overstappen weten.", a: "r", w: "Vooraf je reis en overstappen plannen = routeplanner." },
  { s: "Je bent aan het mountainbiken en wilt op elk moment zien waar je precies bent op de route.", a: "g", w: "De gps toont via satellieten op elk moment je positie." }
];

/* ---------- De wereld in delen (x = (lengte + 180) × 2, y = (84 − breedte) × 2) ---------- */
GEO.wereldDelen = {
  cont: [["ea", "Eurazië", 90, 52], ["af", "Afrika", 20, 5], ["am", "Amerika", -100, 42], ["au", "Australië", 134, -25], ["an", "Antarctica", 20, -76]],
  wd: [["eu", "Europa", 18, 52], ["az", "Azië", 95, 48], ["af", "Afrika", 20, 5], ["na", "Noord-Amerika", -100, 45], ["za", "Zuid-Amerika", -60, -12], ["oc", "Oceanië", 140, -25], ["an", "Antarctica", 20, -76]],
  oce: [["st", "Stille Oceaan", -140, 5], ["at", "Atlantische Oceaan", -38, 22], ["in", "Indische Oceaan", 78, -25], ["ij", "Noordelijke IJszee", 10, 76], ["zo", "Zuidelijke Oceaan", -120, -66]]
};
/* ---------- België in delen ---------- */
GEO.provincies = [
  { k: "wvl", n: "West-Vlaanderen", hst: "Brugge", g: "vl", lbl: [2.95, 51.0] },
  { k: "ovl", n: "Oost-Vlaanderen", hst: "Gent", g: "vl", lbl: [3.85, 50.97] },
  { k: "ant", n: "Antwerpen", hst: "Antwerpen", g: "vl", lbl: [4.75, 51.25] },
  { k: "lim", n: "Limburg", hst: "Hasselt", g: "vl", lbl: [5.45, 51.05] },
  { k: "vbr", n: "Vlaams-Brabant", hst: "Leuven", g: "vl", lbl: [4.85, 50.95] },
  { k: "wbr", n: "Waals-Brabant", hst: "Waver", g: "wa", lbl: [4.6, 50.63] },
  { k: "hen", n: "Henegouwen", hst: "Bergen", g: "wa", lbl: [3.85, 50.33] },
  { k: "nam", n: "Namen", hst: "Namen", g: "wa", lbl: [4.85, 50.2] },
  { k: "lui", n: "Luik", hst: "Luik", g: "wa", lbl: [5.85, 50.42] },
  { k: "lux", n: "Luxemburg", hst: "Aarlen", g: "wa", lbl: [5.45, 49.95] }
];
GEO.gewesten = [["vl", "Vlaams Gewest", 4.0, 51.15], ["wa", "Waals Gewest", 4.9, 50.3], ["br", "Brussels Hoofdstedelijk Gewest", 4.37, 50.82]];
GEO.rivieren = [["schelde", "Schelde", "stroomt via Gent en Antwerpen naar de Noordzee", 4.2, 51.2], ["leie", "Leie", "mondt in Gent uit in de Schelde", 3.2, 50.88], ["maas", "Maas", "stroomt via Namen en Luik naar Nederland", 5.62, 50.85], ["samber", "Samber", "mondt in Namen uit in de Maas", 4.3, 50.38]];
