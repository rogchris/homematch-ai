// n8n Code Node · JavaScript · Run Once for All Items
// Beträge pro Monat für einen Dreipersonenhaushalt. Flächen sind Richtwerte.
// Gruppenformat: [Vergleichsraum, netto, brutto, Gemeinden, Betrag mit offener Mietart]
// null in der Quellentabelle bedeutet: Für dieses Feld gibt es keinen neuen Beleg.
const checkedOn = '10.12.2026';
const regions = {
  berg: {
    state: "Hessen", district: "Kreis Bergstraße",
    url: "https://www.neue-wege.org/wp-content/uploads/2025/03/angemessene_KdU2025_1.jpg",
    validFrom: "2025-04-01", current: true, area: 75,
    note: "Standardgrenze ohne individuellen Klimabonus.",
    groups: [
      ["Bensheim",null,810.7,"Bensheim"],
      ["Zwingenberg / Einhausen / Lautertal / Heppenheim / Lorsch",null,782.17,"Zwingenberg|Einhausen|Lautertal|Heppenheim|Lorsch"],
      ["Lampertheim",null,722.7,"Lampertheim"],
      ["Bürstadt / Groß-Rohrheim / Biblis",null,652.13,"Bürstadt|Groß-Rohrheim|Biblis"],
      ["Hirschhorn / Neckarsteinach",null,660.98,"Hirschhorn|Neckarsteinach"],
      ["Abtsteinach / Gorxheimertal / Grasellenbach",null,645.7,"Abtsteinach|Gorxheimertal|Grasellenbach"],
      ["Wald-Michelbach",null,573.1,"Wald-Michelbach"],
      ["Birkenau / Fürth / Lindenfels / Mörlenbach / Rimbach",null,645.7,"Birkenau|Fürth|Lindenfels|Mörlenbach|Rimbach"],
      ["Viernheim",null,722.7,"Viernheim"],
    ],
    aliases: [["Heppenheim (Bergstraße)","Heppenheim"],["Lautertal (Odenwald)","Lautertal"],["Hirschhorn (Neckar)","Hirschhorn"]],
  },
  bb: {
    state: "Baden-Württemberg", district: "Landkreis Böblingen",
    url: "https://www.lrabb.de/site/LRA-BB-Internet-2025/get/params_E-438580398/24704982/MOG%202026.pdf",
    validFrom: "2025-01-01", current: true, area: 75,
    note: "Kreistabelle 2025/2026; separate Nebenkosten-Nichtprüfgrenzen.",
    groups: [
      ["Typ I – Zentrum",930,null,"Böblingen|Sindelfingen"],
      ["Typ II – Nordost",880,null,"Leonberg"],
      ["Typ III – Nördlicher Landkreis",820,null,"Renningen|Weissach|Rutesheim|Magstadt"],
      ["Typ IV – Nordwestlicher Landkreis",750,null,"Weil der Stadt|Aidlingen|Grafenau"],
      ["Typ V – Mitte/Ost",850,null,"Gärtringen|Schönaich|Ehningen|Weil im Schönbuch|Hildrizhausen|Steinenbronn|Altdorf|Waldenbuch|Holzgerlingen"],
      ["Typ VI – Süd",800,null,"Deckenpfronn|Bondorf|Herrenberg|Gäufelden|Nufringen|Mötzingen|Jettingen"],
    ],
    aliases: [],
  },
  es: {
    state: "Baden-Württemberg", district: "Landkreis Esslingen",
    url: "https://www.jobcenter-landkreis-esslingen.de/sites/default/files/2026-03/MOG%20und%20KK%20SGB%20II%20und%20SGB%20XII%20-%2001.03.2026_6.pdf",
    validFrom: "2026-03-01", current: true, area: 75,
    note: "Die Bruttokaltmiete ist laut Jobcenter die Angemessenheitsgrenze.",
    groups: [
      ["Region A",780,906,"Altbach|Deizisau|Denkendorf|Esslingen am Neckar|Neuhausen auf den Fildern|Ostfildern|Plochingen|Wernau (Neckar)"],
      ["Region B",709,835,"Aichwald|Baltmannsweiler|Hochdorf|Lichtenwald|Reichenbach an der Fils"],
      ["Region C",696,822,"Bissingen an der Teck|Dettingen unter Teck|Holzmaden|Kirchheim unter Teck|Köngen|Notzingen|Ohmden|Wendlingen am Neckar"],
      ["Region D",637,763,"Erkenbrechtsweiler|Lenningen|Owen|Neidlingen|Weilheim an der Teck"],
      ["Region E",728,854,"Aichtal|Neckartailfingen|Nürtingen|Oberboihingen|Unterensingen|Wolfschlugen"],
      ["Region F",719,845,"Altdorf|Altenriet|Bempflingen|Beuren|Frickenhausen|Großbettlingen|Kohlberg|Neuffen|Neckartenzlingen|Schlaitdorf"],
      ["Region G",881,1007,"Filderstadt|Leinfelden-Echterdingen"],
    ],
    aliases: [["Esslingen","Esslingen am Neckar"],["Neuhausen","Neuhausen auf den Fildern"],["Wernau","Wernau (Neckar)"],["Reichenbach","Reichenbach an der Fils"],["Bissingen","Bissingen an der Teck"],["Dettingen","Dettingen unter Teck"],["Kirchheim","Kirchheim unter Teck"],["Wendlingen","Wendlingen am Neckar"],["Weilheim","Weilheim an der Teck"]],
  },
  hn: {
    state: "Baden-Württemberg", district: "Landkreis Heilbronn",
    url: "https://www.jobcenter-landkreis-heilbronn.de/wp-content/uploads/2026/09/260915_Merkblatt_Umzug.pdf",
    validFrom: "2025-01-01", current: true, area: null,
    note: "Aktuelles Umzugsmerkblatt; kein Flächenwert in der Mietgrenzentabelle.",
    groups: [
      ["Mietstufe II",null,646,"Neuenstadt am Kocher"],
      ["Mietstufe III",null,723,"Abstatt|Bad Rappenau|Bad Wimpfen|Beilstein|Brackenheim|Cleebronn|Eberstadt|Ellhofen|Eppingen|Erlenbach|Flein|Gemmingen|Güglingen|Gundelsheim|Hardthausen am Kocher|Ilsfeld|Ittlingen|Jagsthausen|Kirchardt|Langenbrettach|Lehrensteinsfeld|Löwenstein|Massenbachhausen|Möckmühl|Neckarwestheim|Neudenau|Nordheim|Obersulm|Oedheim|Offenau|Pfaffenhofen|Roigheim|Schwaigern|Siegelsbach|Talheim|Untereisesheim|Untergruppenbach|Widdern|Wüstenrot|Zaberfeld"],
      ["Mietstufe IV",null,811,"Bad Friedrichshall|Leingarten|Neckarsulm|Weinsberg|Lauffen am Neckar"],
    ],
    aliases: [["Lauffen","Lauffen am Neckar"],["Neuenstadt","Neuenstadt am Kocher"],["Hardthausen","Hardthausen am Kocher"]],
  },
  lb: {
    state: "Baden-Württemberg", district: "Landkreis Ludwigsburg",
    url: "https://jobcenter.landkreis-ludwigsburg.de/fileadmin/user_upload_jobcenter/formulare/hinweisblatt_wohnungssuche_umzug.pdf",
    validFrom: "2026-05-01", current: true, area: 75,
    note: "",
    groups: [
      ["1. Ring Ost",null,1060,"Kornwestheim|Remseck am Neckar"],
      ["2. Ring Ost",null,1100,"Ludwigsburg"],
      ["3. Ring Ost",null,1000,"Affalterbach|Benningen am Neckar|Erdmannhausen|Freiberg am Neckar|Marbach am Neckar|Pleidelsheim"],
      ["4. Ring Ost",null,950,"Großbottwar|Hessigheim|Ingersheim|Mundelsheim|Murr|Oberstenfeld|Steinheim an der Murr"],
      ["1. Ring West",null,1140,"Ditzingen|Gerlingen|Korntal-Münchingen"],
      ["2. Ring West",null,1070,"Asperg|Bietigheim-Bissingen|Hemmingen|Möglingen|Schwieberdingen|Tamm"],
      ["3. Ring West",null,1000,"Bönnigheim|Eberdingen|Erligheim|Freudental|Markgröningen|Oberriexingen|Sachsenheim|Sersheim|Vaihingen an der Enz"],
      ["4. Ring West",null,950,"Besigheim|Gemmrigheim|Kirchheim am Neckar|Löchgau|Walheim"],
    ],
    aliases: [],
  },
  rt: {
    state: "Baden-Württemberg", district: "Landkreis Reutlingen",
    url: "https://www.kreis-reutlingen.de/resources/02%20Datenobjekte/E-B%C3%BCrgerservice/Flyer-Brosch%C3%BCren/MoG_LRART_ab_10_2024.pdf",
    validFrom: "2024-10-01", current: true, area: 75,
    note: "Vom Landkreis weiterhin verlinkte SGB-II/XII-Tabelle; separate Nichtprüfgrenzen für Nebenkosten.",
    groups: [
      ["Nord",750,null,"Bad Urach|Dettingen an der Erms|Eningen unter Achalm|Grafenberg|Metzingen|Pliezhausen|Pfullingen|Reutlingen|Riederich|Walddorfhäslach|Wannweil"],
      ["Süd",600,null,"Engstingen|Gomadingen|Grabenstetten|Hayingen|Hohenstein|Hülben|Lichtenstein|Mehrstetten|Münsingen|Pfronstetten|Römerstein|Sonnenbühl|St. Johann|Trochtelfingen|Zwiefalten"],
    ],
    aliases: [["Dettingen","Dettingen an der Erms"],["Eningen","Eningen unter Achalm"],["Eningen u.A.","Eningen unter Achalm"],["Sankt Johann","St. Johann"]],
  },
  tue: {
    state: "Baden-Württemberg", district: "Landkreis Tübingen",
    url: "https://jobcenter-tuebingen.de/sites/default/files/2025-05/250506_Mietrichtwerte%20zum%2001.06.2025.pdf",
    validFrom: "2025-06-01", current: true, area: 75,
    note: "Kalte Betriebskosten und Heizkosten werden individuell geprüft.",
    groups: [
      ["VR 1 – Tübingen-Stadt",840,null,"Tübingen"],
      ["VR 2 – Tübingen-Umland",700,null,"Ammerbuch|Dettenhausen|Kirchentellinsfurt|Kusterdingen"],
      ["VR 3 – Rottenburg / Steinlach",700,null,"Rottenburg am Neckar|Neustetten|Starzach|Hirrlingen|Bodelshausen|Mössingen|Ofterdingen|Dußlingen|Nehren|Gomaringen"],
    ],
    aliases: [["Rottenburg","Rottenburg am Neckar"]],
  },
  nok: {
    state: "Baden-Württemberg", district: "Neckar-Odenwald-Kreis",
    url: "https://harald-thome.de/files/pdf/KdU%20New/KdU%20Neckar-Odenwald-Kreis%20-%2001.01.2025.pdf",
    validFrom: "2025-01-01", current: false, area: 75,
    note: "Amtliche Tabelle ab 01.01.2025 als Kopie vorhanden. Fortgeltung am Stichtag auf Trägerseite offen.",
    groups: [
      ["Zone 1–3",521,null,"Adelsheim|Billigheim|Binau|Elztal|Fahrenbach|Hardheim|Höpfingen|Hüffenhardt|Limbach|Mudau|Neckargerach|Osterburken|Ravenstein|Rosenberg|Schefflenz|Seckach|Waldbrunn|Walldürn|Zwingenberg"],
      ["Zone 4",551,null,"Aglasterhausen|Buchen (Odenwald)|Haßmersheim|Neckarzimmern|Neunkirchen|Obrigheim|Schwarzach"],
      ["Zone 5",631,null,"Mosbach"],
    ],
    aliases: [["Buchen","Buchen (Odenwald)"],["Zwingenberg (Baden)","Zwingenberg"]],
  },
  rm: {
    state: "Baden-Württemberg", district: "Rems-Murr-Kreis",
    url: "https://www.jobcenter-rems-murr.de/files/Redaktion/pdf%27s/Formulare/2026_Mietobergrenzen.pdf",
    validFrom: null, current: false, area: 75,
    note: "Amtliche Tabelle Stand Januar 2026. Mietart nicht eindeutig zwischen Netto- und Bruttokaltmiete belegt; exaktes Wirksamkeitsdatum offen.",
    groups: [
      ["Vergleichsraum Fellbach / Kernen",null,null,"Fellbach|Kernen im Remstal",904],
      ["Vergleichsraum Waiblingen / Korb / Weinstadt",null,null,"Waiblingen|Korb|Weinstadt",850],
      ["Vergleichsraum Schorndorf und Umgebung",null,null,"Schorndorf|Remshalden|Winterbach|Urbach|Plüderhausen",797],
      ["Vergleichsraum Backnang / Winnenden und Umgebung",null,null,"Leutenbach|Schwaikheim|Winnenden|Allmersbach im Tal|Althütte|Aspach|Auenwald|Backnang|Burgstetten|Kirchberg an der Murr|Oppenweiler|Weissach im Tal",819],
      ["Vergleichsraum Welzheim / Murrhardt und Umgebung",null,null,"Alfdorf|Berglen|Murrhardt|Rudersberg|Kaisersbach|Welzheim|Großerlach|Spiegelberg|Sulzbach an der Murr",712],
    ],
    aliases: [["Allmersbach i.T.","Allmersbach im Tal"],["Weissach i.T.","Weissach im Tal"],["Kirchberg a.d.M.","Kirchberg an der Murr"],["Sulzbach a.d.M.","Sulzbach an der Murr"]],
  },
  rnk: {
    state: "Baden-Württemberg", district: "Rhein-Neckar-Kreis",
    url: "https://www.jobcenter-rnk.de/wp-content/uploads/2026/03/Tabelle-Bruttokaltmieten-Rhein-Neckar-Kreis-ab-01.04.2026.pdf#page=2",
    validFrom: "2026-04-01", current: true, area: 75,
    note: "Die Bruttokaltmiete ist der maßgebliche Referenzwert.",
    groups: [
      ["Vergleichsraum 8",600,730,"Eberbach"],
    ],
    aliases: [],
  },
  shn: {
    state: "Baden-Württemberg", district: "Stadtkreis Heilbronn",
    url: "https://www.jobcenter-stadt-heilbronn.de/leistungen/geldleistungen/geld-zum-wohnen/",
    validFrom: null, current: true, area: 75,
    note: "Aktuelle Jobcenter-Seite, Tabellenstand August 2025. Genaues Inkrafttreten nicht angegeben.",
    groups: [
      ["Stadt Heilbronn",null,808,"Heilbronn"],
    ],
    aliases: [["Heilbronn (Stadt)","Heilbronn"]],
  },
};

// Schreibvarianten vereinheitlichen. Gemeindezusätze lösen wir nur per Alias auf.
function normalize(value) {
  return typeof value === 'string'
    ? value.trim().toLowerCase()
        .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
        .normalize('NFD').replace(/\p{M}/gu, '')
        .replace(/[\s\p{Pd}.'’()]+/gu, '')
    : '';
}

const berlinDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit',
});

function calendarDate(value) {
  if (typeof value !== 'string') return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? berlinDate.format(timestamp) : '';
}

const byRegion = new Map();
for (const region of Object.values(regions)) {
  const cities = new Map();
  for (const [label, net, gross, names, unclassified] of region.groups) {
    for (const city of names.split('|')) {
      const key = normalize(city);
      if (cities.has(key)) throw new Error('Doppelte Gemeinde in der Quellentabelle: ' + city);
      cities.set(key, { label, net, gross, unclassified });
    }
  }
  for (const [alias, city] of region.aliases) {
    const target = cities.get(normalize(city));
    const key = normalize(alias);
    if (!target || (cities.has(key) && cities.get(key) !== target)) {
      throw new Error('Mehrdeutiger Gemeindealias: ' + alias);
    }
    cities.set(key, target);
  }
  byRegion.set(normalize(region.state) + '/' + normalize(region.district), { region, cities });
}

const input = $input.all();
const idCounts = new Map();
for (const { json } of input) {
  const key = String(json.id);
  idCounts.set(key, (idCounts.get(key) ?? 0) + 1);
}

const fields = [
  'max_cold_rent', 'max_gross_cold_rent', 'max_area_sqm',
  'comparison_area', 'source_url', 'valid_from', 'verified', 'verification_note',
];

return input.flatMap(({ json: row }, index) => {
  if (row.household_size !== 3 && row.household_size !== '3') return [];
  const match = byRegion.get(normalize(row.state) + '/' + normalize(row.district));
  if (!match) return [];
  const { region, cities } = match;
  const city = cities.get(normalize(row.city));
  // Der Auftrag umfasst im Rhein-Neckar-Kreis ausschließlich Eberbach.
  if (!city && region === regions.rnk) return [];

  const validId = Number.isSafeInteger(row.id) && row.id > 0;
  if (!validId || idCounts.get(String(row.id)) !== 1) {
    throw new Error('Fehlende, ungültige oder doppelte Data-Table-ID in Eingabezeile ' + (index + 1));
  }

  // Unbelegte Spalten aus dem Eingang durchreichen, da der vorhandene
  // Update-Node alle Zielspalten einzeln abbildet.
  const update = { id: row.id };
  for (const field of fields) update[field] = row[field] ?? null;
  update.verified = false;
  const prefix = 'KdU-Prüfung ' + checkedOn + ', drei Personen. ';
  const existingDate = calendarDate(row.valid_from);
  const newer = region.validFrom && existingDate > region.validFrom;

  if (!city || newer) {
    update.verification_note = prefix + (city
      ? 'Vorhandenes späteres Gültigkeitsdatum prüfen. Mietwerte wurden beibehalten.'
      : 'Gemeinde in der Richtlinie nicht eindeutig zugeordnet. Mietwerte wurden beibehalten.');
  } else {
    const { net, gross, label, unclassified } = city;
    const hasAmount = net !== null || gross !== null;
    const extraAmount = (net === null && Number(row.max_cold_rent) > 0)
      || (gross === null && Number(row.max_gross_cold_rent) > 0);
    if (net !== null) update.max_cold_rent = net;
    if (gross !== null) update.max_gross_cold_rent = gross;
    if (region.area !== null) update.max_area_sqm = region.area;
    update.comparison_area = label;
    // Quelle und Datum bei einem unbelegten Altbetrag erhalten.
    if (hasAmount) update.source_url = region.url;
    if (hasAmount && region.validFrom !== null && existingDate !== region.validFrom) {
      update.valid_from = region.validFrom;
    }

    update.verified = region.current && hasAmount && !extraAmount;
    const notes = [prefix + label + '.', region.note];
    if (unclassified !== undefined) {
      notes.push('Ausgewiesene Kaltmiete ' + unclassified + ' EUR. Quelle: ' + region.url);
    }
    if (extraAmount) notes.push('Zusätzlicher gespeicherter Mietbetrag ohne Beleg in dieser Quelle.');
    update.verification_note = notes.filter(Boolean).join(' ');
  }

  if (fields.every(field => (row[field] ?? null) === update[field])) return [];
  return [{ json: update, pairedItem: { item: index } }];
});

