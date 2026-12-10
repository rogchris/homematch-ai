# HomeMatch AI – Wohnungsangebote automatisch vorsortieren

Bei der Wohnungssuche kommen regelmäßig E-Mails mit neuen Angeboten. Einige Anzeigen passen auf den ersten Blick, andere lassen wichtige Angaben offen. Gerade die Mietprüfung kostet Zeit. Je nach Gemeinde zählt die Nettokaltmiete oder die Bruttokaltmiete, und gleichnamige Orte können verschiedenen Landkreisen angehören.

Ich habe HomeMatch AI gebaut, damit ich diese Angaben pro Sucheingang nur einmal prüfen muss. Das System liest die Angebote aus meinen Suchaufträgen ein, ordnet sie der passenden Gemeinde zu und meldet interessante Ergebnisse per Telegram. Ich sehe dabei, warum ein Angebot passt, ausscheidet oder eine manuelle Prüfung braucht.

## Wie Mensch und KI zusammengearbeitet haben

Ich habe die Suchkriterien festgelegt, die Workflows in n8n eingerichtet und die Ergebnisse im Betrieb kontrolliert. Die KI hat beim Entwurf der Datenstruktur, beim JavaScript und bei der Auswertung amtlicher Miettabellen geholfen. Ein älterer Tabellenwert wurde erst übernommen oder freigegeben, wenn die Quelle die Haushaltsgröße, den Ort und die Mietart stützte.

Im laufenden Workflow liest die KI Werte aus den Anzeigentexten aus. Ein regelbasierter Schritt prüft anschließend die Miete, die Zimmerzahl und gegebenenfalls den Wohnberechtigungsschein. Fehlen etwa die kalten Nebenkosten bei einer Bruttokaltmietgrenze, landet das Angebot in der manuellen Prüfung. So kann ich den Grund für die Einstufung direkt nachvollziehen.

## Was heute läuft

Der Orchestrator startet alle 15 Minuten. Er verbindet den E-Mail-Import, die Wohnungsbewertung und den Benachrichtigungsworkflow. Für einen Dreipersonenhaushalt wurden die Richtwerte für 278 Gemeinden in elf Suchregionen abgeglichen. In der produktiven Tabelle sind 220 Datensätze als verifiziert markiert. Der Sammellauf ergänzte alle 67 zuvor fehlenden Mietwerte.

Ein Mietrichtwert ist eine Grundlage für meine Vorauswahl. Ob die Kosten für eine konkrete Wohnung übernommen werden, entscheidet die zuständige Stelle im Einzelfall.

**Technik:** n8n · Gmail · JavaScript · n8n Data Tables · Telegram

