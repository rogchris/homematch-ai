# HomeMatch AI

Bei meiner Wohnungssuche bekomme ich regelmäßig neue Angebote per E-Mail. Wenn in einer Anzeige nur die Kaltmiete steht, muss ich für manche Gemeinden noch die kalten Nebenkosten herausfinden. Sonst kann ich die Anzeige nicht mit der Bruttokaltmietgrenze vergleichen. Dafür habe ich HomeMatch AI gebaut.

Ich habe den Ablauf in n8n eingerichtet. Die KI liest die Angaben aus den Anzeigen aus und JavaScript prüft sie nach meinen Regeln. Fehlt für die Mietprüfung ein Betrag, sehe ich, was ich noch nachschauen muss. Passende Angebote bekomme ich per Telegram.

Beim Aufbau hat mir KI beim Entwurf, beim JavaScript und beim Abgleich amtlicher Miettabellen geholfen. Welche Kriterien gelten und welche Mietgrenzen ich übernehme, habe ich selbst geprüft und entschieden.

- [Fallstudie für lukowskis.de](FALLSTUDIE.md)
- [Technische Projektdokumentation](PROJEKT.md)
- [Quellen und Gemeindezuordnung](kdu/KdU-Quellen-und-Gemeinden.md)
- [JavaScript für die Pflege der Mietgrenzen](<kdu/Prepare Verified Updates.js>)

## Bestätigter Stand

- Beim Abgleich der Miettabellen wurden 67 vorher leere Mietgrenzen ergänzt. Im geprüften Export stehen 278 Datensätze. Bei 220 davon ist die Mietgrenze bestätigt.
- Der n8n-Ablauf ist auf 15 Minuten eingestellt. Beim dokumentierten Lauf am 11. Dezember 2026 um 00:08 Uhr war er nach rund 20 Sekunden fertig.
- Hier im Repo dokumentiere ich den Aufbau und die Pflege der Mietgrenzen. Die vollständigen produktiven n8n-Exporte und die Wohnungsanzeigen liegen in meiner privaten Installation.
