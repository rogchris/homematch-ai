const regions = {};
for (const {json:row} of $input.all()) {
  const key = row.state + " / " + row.district;
  regions[key] ??= {region:key,total:0,verified:0,unverified:0,missing_limits:0,missing_sources:0};
  const r=regions[key]; r.total++;
  if(row.verified===true) r.verified++; else r.unverified++;
  if(!(row.max_cold_rent>0)&&!(row.max_gross_cold_rent>0)) r.missing_limits++;
  if(!row.source_url) r.missing_sources++;
}
return Object.values(regions).map(json=>({json}));
