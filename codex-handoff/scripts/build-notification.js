// Historischer Code Node; komplette Listing-Daten müssen als Input vorliegen.
const money = value => value == null ? "Unbekannt" : `${value.toFixed(2)} €`;
const feature = value => value === true ? "Ja" : value === false ? "Nein" : "Unbekannt";
return $input.all().map(({json:l}) => ({
  json:{
    id:l.id,
    message:[
      "🏠 HomeMatch AI – Wohnungsangebot","",l.title || "Wohnung","",
      `📍 Ort: ${l.city || "Unbekannt"}`,
      `📐 Fläche: ${l.area_sqm ?? "?"} m²`,
      `🚪 Zimmer: ${l.rooms ?? "?"}`,"",
      `💶 Kaltmiete: ${money(l.cold_rent)}`,
      `Nebenkosten: ${money(l.additional_costs)}`,
      `Heizkosten: ${money(l.heating_costs)}`,
      `Warmmiete: ${money(l.warm_rent)}`,"",
      `🌐 Glasfaser: ${feature(l.fiber)}`,
      `Balkon: ${feature(l.balcony)}`,
      `Erdgeschoss: ${feature(l.ground_floor)}`,
      `WBS erforderlich: ${feature(l.wbs_required)}`,"",
      `⭐ Score: ${l.score ?? 0}/100`,
      `Status: ${l.status}`,"",
      `Prüfung: ${l.reason || "Ausstehend"}`,"",`🔗 ${l.url}`
    ].join("\n")
  }
}));
// KNOWN: toFixed bei Strings fehlerhaft; explizites pairedItem fehlt.
