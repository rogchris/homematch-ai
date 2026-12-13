// Rekonstruktion des zuletzt im Chat gelieferten Evaluation-Code-Nodes.
// NICHT als getestete Produktionsversion betrachten.
const listings = $('Get Listings').all();
const limits = $('Get Rent Limits').all().map(item => item.json);
const CONFIG = {
  householdSize: 3, minRooms: 3, hasWbsBW: true,
  weights: {base:50,fiber:20,balcony:10,groundFloor:5,extraRooms:5,affordable:10}
};
const isNumber = v => typeof v === "number" && Number.isFinite(v);
const normalize = v => String(v ?? "").trim().toLowerCase();
const normalizeDistrict = value => normalize(value)
  .replace(/\(kreis\)/g,"")
  .replace(/^kreis\s+/g,"landkreis ")
  .replace(/\s+/g," ").trim();
const resolveDistrict = listing => {
  const city = normalize(listing.city), district = normalize(listing.district);
  const heilbronnDistricts = ["böckingen","neckargartach","sontheim","frankenbach",
    "kirchhausen","biberach","klingenberg","horkheim","heilbronn"];
  if(city==="heilbronn" && heilbronnDistricts.includes(district)) return "Stadtkreis Heilbronn";
  if(district.endsWith("(kreis)")) return "Landkreis "+district.replace(/\(kreis\)/g,"").trim();
  return listing.district;
};
return listings.map(({json:listing}) => {
  const rejected=[], review=[], positive=[];
  let score=CONFIG.weights.base, rentRatio=null;
  const resolvedDistrict=resolveDistrict(listing);
  const candidates=limits.filter(limit =>
    normalize(limit.city)===normalize(listing.city) &&
    Number(limit.household_size)===CONFIG.householdSize &&
    (!resolvedDistrict || normalizeDistrict(limit.district)===normalizeDistrict(resolvedDistrict)) &&
    (!listing.state || normalize(limit.state)===normalize(listing.state)));
  const limit=candidates.length===1?candidates[0]:null;
  if(candidates.length>1) review.push("Gemeinde nicht eindeutig");
  else if(!limit) review.push("Keine passende Suchregion gefunden");
  else if(limit.verified!==true) review.push("Mietgrenze nicht verifiziert");

  const titleRooms=listing.title?.match(/(\d+(?:[.,]\d+)?)\s*[- ]?\s*Zimmer/i);
  const roomConflict=titleRooms && isNumber(listing.rooms) &&
    Number(titleRooms[1].replace(",","."))!==listing.rooms;
  if(roomConflict) review.push("Widersprüchliche Zimmeranzahl");
  else if(!isNumber(listing.rooms)) review.push("Zimmeranzahl unbekannt");
  else if(listing.rooms<CONFIG.minRooms) rejected.push("Weniger als 3 Zimmer");

  if(!isNumber(listing.cold_rent)||listing.cold_rent<=0)
    review.push("Nettokaltmiete unbekannt oder ungültig");
  if(limit?.verified===true && isNumber(listing.cold_rent)&&listing.cold_rent>0){
    if(isNumber(limit.max_gross_cold_rent)&&limit.max_gross_cold_rent>0){
      if(!isNumber(listing.additional_costs)||listing.additional_costs<0)
        review.push("Kalte Nebenkosten fehlen oder sind ungültig");
      else rentRatio=(listing.cold_rent+listing.additional_costs)/limit.max_gross_cold_rent;
    }else if(isNumber(limit.max_cold_rent)&&limit.max_cold_rent>0){
      rentRatio=listing.cold_rent/limit.max_cold_rent;
    }else review.push("Mietgrenze unvollständig");
    if(rentRatio!==null){
      if(rentRatio>1) review.push("Mietobergrenze überschritten");
      else positive.push("Innerhalb der Mietobergrenze");
    }
  }

  if(!isNumber(listing.area_sqm)||listing.area_sqm<=0) review.push("Wohnfläche unbekannt oder ungültig");
  else if(isNumber(limit?.max_area_sqm)&&listing.area_sqm>limit.max_area_sqm)
    review.push("Wohnflächenrichtwert überschritten");

  if(listing.wbs_required===true){
    if(normalize(limit?.state)==="baden-württemberg"&&CONFIG.hasWbsBW)
      review.push("Konkrete WBS-Berechtigung prüfen");
    else review.push("Passender WBS nicht bestätigt");
  }else if(listing.wbs_required!==false) review.push("WBS-Anforderung unbekannt");

  if(!isNumber(listing.heating_costs)||listing.heating_costs<0)
    review.push("Heizkosten unbekannt oder ungültig");
  else review.push("Angemessenheit der Heizkosten prüfen");

  if(listing.fiber===true){score+=CONFIG.weights.fiber;positive.push("Glasfaser");}
  if(listing.balcony===true){score+=CONFIG.weights.balcony;positive.push("Balkon");}
  if(listing.ground_floor===true){score+=CONFIG.weights.groundFloor;positive.push("Erdgeschoss");}
  if(!roomConflict&&listing.rooms>=4){score+=CONFIG.weights.extraRooms;positive.push("Mindestens 4 Zimmer");}
  if(rentRatio!==null&&rentRatio<=0.9){score+=CONFIG.weights.affordable;positive.push("Mindestens 10 % unter Mietgrenze");}
  let status;
  if(rejected.length>0){status="REJECTED";score=0;}
  else if(review.length>0) status="REVIEW";
  else status="MATCH";
  return {json:{id:listing.id,status,score:Math.min(score,100),
    reason:[...rejected,...review,...positive].join("; ")||"Alle Kriterien erfüllt"}};
});
// Known: MATCH unreachable, invalid/out-of-region rows may receive 50 base points,
// no date validity check, exact city spellings, partial district aliases,
// potential false interpretation of absent listing fields.
