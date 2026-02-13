/**
 * Foodpairing database: vegetarische gerechten en visgerechten bij speciaal bier.
 * GEEN VLEES - alleen vegetarisch en vis/zeevruchten.
 */
const PAIRINGS = [
    // ===== TRIPEL PAIRINGS =====
    {
        bierId: "westmalle-tripel",
        gerecht: "Gegrilde zeebaars met citroensaus",
        categorie: "vis",
        beschrijving: "De droge, fruitige tripel snijdt prachtig door de rijke citroensaus en laat de delicate smaak van de zeebaars stralen.",
        ingredienten: ["zeebaars", "citroen", "boter", "kappertjes", "peterselie"],
        bereidingstip: "Gril de zeebaars op de huid voor een krokant vel. Maak een snelle saus van bruine boter, citroensap en kappertjes."
    },
    {
        bierId: "westmalle-tripel",
        gerecht: "Risotto met truffel en parmezaan",
        categorie: "vegetarisch",
        beschrijving: "De complexe, kruidige tripel complementeert de aardse truffel en de umami van de parmezaan.",
        ingredienten: ["arborio rijst", "truffelolie", "parmezaan", "sjalot", "witte wijn", "groentebouillon"],
        bereidingstip: "Roer de risotto geduldig en voeg de truffelolie pas op het allerlaatst toe voor maximaal aroma."
    },
    // ===== QUADRUPEL PAIRINGS =====
    {
        bierId: "chimay-blauw",
        gerecht: "Gebakken camembert met walnoten en honing",
        categorie: "vegetarisch",
        beschrijving: "De rijke karameltonen van de Chimay Blauw harmoniëren perfect met de romige kaas en zoete honing.",
        ingredienten: ["camembert", "walnoten", "honing", "tijm", "brood"],
        bereidingstip: "Bak de camembert in de oven tot hij zacht is van binnen maar nog zijn vorm houdt. Serveer met warm brood."
    },
    {
        bierId: "chimay-blauw",
        gerecht: "Gerookte zalm met rode biet en mierikswortel",
        categorie: "vis",
        beschrijving: "De zoete, donkere fruittonen van het bier balanceren mooi met de rokerigheid van de zalm en de aardse biet.",
        ingredienten: ["gerookte zalm", "rode biet", "mierikswortel", "creme fraiche", "dille"],
        bereidingstip: "Kook de rode biet gaar en snijd in plakjes. Leg de zalm erop en werk af met een klodder mierikswortel-crème."
    },
    {
        bierId: "rochefort-10",
        gerecht: "Chocolade fondant met zeezout",
        categorie: "vegetarisch",
        beschrijving: "Een hemelse combinatie: de chocolade- en koffienoten in het bier versmelten met de warme chocolade fondant.",
        ingredienten: ["pure chocolade 70%", "boter", "eieren", "suiker", "bloem", "zeezout"],
        bereidingstip: "De fondant moet van binnen nog vloeibaar zijn. Serveer direct uit de oven met een snufje zeezout."
    },
    {
        bierId: "rochefort-10",
        gerecht: "Gegrilde kreeft met kruidenboter",
        categorie: "vis",
        beschrijving: "De krachtige, complexe Rochefort 10 kan de intense smaak van kreeft aan en tilt het geheel naar een hoger niveau.",
        ingredienten: ["kreeft", "kruidenboter", "knoflook", "peterselie", "citroen"],
        bereidingstip: "Halveer de kreeft en gril met de kruidenboter tot het vlees net gaar is. Overgaren is de vijand."
    },
    // ===== BELGIAN STRONG ALE PAIRINGS =====
    {
        bierId: "duvel",
        gerecht: "Mosselen in witte wijn",
        categorie: "vis",
        beschrijving: "Een Belgische klassieker! De frisse, droge Duvel is de perfecte partner voor zilte mosselen in een aromatische witte-wijnsaus.",
        ingredienten: ["mosselen", "witte wijn", "sjalot", "knoflook", "peterselie", "selderij"],
        bereidingstip: "Stoom de mosselen open in de hete bouillon en serveer meteen. Dode mosselen (die niet opengaan) wegooien."
    },
    {
        bierId: "duvel",
        gerecht: "Asperges met een gepoacheerd ei en hollandaisesaus",
        categorie: "vegetarisch",
        beschrijving: "De bitterheid van de Duvel snijdt door de rijke hollandaise, terwijl de fruitigheid de asperges laat schitteren.",
        ingredienten: ["witte asperges", "eieren", "boter", "citroensap", "witte peper"],
        bereidingstip: "Kook de asperges al dente. Maak de hollandaise au bain-marie voor een gladde, romige saus."
    },
    {
        bierId: "la-chouffe",
        gerecht: "Pad Thai met garnalen",
        categorie: "vis",
        beschrijving: "De kruidige, fruitige La Chouffe past verrassend goed bij de zoet-zure-pittige smaken van Pad Thai.",
        ingredienten: ["rijstnoedels", "garnalen", "tamarindepasta", "vissaus", "pinda's", "limoen", "taugé"],
        bereidingstip: "Bak de garnalen apart en voeg ze pas op het laatst toe. De noedels moeten soepel zijn, niet papperig."
    },
    {
        bierId: "la-chouffe",
        gerecht: "Geitenkaas salade met walnoten en honing",
        categorie: "vegetarisch",
        beschrijving: "De bloemige en kruidige tonen van La Chouffe versterken de zoute geitenkaas en de zoete honing.",
        ingredienten: ["geitenkaas", "gemengde sla", "walnoten", "honing", "balsamico", "olijfolie"],
        bereidingstip: "Gratineer de geitenkaas kort onder de grill en leg op de salade. Besprenkel met honing-balsamicodressing."
    },
    // ===== BELGIAN PALE ALE =====
    {
        bierId: "orval",
        gerecht: "Bouillabaisse",
        categorie: "vis",
        beschrijving: "De aardse, droge karakters van Orval complementeren de saffraan en de verscheidenheid aan zeevruchten in deze Provençaalse klassieker.",
        ingredienten: ["diverse vis", "garnalen", "mosselen", "saffraan", "tomaat", "venkel", "knoflook"],
        bereidingstip: "Laat de bouillon lang trekken met de viskoppen voor een diepe smaak. Voeg de vis op het laatste moment toe."
    },
    {
        bierId: "orval",
        gerecht: "Gevulde portobello met spinazie en feta",
        categorie: "vegetarisch",
        beschrijving: "De bittere, aardse Orval past uitstekend bij de umami van de portobello en de zilte feta.",
        ingredienten: ["portobello", "spinazie", "feta", "knoflook", "pijnboompitten", "olijfolie"],
        bereidingstip: "Bak de portobello's eerst even aan, vul ze dan en gratineer in de oven tot de feta licht bruin kleurt."
    },
    // ===== DUBBEL PAIRINGS =====
    {
        bierId: "westmalle-dubbel",
        gerecht: "Risotto met paddenstoelen",
        categorie: "vegetarisch",
        beschrijving: "De karamelmout en donkere fruittonen van de dubbel harmoniëren met de aardse, umami-rijke paddenstoelen.",
        ingredienten: ["arborio rijst", "gemengde paddenstoelen", "sjalot", "parmezaan", "tijm", "groentebouillon"],
        bereidingstip: "Gebruik een mix van eekhoorntjesbrood, shiitake en oesterzwam voor de meeste smaak."
    },
    {
        bierId: "westmalle-dubbel",
        gerecht: "Tonijn tataki met sesamkorst",
        categorie: "vis",
        beschrijving: "De moutige zoetheid van de dubbel balanceert de umami van de tonijn en het nootachtige van de sesam.",
        ingredienten: ["verse tonijn", "sesamzaad", "sojasaus", "gember", "wasabi", "lente-ui"],
        bereidingstip: "Schroei de tonijn slechts kort aan zodat het binnenin nog rauw is. Snijd in dunne plakjes."
    },
    // ===== WITBIER PAIRINGS =====
    {
        bierId: "hoegaarden-wit",
        gerecht: "Ceviche van zeebaars",
        categorie: "vis",
        beschrijving: "Het frisse, citrusachtige witbier is een droomcombinatie met de zurige limoen en de verse vis in de ceviche.",
        ingredienten: ["zeebaars", "limoen", "rode ui", "koriander", "chilipeper", "zoete aardappel"],
        bereidingstip: "Laat de vis minimaal 20 minuten marineren in het limoensap. De vis 'gaart' in het zuur."
    },
    {
        bierId: "hoegaarden-wit",
        gerecht: "Caprese salade met buffelmozzarella",
        categorie: "vegetarisch",
        beschrijving: "De lichte, verfrissende tonen van het witbier complementeren de romige mozzarella en zoete tomaat.",
        ingredienten: ["buffelmozzarella", "tomaat", "basilicum", "olijfolie", "zeezout", "peper"],
        bereidingstip: "Gebruik de beste tomaten die je kunt vinden - op kamertemperatuur. De kwaliteit van de ingrediënten maakt dit gerecht."
    },
    {
        bierId: "celis-white",
        gerecht: "Tempura van groenten",
        categorie: "vegetarisch",
        beschrijving: "Het knapperige, lichte beslag en de frisse groenten vragen om een even fris en licht biertje.",
        ingredienten: ["courgette", "paprika", "aubergine", "bloem", "ijskoud water", "sojasaus"],
        bereidingstip: "Het geheim is ijskoud beslag en heet frituurvet. Niet te lang kloppen - klontjes in het beslag zijn prima."
    },
    {
        bierId: "celis-white",
        gerecht: "Gebakken kabeljauw met citroen en dille",
        categorie: "vis",
        beschrijving: "De zachte tarwesmaak en citrusnoten van het witbier zijn de ideale begeleiding voor mild gebakken vis.",
        ingredienten: ["kabeljauw", "citroen", "dille", "boter", "aardappelpuree"],
        bereidingstip: "Bak de kabeljauw op lage temperatuur in boter voor een zijdezacht resultaat."
    },
    // ===== IPA PAIRINGS =====
    {
        bierId: "brewdog-punk-ipa",
        gerecht: "Pittige garnalen in knoflookolie",
        categorie: "vis",
        beschrijving: "De intense hopbitterheid en citrusnoten van de IPA staan hun mannetje naast de pittige garnalen.",
        ingredienten: ["grote garnalen", "knoflook", "chilipeper", "olijfolie", "peterselie", "brood"],
        bereidingstip: "Gebruik royaal knoflook en een goede scheut chilipeper. Serveer met krokant brood om de olie op te deppen."
    },
    {
        bierId: "brewdog-punk-ipa",
        gerecht: "Bloemkool 'wings' met buffalosaus",
        categorie: "vegetarisch",
        beschrijving: "De klassieker: IPA bij 'buffalo wings' - maar dan vegetarisch! De hopbitterheid temt de hitte van de saus.",
        ingredienten: ["bloemkool", "bloem", "cayennepeper", "hete saus", "boter", "bleekselderij", "blauwe kaas dressing"],
        bereidingstip: "Bak de bloemkoolroosjes krokant in de oven, meng dan met de buffalosaus. Serveer met bleekselderij en blue cheese dip."
    },
    {
        bierId: "lagunitas-ipa",
        gerecht: "Fish & chips met erwten-muntpuree",
        categorie: "vis",
        beschrijving: "Een Britse klassieker met een twist. De hoppige IPA doorsnijdt het krokante beslag en de vette friet.",
        ingredienten: ["kabeljauwfilet", "bierbeslag", "friet", "doperwten", "munt", "moutazijn"],
        bereidingstip: "Gebruik het bier in het beslag voor extra smaak. Dubbel frituren voor de knapperigste friet."
    },
    {
        bierId: "lagunitas-ipa",
        gerecht: "Halloumi burger met avocado en sriracha mayo",
        categorie: "vegetarisch",
        beschrijving: "De stevige, zilte halloumi met de romige avocado en pittige mayo zijn gemaakt voor een goede IPA.",
        ingredienten: ["halloumi", "avocado", "sriracha", "mayonaise", "sla", "tomaat", "brioche bol"],
        bereidingstip: "Gril de halloumi tot er mooie grillstrepen op zitten. Meng sriracha door de mayo naar eigen smaak."
    },
    {
        bierId: "jopen-mooie-nel",
        gerecht: "Gado gado",
        categorie: "vegetarisch",
        beschrijving: "De tropisch-fruitige hop in Mooie Nel sluit verrassend goed aan bij de pindasaus en de verse groenten.",
        ingredienten: ["sperziebonen", "taugé", "tempeh", "ei", "pindasaus", "ketjap", "sambal"],
        bereidingstip: "Maak de pindasaus zelf met pindakaas, ketjap, sambal en een beetje water. Veel lekkerder dan uit een pakje."
    },
    {
        bierId: "jopen-mooie-nel",
        gerecht: "Gemarineerde tonijnsteak met wasabi",
        categorie: "vis",
        beschrijving: "De bitterheid en tropische fruitigheid van de IPA staan mooi naast de krachtige wasabi en sojamarinade.",
        ingredienten: ["tonijnsteak", "sojasaus", "wasabi", "sesamolie", "gember", "sesamzaad"],
        bereidingstip: "Marineer de tonijn kort (max 30 min) en schroei daarna heel kort aan op hoog vuur."
    },
    // ===== STOUT PAIRINGS =====
    {
        bierId: "guinness-draught",
        gerecht: "Ierse colcannon met zeewier",
        categorie: "vegetarisch",
        beschrijving: "Comfort food op z'n Iers: de romige stout wast de rijke aardappelpuree weg en het zeewier geeft een maritiem accent.",
        ingredienten: ["aardappelen", "boerenkool", "boter", "room", "zeewier", "lente-ui"],
        bereidingstip: "Stamp de aardappelen grof voor textuur. Meng de fijngesneden boerenkool erdoor en werk af met een klont boter."
    },
    {
        bierId: "guinness-draught",
        gerecht: "Oesters naturel",
        categorie: "vis",
        beschrijving: "De klassieker: Guinness en oesters. Het zilte van de oesters en de droge, romige stout zijn oude vrienden.",
        ingredienten: ["oesters", "citroen", "sjalotvinaigrette", "tabasco"],
        bereidingstip: "Serveer de oesters ijskoud op crushed ice. Een scheutje citroen en desgewenst een druppel tabasco."
    },
    {
        bierId: "de-molen-hel-verdoemenis",
        gerecht: "Chocolade truffels met espresso",
        categorie: "vegetarisch",
        beschrijving: "Pure decadentie: de intense chocolade- en koffienoten in het bier versmelten met de truffels tot een overweldigende smaakervaring.",
        ingredienten: ["pure chocolade 70%", "room", "espresso", "cacaopoeder", "boter"],
        bereidingstip: "Maak de ganache een dag van tevoren. Rol de truffels door cacaopoeder vlak voor serveren."
    },
    {
        bierId: "de-molen-hel-verdoemenis",
        gerecht: "Gerookte paling met mierikswortel",
        categorie: "vis",
        beschrijving: "De rokerige, intense smaak van de paling kan tegen de krachtige imperial stout. De mierikswortel geeft frisheid.",
        ingredienten: ["gerookte paling", "mierikswortel", "creme fraiche", "roggebrood", "citroen"],
        bereidingstip: "Serveer de paling op kamertemperatuur op roggebrood met een toef mierikswortelcrème."
    },
    // ===== SAISON PAIRINGS =====
    {
        bierId: "saison-dupont",
        gerecht: "Moules mariniere",
        categorie: "vis",
        beschrijving: "De droge, pepperige saison is geboren om naast een pot dampende mosselen te staan. Puur Belgisch geluk.",
        ingredienten: ["mosselen", "sjalot", "knoflook", "peterselie", "witte wijn", "room"],
        bereidingstip: "Maak de pot gloeiend heet voor je de mosselen erin gooit. Ze moeten snel opengaan in de stoom."
    },
    {
        bierId: "saison-dupont",
        gerecht: "Ratatouille uit de oven",
        categorie: "vegetarisch",
        beschrijving: "De aardse, kruidige saison past als een handschoen bij de Provençaalse groenten en kruiden.",
        ingredienten: ["courgette", "aubergine", "paprika", "tomaat", "knoflook", "tijm", "oregano", "olijfolie"],
        bereidingstip: "Snijd alle groenten in gelijke plakjes en schik ze mooi in een ovenschaal. Lange, lage oventemperatuur voor de beste smaak."
    },
    // ===== BELGIAN DARK STRONG ALE =====
    {
        bierId: "het-anker-gouden-carolus-classic",
        gerecht: "Stoofpotje van linzen en wortelgroenten",
        categorie: "vegetarisch",
        beschrijving: "De rijke, moutige karameltonen van de Gouden Carolus omhelzen de hartige linzenstoofpot.",
        ingredienten: ["groene linzen", "wortel", "selderij", "ui", "tomaat", "laurier", "tijm"],
        bereidingstip: "Laat de linzen langzaam garen tot ze zacht maar niet papperig zijn. Een scheut azijn op het einde doet wonderen."
    },
    {
        bierId: "het-anker-gouden-carolus-classic",
        gerecht: "Gegrilde dorade met venkel en sinaasappel",
        categorie: "vis",
        beschrijving: "De fruitige en kruidige tonen van het bier sluiten prachtig aan bij de anijsachtige venkel en de zoete sinaasappel.",
        ingredienten: ["dorade", "venkel", "sinaasappel", "olijfolie", "zwarte olijven", "tijm"],
        bereidingstip: "Gril de dorade heel en leg op een bedje van geschaafde venkel en sinaasappelpartjes."
    },
    // ===== GEUZE & LAMBIEK =====
    {
        bierId: "3-fonteinen-oude-geuze",
        gerecht: "Tartaar van zalm met avocado en ponzu",
        categorie: "vis",
        beschrijving: "De zurige, complexe geuze doorsnijdt de vette zalm en de romige avocado. De ponzu versterkt de zuurnoten.",
        ingredienten: ["verse zalm", "avocado", "ponzu", "sesamolie", "bieslook", "sesamzaad"],
        bereidingstip: "Snijd de zalm in kleine blokjes (niet te fijn). Meng pas op het laatste moment met de avocado."
    },
    {
        bierId: "3-fonteinen-oude-geuze",
        gerecht: "Verse geitenkaas met bietjes en walnoten",
        categorie: "vegetarisch",
        beschrijving: "De zuurheid van de geuze klieft door de romige geitenkaas, terwijl de aardse bietjes en nootachtige walnoten diepte geven.",
        ingredienten: ["verse geitenkaas", "rode biet", "gele biet", "walnoten", "honing", "rucola"],
        bereidingstip: "Kook de bietjes in de schil, laat afkoelen en snijd in partjes. Combineer met verkruimelde geitenkaas."
    },
    {
        bierId: "lindemans-kriek",
        gerecht: "Panna cotta met rood fruit",
        categorie: "vegetarisch",
        beschrijving: "De zoete kersensmaak van de kriek versterkt het rode fruit op de romige panna cotta. Een feestelijk dessert.",
        ingredienten: ["room", "vanillestokje", "gelatine", "suiker", "frambozen", "aardbeien", "rode bes"],
        bereidingstip: "Laat de panna cotta minstens 4 uur opstijven in de koelkast. Voeg het fruit pas toe bij serveren."
    },
    {
        bierId: "lindemans-kriek",
        gerecht: "Gebakken camembert met cranberrysaus",
        categorie: "vegetarisch",
        beschrijving: "Zoet ontmoet zout: de fruitige kriek bier, de romige warme kaas en de zure cranberry zijn een fantastisch trio.",
        ingredienten: ["camembert", "cranberry's", "suiker", "sinaasappelsap", "brood"],
        bereidingstip: "Bak de camembert in de oven tot hij bijna uitloopt. Maak een snelle compote van cranberry's met wat suiker en sap."
    },
    // ===== WEIZEN PAIRINGS =====
    {
        bierId: "schneider-weisse-tap7",
        gerecht: "Flammkuchen met ui en creme fraiche",
        categorie: "vegetarisch",
        beschrijving: "De banaanachtige fruitigheid en volle body van het weizen zijn een klassieker bij de dunne, knapperige flammkuchen.",
        ingredienten: ["pizzadeeg (dun)", "creme fraiche", "ui", "nootmuskaat", "bieslook"],
        bereidingstip: "Rol het deeg zo dun mogelijk uit. De oven moet op de hoogste stand staan voor een krokante bodem."
    },
    {
        bierId: "schneider-weisse-tap7",
        gerecht: "Gebakken forel met amandelen",
        categorie: "vis",
        beschrijving: "De zachte tarwesmaak en kruidnageltonen van het weizen passen bij de delicate forel en de nootachtige amandelen.",
        ingredienten: ["forel", "amandelschilfers", "boter", "citroen", "peterselie"],
        bereidingstip: "Bak de forel in bruinende boter en voeg de amandelen toe als ze mooi bruin worden. Klassiek en simpel."
    },
    // ===== AMBER ALE PAIRINGS =====
    {
        bierId: "palm-speciale",
        gerecht: "Groenteburger met cheddar",
        categorie: "vegetarisch",
        beschrijving: "De zachte, karamelmoutige Palm is een toegankelijke partner voor een sappige groenteburger met smeuïge cheddar.",
        ingredienten: ["rode bonen", "ui", "paprika", "cheddar", "brioche bol", "sla", "tomaat"],
        bereidingstip: "Maak de bonenburgersaus met fijngehakte ui, paprika en kruiden. Bak ze stevig aan voor een krokant korstje."
    },
    {
        bierId: "palm-speciale",
        gerecht: "Fish tacos met koolslaw",
        categorie: "vis",
        beschrijving: "De milde amber ale complementeert de fish tacos zonder ze te overheersen. Licht, fris en lekker.",
        ingredienten: ["witvis", "tortilla's", "witte kool", "limoen", "koriander", "chipotle mayo"],
        bereidingstip: "Paneer de vis licht en bak krokant. Serveer in warme tortilla's met knapperige koolslaw."
    },
    {
        bierId: "de-koninck",
        gerecht: "Kaaskroketten",
        categorie: "vegetarisch",
        beschrijving: "De Antwerpse bolleke bij Antwerpse kaaskroketten. De moutige zoetheid balanceert het krokante, smeuïge van de kroket.",
        ingredienten: ["oude kaas", "boter", "bloem", "melk", "paneermeel", "eieren", "mosterd"],
        bereidingstip: "Laat het kaasmengsel goed opstijven in de koelkast voor het paneren. Dubbel paneren voor extra krokant."
    },
    {
        bierId: "de-koninck",
        gerecht: "Gamba's in lookboter",
        categorie: "vis",
        beschrijving: "Een bruine kroeg klassieker: de zachte amber ale bij sappige gamba's in gloeiend hete lookboter.",
        ingredienten: ["gamba's", "knoflook", "boter", "peterselie", "chilipeper", "stokbrood"],
        bereidingstip: "Gebruik een aardewerkschaaltje dat je voorverwarmt in de oven. De boter moet sissen als je de gamba's erin legt."
    },
    // ===== ABDIJBIER BLOND PAIRINGS =====
    {
        bierId: "affligem-blond",
        gerecht: "Quiche met geitenkaas en spinazie",
        categorie: "vegetarisch",
        beschrijving: "De bloemige, licht zoete Affligem Blond past bij de romige quiche met de pikante geitenkaas.",
        ingredienten: ["bladerdeeg", "geitenkaas", "spinazie", "eieren", "room", "nootmuskaat"],
        bereidingstip: "Bak de bodem blind voor een krokant resultaat. De vulling moet net gestold zijn, niet te droog."
    },
    {
        bierId: "affligem-blond",
        gerecht: "Scampi diabolique",
        categorie: "vis",
        beschrijving: "Het zachte, fruitige abdijbier tempert de hitte van de pittige tomatensaus en laat de scampi's stralen.",
        ingredienten: ["scampi's", "tomaat", "knoflook", "chilipeper", "room", "peterselie", "rijst"],
        bereidingstip: "Flambeer de scampi's met cognac voor extra diepte. De saus moet licht pikant zijn, niet bloedheet."
    },
    {
        bierId: "leffe-blond",
        gerecht: "Pasta pesto met mozzarella en tomaat",
        categorie: "vegetarisch",
        beschrijving: "De vanilletonen en zachte fruitigheid van Leffe Blond passen bij de basilicum-pesto en de romige mozzarella.",
        ingredienten: ["pasta", "basilicumpesto", "mozzarella", "cherrytomaatjes", "pijnboompitten", "olijfolie"],
        bereidingstip: "Meng de pesto pas door de pasta als deze van het vuur is. Zo blijft de groene kleur en verse smaak behouden."
    },
    {
        bierId: "leffe-blond",
        gerecht: "Coquilles Saint-Jacques",
        categorie: "vis",
        beschrijving: "De elegante, zachte Leffe Blond is een waardige begeleider van de delicate, romige coquilles.",
        ingredienten: ["sint-jakobsschelpen", "boter", "sjalot", "witte wijn", "room", "gruyere"],
        bereidingstip: "Schroei de coquilles kort aan op hoog vuur voor een mooi korstje. De binnenkant moet nog glazig zijn."
    }
];
