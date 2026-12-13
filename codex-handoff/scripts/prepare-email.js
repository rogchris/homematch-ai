// Rekonstruktion des Gmail Prepare Email Node.
return $input.all().map(item => {
  const email = item.json;
  const text = (email.text || "")
    .replace(/https:\/\/push\.search\.is24\.de\/email\/expose\/(\d+)[^\s<>]*/g,
      "https://www.immobilienscout24.de/expose/$1").trim();
  return {json:{email_id:email.id,source:"immobilienscout24",
    subject:email.subject||"",received_at:email.date||null,content:text}};
});
// KNOWN: keine vollständige PII-Filterung; tatsächliche E-Mail-Struktur prüfen.
