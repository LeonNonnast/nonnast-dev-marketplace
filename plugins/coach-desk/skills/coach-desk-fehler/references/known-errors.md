# Bekannte Fehler von Coach Desk

Abgeglichen mit dem MCP-Server (Version 0.8.0). Die Tools geben fachliche Fehler als Text mit `isError` zurück.

| Meldung | Ursache | Lösung |
|---|---|---|
| `Anmeldung erforderlich.` (HTTP 401, `invalid_token`) | Kein oder abgelaufenes Token, Verbindung in der App getrennt. | Neu verbinden (Claude Code `/mcp`, Codex `codex mcp login coach-desk`, claude.ai Connector). |
| `teamId: Erwartet eine Team-ID; list_teams liefert die Auswahl.` | Keine oder keine gültige Team-ID übergeben. | `list_teams` aufrufen und die ID übernehmen. |
| `Das Team gibt es nicht oder nicht in diesem Team.` | Team unbekannt oder die Person ist kein Mitglied. | `list_teams` zeigt die erreichbaren Teams; Einladung in der App annehmen. |
| `… gibt es nicht oder nicht in diesem Team.` | ID gehört zu einem anderen Team oder ist gelöscht. | IDs nur aus Antworten im selben Team übernehmen und neu laden. |
| `Der Katalogeintrag ist nicht mehr da oder für dich nicht sichtbar.` | Eintrag im Papierkorb oder privat bei jemand anderem. | `search_catalog`; Wiederherstellen geht in der App. |
| `Baustein … gibt es in dieser Agenda nicht; get_session zeigt die IDs.` | Veraltete Baustein-ID. | `get_session` neu lesen. |
| `add: title oder catalogItemId angeben.` | Agenda-Baustein ohne Inhalt. | Titel oder Katalog-ID ergänzen. |
| `valueIds: unbekannte Merkmalswerte; list_dimensions liefert die gültigen.` | Wert-ID erfunden oder aus einem anderen Team. | `list_dimensions` lesen. |
| `targetGroupId: …` / `assignments: unbekannte Trainingsgruppe …` / `values: unbekannter Teilnehmer …` | Unbekannte Zielgruppe, Gruppe oder Teilnehmer. | Mit dem genannten Tool gültige IDs holen. |
| `focus: Die Anteile ergeben mehr als 100 %.` / `focus: Jeder Wert nur einmal.` | Schwerpunkte falsch verteilt. | Anteile anpassen, jeden Wert einmal. |
| `dateTo: Das Ende liegt vor dem Beginn.` | Datum vertauscht. | Daten korrigieren (JJJJ-MM-TT). |
| `parentId: …` (Kreis, sich selbst, unbekannt) | Falsche Unterordnung im Makroplan. | Übergeordnetes Element aus `list_plan_items` wählen. |
| `Für diesen Termin gibt es schon eine Einheit. …` / `Zu diesem Zeitpunkt hat die Gruppe schon eine Einheit.` | Termin belegt. | Vorhandene Einheit mit `list_sessions` finden und dort weiterplanen. |
| `Das Ziel ist nicht mehr aktiv; Werte gibt es nur noch als Historie.` | Ziel gehört zu einem abgelaufenen oder entfernten Planelement. | Aktuelles Ziel mit `get_participant_progress` suchen. |
| `Das lässt sich nicht mehr sauber zurücknehmen, …` | Jemand hat denselben Inhalt inzwischen geändert. | Nichts wurde geändert; Stand mit `get_session` zeigen und gezielt neu ändern. |
| `Es gibt nichts zurückzunehmen.` / `… zu wiederholen.` | Keine eigenen Änderungen dieser Verbindung offen. | `list_recent_changes` zeigt, was es gibt. |
| `Zurücknehmen geht nur für Änderungen dieser Verbindung. …` | Fremde Änderung. | In der App zurücknehmen. |
| `Bestätigen geht nur in der App.` / `Endgültig löschen geht nur in der App.` / `Nur in der App.` | Bewusst der App vorbehalten. | Link geben; die Person erledigt es in der App. |
| `Die Einheit wurde inzwischen in der App bestätigt; lösche sie dort, wenn sie weg soll.` | `undo` einer inzwischen bestätigten Einheit. | In der App löschen. |
