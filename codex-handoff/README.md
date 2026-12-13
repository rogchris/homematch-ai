# Codex-Handoff – HomeMatch AI (13.12.2026)

Dies ist eine Rekonstruktion des bisherigen Chat-/n8n-Aufbaus, KEIN Export der produktiven Instanz. Die produktive Konfiguration und tatsächlichen Node-Versionen müssen vor Änderungen exportiert und verglichen werden. Bestehende KdU-Dokumentation und kdu/Prepare Verified Updates.js sind maßgeblich für den dokumentierten Datenstand.

## P0: Telegram-Nachrichtenflut
Gemeldet: ca. 600 gleichartige Nachrichten für eine Anzeige (Hardthausen am Kocher, 3 Zimmer, 68 m²). Alle Mietpreise unbekannt, Ausstattungsfelder Nein, Score 50, REVIEW. Ursache NICHT bewiesen. Verdachtsfälle: mehrfache Datenbankzeilen pro source/external_id; falsche ID beim Markieren; Code-Node item linking; nicht gespeicherter Status; Loop-Fehler; wiederholte oder parallele Ausführungen. Telegram-Versand und Gruppenzugriff waren erfolgreich getestet. Nach Auftreten VPN-/Zugriffsproblem, Abschaltung nicht bestätigt.

**Vor jeder produktiven Änderung**: Orchestrator deaktivieren, laufende Ausführungen stoppen, Backup (SQLite konsistent, Verschlüsselungsschlüssel gesichert), produktive Workflow-JSONs und relevante Tabellen lokal exportieren. Keine Secrets oder realen Listings in Git. Fehleranalyse read-only. Kein produktiver Versand bis Tests grün. Nicht pauschal notified zurücksetzen.

## Reihenfolge für Codex
1. Ist-Zustand gegen diese Rekonstruktion vergleichen; Ausführungsprotokolle, Anzahl Items pro Node, wiederholte externe IDs, IDs im Update-Node, Fehler/Retry und Zeitplan prüfen. Gruppiere Listings nach source + external_id und normalisierter URL, prüfe notified-Verteilung. DB nicht direkt ändern, solange n8n schreibt.
2. Deduplizierung beim Import UND Benachrichtigung; stabile Anzeigenidentität, dauerhafter Versandstatus/Outbox, eindeutige Schlüssel/atomare Reservierung sofern Backend unterstützt. Teste konkurrierende und wiederholte Ausführung. Data Tables nicht ohne Nachweis als transaktionales Unique-Constraint-System behandeln. Keine Behauptung von exakt einmal Versand: Telegram-Erfolg vor DB-Update kann Duplikate verursachen. Unklaren Versand zur manuellen Prüfung statt blind erneut senden.
3. Korrekte Zeilen-ID durch Build/Send/Update erhalten; bei mehreren Items nicht einfach erstes Item verwenden. Ein Versand pro Identität, anfänglich maximal 1 pro Testlauf, danach konservatives Batch-Limit; Fehler stoppen oder quarantänisieren.
4. Preisextraktion: Zahlen nur bei sicherer Mietart, fehlende Werte null, keine geschätzten Beträge. Unknown boolean darf nicht in false umgewandelt werden; tatsächliche n8n Data Table Roundtrip testen. Anzeige ohne Preis weiterhin REVIEW, nicht finanziell bestätigt.
5. Geografie: Kreisalias-Mapping, Stadtteilzuordnung, Bundesland und Gemeinde-Eindeutigkeit. Landkreis und Stadtkreis Heilbronn strikt unterscheiden; Altdorf (Böblingen/Esslingen) mehrdeutig ohne Kreis. Erbach/Michelstadt/Höchst im Odenwald außerhalb der Suchregionen. Verified nur bei gültiger belegter KdU-Grenze. Nicht aus unbekannten Nebenkosten eine Bruttokaltmiete errechnen.
6. Automatisierte Tests (Mock Telegram, synthetische Daten) und Review. Staging-Test genau einer Anzeige, zweiter Lauf 0 Nachrichten, Import derselben E-Mail zweimal, 600 Duplikate -> maximal 1 Versand, Update-Fehler nach Versand -> kein automatischer Spam, mehrere verschiedene Anzeigen, Neustart und paralleler Lauf, Preis-/Boolean-null, KdU-Grenzfall Eberbach 730/731, Stadt-/Landkreis, Mehrdeutigkeit. Erst danach Orchestrator kontrolliert aktivieren.

## Dateien
- WORKFLOWS.md: Workflow-Graphen, Nodes, Einstellungen, Datenmodell.
- scripts/: rekonstruierte JavaScript-Nodes, keine installierbaren Workflow-Exports.
- export-workflows.sh: lokaler Exporthelfer, nicht auf Produktivsystem ausgeführt.
- Bestehende PROJEKT.md und kdu/ enthalten bereits die dokumentierten Mietrichtwerte. Dort sind 278 Zeilen, 220 verifiziert und 58 offen dokumentiert; nicht aus dieser älteren Chat-Rekonstruktion überschreiben.

Keine Änderungen am VPS wurden durch diesen Handoff vorgenommen.
