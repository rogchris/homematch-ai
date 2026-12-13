// Historischer Code Node; nicht als produktionssicher betrachten.
return $input.all().filter(({json:l}) => {
  if (l.notified === true) return false;
  if (!["MATCH","REVIEW"].includes(l.status)) return false;
  if (!l.url || !l.external_id) return false;
  if (l.rooms == null || Number(l.rooms) < 3) return false;
  if (l.area_sqm == null || Number(l.area_sqm) < 50) return false;
  const reason = l.reason || "";
  if (reason.includes("Widersprüchliche") ||
      reason.includes("Keine passende Suchregion") ||
      reason.includes("Gemeinde nicht eindeutig")) return false;
  return true;
});
// KNOWN: kein Set pro Anzeigenidentität, kein persistenter Claim, NaN kann
// Grenzprüfung passieren, TEST-Datensätze nicht explizit ausgeschlossen.
