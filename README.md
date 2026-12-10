# HomeMatch AI

HomeMatch AI sammelt Wohnungsangebote aus Suchaufträgen, bewertet sie anhand persönlicher Suchkriterien und amtlicher Mietrichtwerte und meldet ausgewählte Ergebnisse per Telegram.

Das Projekt entstand im Dialog zwischen Mensch und KI. Die KI half beim Entwurf, beim Schreiben und Prüfen des Codes und beim Abgleich amtlicher Quellen. Chris richtete die Workflows in n8n ein, führte sie aus und entschied, welche Daten und Regeln für die Suche verwendet werden. Im laufenden Betrieb strukturiert die KI die Anzeigen. Die Entscheidung über die Einstufung trifft JavaScript anhand nachvollziehbarer Regeln.

- [Fallstudie für lukowskis.de](FALLSTUDIE.md)
- [Technische Projektdokumentation](PROJEKT.md)
- [Quellen und Gemeindezuordnung](kdu/KdU-Quellen-und-Gemeinden.md)
- [JavaScript für die Pflege der Mietgrenzen](<kdu/Prepare Verified Updates.js>)

## Bestätigter Stand

- Der Wartungslauf hat 67 zuvor leere Mietgrenzen ergänzt. Der geprüfte Export enthält 278 Datensätze, davon 220 mit bestätigter Mietgrenze.
- Der veröffentlichte n8n-Orchestrator läuft im 15-Minuten-Takt. Am 11. Dezember 2026 um 00:08 Uhr lief er in rund 20 Sekunden erfolgreich durch.
- Die Dokumentation enthält die belegte Datenpflege und den Aufbau der Workflows. Die vollständigen produktiven n8n-Exporte und die Anzeigendaten gehören zur privaten Installation.

