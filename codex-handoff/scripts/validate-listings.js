// Historischer Code Node, rekonstruiert.
const results=[];
for(const item of $input.all()){
  const listings=item.json.output?.listings??[];
  for(const listing of listings){
    const issues=[];
    if(!listing.external_id||!listing.url) issues.push("Anzeigenidentifikation fehlt");
    if(!listing.city) issues.push("Gemeinde fehlt");
    if(listing.cold_rent==null) issues.push("Nettokaltmiete unbekannt");
    if(listing.area_sqm==null) issues.push("Wohnfläche unbekannt");
    const titleRooms=listing.title?.match(/(\d+(?:[.,]\d+)?)\s*[- ]?\s*Zimmer/i);
    if(titleRooms&&listing.rooms!=null){
      const expected=Number(titleRooms[1].replace(",","."));
      if(expected!==listing.rooms) issues.push("Widersprüchliche Zimmeranzahl");
    }
    results.push({json:{...listing,status:issues.length>0?"REVIEW":"NEW",score:0,
      reason:issues.join("; ")||"Noch ungeprüft"}});
  }
}
return results;
// KNOWN: pairedItem fehlt; keine Deduplizierung innerhalb einer E-Mail.
