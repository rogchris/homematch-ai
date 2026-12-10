# Technische Projektdokumentation

## Ziel und Rahmen

HomeMatch AI unterstützt eine persönliche Wohnungssuche für einen Dreipersonenhaushalt. Es verarbeitet Treffer aus gespeicherten Suchaufträgen, speichert strukturierte Anzeigendaten und prüft sie vor einer Benachrichtigung.

## Aufbau

| Workflow | Aufgabe |
| --- | --- |
| 01 Listing Import | Erster Import-Workflow für die Entwicklung der Verarbeitungskette |
| 02 Listing Evaluation | Anzeigen und Mietgrenzen laden, Regeln auswerten, Ergebnis mit Status und Begründung speichern |
| 03 Gmail Import | Suchaufträge abrufen, Anzeigenlinks und Felder extrahieren, vorhandene Anzeigen über ihre Anzeigen-ID erkennen |
| 04 Notifications | Relevante Anzeigen für Telegram aufbereiten und den Versand im Workflow verarbeiten |
| 05 Orchestrator | Import, Bewertung und Benachrichtigungen in Reihenfolge starten, manuell oder alle 15 Minuten |
| 07 Rent Limits Maintenance | Mietgrenzen vollständig einlesen, Datenstand prüfen und belegte Aktualisierungen per Tabellen-ID vorbereiten |

Die Fehlerbehandlung wurde separat durch einen ausgelösten Workflow-Fehler geprüft. Der Test erzeugte die erwartete Telegram-Fehlermeldung. Der letzte in dieser Dokumentation bestätigte geplante Lauf des Orchestrators startete am 11.12.2026 um 00:08 Uhr und dauerte rund 20 Sekunden.

## Von der E-Mail zur Bewertung

1. Gmail liefert die E-Mails der gespeicherten Suchen. Der Import bereinigt Links und speichert strukturierte Angaben wie Ort, Kreis, Bundesland, Zimmerzahl, Fläche und Kostenbestandteile.
2. Die Anzeigen-ID dient der Dublettenerkennung. Die interne Tabellen-ID verbindet die Bewertung mit der gespeicherten Anzeige.
3. Der Bewertungsworkflow lädt offene Anzeigen und die Mietrichtwerte. Er ordnet die Gemeinde zusammen mit Kreis und Bundesland zu und verwendet die Richtlinie für drei Personen.
4. Eine Nettokaltmietgrenze wird mit der Grundmiete verglichen. Eine Bruttokaltmietgrenze wird mit Grundmiete plus kalten Betriebskosten verglichen. Eine fehlende oder mehrdeutige Zuordnung führt bei der Mietprüfung zu einem manuellen Prüfbedarf.
5. Die Einstufungen sind `MATCH`, `REVIEW` und `REJECTED`. Die Entscheidung berücksichtigt neben der Miete unter anderem die Zimmerzahl und gegebenenfalls den Wohnberechtigungsschein. Balkon und Glasfaser fließen als Wünsche in die Bewertung ein.

## Pflege der Mietgrenzen

Ausgangslage laut Audit waren 278 Zeilen, davon 211 mit einem gespeicherten Betrag und 67 ohne Betrag. Der Quellenabgleich umfasste auch die 211 Bestandswerte. Anschließend wurde die Tabelle aus n8n exportiert und lokal geprüft.

| Ergebnis | Anzahl |
| --- | ---: |
| Gemeinden im Export | 278 |
| Verifiziert | 220 |
| Noch unverifiziert | 58 |
| Zuvor leere Mietwerte ergänzt | 67 |

Die 58 offenen Fälle entfallen auf den Neckar-Odenwald-Kreis und den Rems-Murr-Kreis. Für diese Regionen wird aus dem gespeicherten Betrag allein keine automatische mietbezogene Ablehnung abgeleitet. Die Gründe stehen in der [Quellendokumentation](kdu/KdU-Quellen-und-Gemeinden.md). Beim Stadtkreis Heilbronn ist der bestätigte Betrag von 808 Euro belegt. Der im Export enthaltene tagesgenaue Gültigkeitsbeginn ist ein übernommener Altwert.

Der [Code für Prepare Verified Updates](<kdu/Prepare Verified Updates.js>) erwartet die n8n-Eingabefelder `id`, `city`, `district`, `state` und `household_size` sowie die vorhandenen Mietfelder. Er bereitet die Änderungen für einen nachgeschalteten Tabellen-Update-Node vor. Ein lokaler Lauf über den Export nach der Aktualisierung ergab null weitere Änderungen. Datumswerte werden dafür als Kalendertag in Europe/Berlin verglichen.

## Prüfnachweis und offene Tests

Der Datenexport bestätigt die 220 verifizierten Mietgrenzen und die regelmäßigen n8n-Ausführungen bestätigen den laufenden Orchestrator. Die Grenzfallprüfung der produktiven Bewertungslogik ist separat vorgesehen. Dazu gehören die Bruttokaltmietgrenze Eberbach bei exakt 730 Euro und bei 731 Euro sowie der Vergleich der beiden Gemeinden namens Altdorf in Böblingen und Esslingen. Ein erfolgreicher Orchestratorlauf allein belegt diese fachlichen Grenzfälle nicht.

