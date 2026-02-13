/**
 * Database van speciaal bieren met hun kenmerken en smaakprofielen.
 */
const BEERS = [
    // --- Belgische stijlen ---
    {
        id: "westmalle-tripel",
        naam: "Westmalle Tripel",
        brouwerij: "Brouwerij der Trappisten van Westmalle",
        stijl: "Tripel",
        alcohol: 9.5,
        land: "Belgie",
        kleur: "Goudblond",
        smaakprofiel: ["fruitig", "kruidig", "droog", "bitter"],
        beschrijving: "Complexe tripel met tonen van rijp fruit, een vleugje honing en een droge, bittere afdronk. Het referentiebier voor de stijl."
    },
    {
        id: "chimay-blauw",
        naam: "Chimay Blauw (Grande Reserve)",
        brouwerij: "Bieres de Chimay",
        stijl: "Quadrupel",
        alcohol: 9.0,
        land: "Belgie",
        kleur: "Donkerbruin",
        smaakprofiel: ["karamel", "donker fruit", "kruidig", "zoet"],
        beschrijving: "Rijke, donkere trappist met smaken van karamel, rozijnen, pruimen en een warme afdronk. Wordt beter met de jaren."
    },
    {
        id: "duvel",
        naam: "Duvel",
        brouwerij: "Brouwerij Duvel Moortgat",
        stijl: "Belgian Strong Ale",
        alcohol: 8.5,
        land: "Belgie",
        kleur: "Goudblond",
        smaakprofiel: ["fruitig", "kruidig", "bitter", "droog"],
        beschrijving: "Iconisch Belgisch blond bier met een subtiele fruitigheid, fijne pareling en droge, bittere afdronk."
    },
    {
        id: "rochefort-10",
        naam: "Rochefort 10",
        brouwerij: "Abdij Notre-Dame de Saint-Remy",
        stijl: "Quadrupel",
        alcohol: 11.3,
        land: "Belgie",
        kleur: "Donkerbruin",
        smaakprofiel: ["donker fruit", "chocolade", "karamel", "zoet"],
        beschrijving: "Krachtige trappist met intense smaken van vijgen, dadels, chocolade en een lange, verwarmende afdronk."
    },
    {
        id: "orval",
        naam: "Orval",
        brouwerij: "Abdij Notre-Dame d'Orval",
        stijl: "Belgian Pale Ale",
        alcohol: 6.2,
        land: "Belgie",
        kleur: "Amberkleurig",
        smaakprofiel: ["bitter", "fruitig", "droog", "aards"],
        beschrijving: "Unieke trappist met wilde gistkarakters, fruitige esters en een droge, bittere afdronk. Evolueert prachtig in de fles."
    },
    {
        id: "westmalle-dubbel",
        naam: "Westmalle Dubbel",
        brouwerij: "Brouwerij der Trappisten van Westmalle",
        stijl: "Dubbel",
        alcohol: 7.0,
        land: "Belgie",
        kleur: "Donkerbruin",
        smaakprofiel: ["karamel", "donker fruit", "kruidig", "mout"],
        beschrijving: "Klassieke dubbel met tonen van karamel, banaan, donker fruit en een zachte, moutige afdronk."
    },
    {
        id: "la-chouffe",
        naam: "La Chouffe",
        brouwerij: "Brasserie d'Achouffe",
        stijl: "Belgian Strong Ale",
        alcohol: 8.0,
        land: "Belgie",
        kleur: "Goudblond",
        smaakprofiel: ["fruitig", "kruidig", "bloemig", "bitter"],
        beschrijving: "Ongefiltreerd blond bier met koriander en een frisse, fruitige smaak. Herkenbaar aan het kabouter-logo."
    },
    // --- Witbieren ---
    {
        id: "hoegaarden-wit",
        naam: "Hoegaarden Wit",
        brouwerij: "Brouwerij van Hoegaarden",
        stijl: "Witbier",
        alcohol: 4.9,
        land: "Belgie",
        kleur: "Troebel geel",
        smaakprofiel: ["citrus", "kruidig", "fris", "licht"],
        beschrijving: "Het originele Belgische witbier met koriander en sinaasappelschil. Fris, licht en verfrissend."
    },
    {
        id: "celis-white",
        naam: "Celis White",
        brouwerij: "Celis Brewery",
        stijl: "Witbier",
        alcohol: 5.0,
        land: "Belgie",
        kleur: "Troebel geel",
        smaakprofiel: ["citrus", "kruidig", "tarwe", "fris"],
        beschrijving: "Klassiek witbier van Pierre Celis met zachte tarwesmaak, sinaasappel en koriandertonen."
    },
    // --- IPA's ---
    {
        id: "brewdog-punk-ipa",
        naam: "BrewDog Punk IPA",
        brouwerij: "BrewDog",
        stijl: "IPA",
        alcohol: 5.4,
        land: "Schotland",
        kleur: "Goudblond",
        smaakprofiel: ["hoppy", "citrus", "tropisch fruit", "bitter"],
        beschrijving: "Toegankelijke IPA met tropische fruittonen, grapefruit en een stevige bitterheid."
    },
    {
        id: "lagunitas-ipa",
        naam: "Lagunitas IPA",
        brouwerij: "Lagunitas Brewing Company",
        stijl: "IPA",
        alcohol: 6.2,
        land: "Verenigde Staten",
        kleur: "Amberkleurig",
        smaakprofiel: ["hoppy", "citrus", "dennenhars", "bitter"],
        beschrijving: "Klassieke West Coast IPA met een stevige hopbitterheid, tonen van citrus en dennenhars."
    },
    {
        id: "jopen-mooie-nel",
        naam: "Jopen Mooie Nel IPA",
        brouwerij: "Jopen",
        stijl: "IPA",
        alcohol: 6.5,
        land: "Nederland",
        kleur: "Goudblond",
        smaakprofiel: ["hoppy", "tropisch fruit", "citrus", "bitter"],
        beschrijving: "Nederlandse IPA met een mooie balans tussen moutzoetheid en hopbitterheid, met tonen van mango en citrus."
    },
    // --- Stouts & Porters ---
    {
        id: "guinness-draught",
        naam: "Guinness Draught",
        brouwerij: "Guinness",
        stijl: "Stout",
        alcohol: 4.2,
        land: "Ierland",
        kleur: "Zwart",
        smaakprofiel: ["gebrande mout", "koffie", "romig", "droog"],
        beschrijving: "Iconische Ierse dry stout met romige schuimkraag, tonen van gebrande mout en koffie."
    },
    {
        id: "de-molen-hel-verdoemenis",
        naam: "De Molen Hel & Verdoemenis",
        brouwerij: "Brouwerij de Molen",
        stijl: "Imperial Stout",
        alcohol: 10.0,
        land: "Nederland",
        kleur: "Zwart",
        smaakprofiel: ["chocolade", "koffie", "gebrande mout", "zoet"],
        beschrijving: "Krachtige imperial stout met intense smaken van pure chocolade, espresso en een vleugje vanille."
    },
    // --- Saisons ---
    {
        id: "saison-dupont",
        naam: "Saison Dupont",
        brouwerij: "Brasserie Dupont",
        stijl: "Saison",
        alcohol: 6.5,
        land: "Belgie",
        kleur: "Goudblond",
        smaakprofiel: ["kruidig", "aards", "fruitig", "droog"],
        beschrijving: "Het referentiebier voor de saison-stijl. Complex, droog en verfrissend met peper- en fruitnoten."
    },
    {
        id: "het-anker-gouden-carolus-classic",
        naam: "Gouden Carolus Classic",
        brouwerij: "Het Anker",
        stijl: "Belgian Dark Strong Ale",
        alcohol: 8.5,
        land: "Belgie",
        kleur: "Donkerbruin",
        smaakprofiel: ["karamel", "donker fruit", "kruidig", "mout"],
        beschrijving: "Rijke, donkere Belgische ale met tonen van karamel, rozijnen, en specerijen. Volle body en complexe smaak."
    },
    // --- Geuze & Lambiek ---
    {
        id: "3-fonteinen-oude-geuze",
        naam: "3 Fonteinen Oude Geuze",
        brouwerij: "Brouwerij 3 Fonteinen",
        stijl: "Geuze",
        alcohol: 6.0,
        land: "Belgie",
        kleur: "Goudgeel",
        smaakprofiel: ["zuur", "fruitig", "aards", "droog"],
        beschrijving: "Traditionele Belgische geuze, een blend van jonge en oude lambiek. Complex, zuur en verfrissend."
    },
    {
        id: "lindemans-kriek",
        naam: "Lindemans Kriek",
        brouwerij: "Brouwerij Lindemans",
        stijl: "Fruitlambiek",
        alcohol: 3.5,
        land: "Belgie",
        kleur: "Robijnrood",
        smaakprofiel: ["kers", "zoet", "fruitig", "zuur"],
        beschrijving: "Zoete fruitlambiek met een intense kersensmaak en een licht zurige ondertoon."
    },
    // --- Weizen ---
    {
        id: "schneider-weisse-tap7",
        naam: "Schneider Weisse TAP7",
        brouwerij: "Schneider Weisse",
        stijl: "Weizen",
        alcohol: 5.4,
        land: "Duitsland",
        kleur: "Amberkleurig",
        smaakprofiel: ["banaan", "kruidnagel", "tarwe", "fruitig"],
        beschrijving: "Klassiek Duits tarwebier met uitgesproken banaan- en kruidnagelaroma's en een zachte, volle body."
    },
    // --- Amber & Rood ---
    {
        id: "palm-speciale",
        naam: "Palm Speciale",
        brouwerij: "Brouwerij Palm",
        stijl: "Belgian Amber Ale",
        alcohol: 5.2,
        land: "Belgie",
        kleur: "Amberkleurig",
        smaakprofiel: ["karamel", "mout", "licht fruitig", "zacht"],
        beschrijving: "Zachte Belgische amber ale met karamelmout, een lichte fruitigheid en een toegankelijke smaak."
    },
    {
        id: "de-koninck",
        naam: "De Koninck APA",
        brouwerij: "Brouwerij De Koninck",
        stijl: "Belgian Amber Ale",
        alcohol: 5.2,
        land: "Belgie",
        kleur: "Amberkleurig",
        smaakprofiel: ["mout", "karamel", "licht bitter", "zacht"],
        beschrijving: "De Antwerpse 'bolleke'. Een zachte amber ale met moutige zoetheid en milde bitterheid."
    },
    // --- Blond ---
    {
        id: "affligem-blond",
        naam: "Affligem Blond",
        brouwerij: "Brouwerij Affligem",
        stijl: "Abdijbier Blond",
        alcohol: 6.8,
        land: "Belgie",
        kleur: "Goudblond",
        smaakprofiel: ["fruitig", "bloemig", "honing", "licht bitter"],
        beschrijving: "Zacht en evenwichtig abdijbier met bloemige aroma's, een vleugje honing en een frisse afdronk."
    },
    {
        id: "leffe-blond",
        naam: "Leffe Blond",
        brouwerij: "Abdij van Leffe",
        stijl: "Abdijbier Blond",
        alcohol: 6.6,
        land: "Belgie",
        kleur: "Goudblond",
        smaakprofiel: ["fruitig", "kruidig", "vanille", "zacht"],
        beschrijving: "Toegankelijk Belgisch abdijbier met zachte vanilletonen, fruitigheid en een milde, volle smaak."
    }
];
