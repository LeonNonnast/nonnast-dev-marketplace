---
name: coach-desk-einrichten
description: Richtet Coach Desk (Trainingsplaner für Trainer im Leistungs- und Vereinssport) ein und prüft die Verbindung – Anmeldung per E-Mail-Link, Team wählen, Teamkontext ansehen, erste Schritte. Verwenden, wenn jemand Coach Desk oder den Trainingsplaner zum ersten Mal nutzt, "richte Coach Desk ein", "Trainingsplaner verbinden", "wie fange ich an" sagt, oder wenn Tools wie list_teams fehlen bzw. "Anmeldung erforderlich" melden.
---

# Coach Desk einrichten

Coach Desk (in der App „Trainingsplaner“) ist das Trainingsgedächtnis eines Teams: Technikkatalog, Trainingsgruppen, Einheiten mit Agenda, Saisonplanung mit Zielen und Fortschritt je Athlet. Trainer arbeiten in der Web-App, der Assistent liest und plant über den MCP-Server mit. Die App selbst ruft keine KI auf.

Web-App: https://coach-desk-production-7c4fb993.up.railway.app · MCP: `https://coach-desk-production-7c4fb993.up.railway.app/mcp`

## 1. Verbindung prüfen

- `list_teams` aufrufen. Kommen Teams zurück, ist die Verbindung da – weiter mit Schritt 3.
- **Codex (CLI, App, IDE):** Das Plugin bringt den Server `coach-desk` mit. Nach der Installation eine neue Sitzung öffnen. Fehlt die Anmeldung, `codex mcp login coach-desk` ausführen und im Browser anmelden; danach eine neue Sitzung starten. Keinen zusätzlichen Server mit `codex mcp add` anlegen.
- **Claude Code:** `/mcp` öffnen, `coach-desk` wählen → „Authenticate“. Im Browser die E-Mail-Adresse eingeben, den Link aus der Mail im **selben Browser** öffnen und bei „Zugriff erlauben?“ auf **Erlauben** tippen.
- **claude.ai / Claude Desktop:** „Customize“ → „Connectors“ → „+ Add“ → „Add custom connector“, URL `https://coach-desk-production-7c4fb993.up.railway.app/mcp`, Anmeldung (OAuth) stehen lassen, „Connect“.
- Doppelte Tools: einen älteren, von Hand angelegten Eintrag entfernen (`claude mcp remove <name>` bzw. `codex mcp list` prüfen) – nur nach Zustimmung.

## 2. Noch kein Team?

Teams legt man nur in der App an: anmelden, Team anlegen (für Judo gibt es eine Vorlage mit Merkmalen), weitere Trainer einladen. Ein Team kostet 10 € pro Monat, unabhängig von der Zahl der Trainer; Gutscheincodes gibt man im Checkout ein. Danach hier weitermachen.

## 3. Stand ansehen

1. `list_teams` – bei mehreren Teams fragen, um welches es geht. Jede weitere Abfrage braucht diese `teamId`.
2. `get_team_context` – Verein, Philosophie, Hallensituation, Schwerpunkte. Ist er leer, anbieten, ihn in der App unter Einstellungen zu füllen; er macht jede Planung besser.
3. `list_training_groups` – Gruppen mit Trainingszeiten und Trainern.
4. `list_dimensions` – Merkmale wie Altersklasse, Gürtel, Bereich.

Kurz zusammenfassen, was da ist, und nichts erfinden, was fehlt.

## 4. Was der Assistent darf

- Er sieht nur Teams, in denen die Person Mitglied ist, und nur ihre eigenen privaten Katalogeinträge.
- Einheiten und Planelemente, die er anlegt oder ändert, sind **Entwurf vom Assistenten**, bis jemand im Team sie in der App bestätigt.
- Neue Katalogeinträge sind privat; teilen macht die Person selbst.
- Jeder Auftrag lässt sich mit `undo` zurücknehmen. Endgültiges Löschen und Bestätigen gehen nur in der App.
- Namen von Athleten gibt es nur über die Anwesenheit (`get_attendance`) und den Fortschritt; nicht unnötig abrufen.

## 5. Abschluss

Beispielsätze zeigen:
- „Plan mir das Training morgen für die U13, Schwerpunkt Fußwürfe.“
- „Leg Ko-uchi-gari aus der Bewegung im Katalog an.“
- „Trag ein: Mia und Ben waren heute nicht da.“
- „Plan mit mir die nächsten sechs Wochen bis zur Gürtelprüfung.“

Abläufe: `coach-desk-einheit-planen`, `coach-desk-technik-erfassen`, `coach-desk-nach-dem-training`, `coach-desk-makroplan`. Bei Fehlern: `coach-desk-fehler`. Bedienfragen zur App beantwortet `get_help`.
