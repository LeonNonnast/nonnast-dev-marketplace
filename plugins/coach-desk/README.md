# Coach-Desk-Plugin

[Coach Desk](https://coach-desk-production-7c4fb993.up.railway.app) (in der App „Trainingsplaner“) ist das Trainingsgedächtnis eines Teams für Trainer im Leistungs- und Vereinssport: Technikkatalog mit eigenen Merkmalen, Trainingsgruppen, Einheiten mit Agenda, Saison- und Quartalsplanung mit messbaren Zielen und Fortschritt je Athlet. Dieses Plugin bindet den gehosteten MCP-Server ein und bringt Skills mit, damit der Assistent mit dem echten Wissen des Teams plant statt generisch. Die App selbst ruft keine KI auf.

Preis: 10 € pro Team und Monat, unabhängig von der Zahl der Trainer; Gutscheincodes im Checkout.

## Installation

### Claude Code

```text
/plugin marketplace add LeonNonnast/nonnast-dev-marketplace
/plugin install coach-desk@nonnast-dev
```

Danach `/mcp` öffnen, `coach-desk` wählen und „Authenticate“. Im Browser die E-Mail-Adresse eingeben, den Link aus der Mail öffnen und bei „Zugriff erlauben?“ auf **Erlauben** tippen.

### Claude (claude.ai, Desktop)

Connector: „Customize“ → „Connectors“ → „+ Add“ → „Add custom connector“, URL `https://coach-desk-production-7c4fb993.up.railway.app/mcp`, „Connect“. Skills als ZIP hochladen (siehe Haupt-README).

## MCP-Server

| | |
|---|---|
| Name | `coach-desk` |
| URL | `https://coach-desk-production-7c4fb993.up.railway.app/mcp` |
| Transport | Streamable HTTP |
| Anmeldung | OAuth 2.1 über den Magic-Link-Login der App |
| Prompts | `einheit_planen`, `makroplan` |
| Lesen | `list_teams`, `get_team_context`, `list_dimensions`, `search_catalog`, `get_catalog_item`, `list_target_groups`, `list_training_groups`, `list_sessions`, `get_session`, `get_attendance`, `list_plan_item_types`, `list_plan_items`, `get_plan_item`, `get_participant_progress`, `list_recent_changes`, `get_help`, `get_version`, `get_changelog` |
| Schreiben | `create_session`, `update_session_agenda`, `update_session`, `record_attendance`, `create_catalog_item`, `update_catalog_item`, `create_plan_item`, `update_plan_item`, `record_progress`, `undo`, `redo` |
| Feedback | `search_feedback`, `submit_feedback`, `vote_feedback` |

Was der Assistent anlegt oder ändert, ist ein **Entwurf vom Assistenten**, bis jemand im Team ihn in der App bestätigt; neue Katalogeinträge sind privat. Jeder Auftrag lässt sich mit `undo` zurücknehmen. Teams anlegen, bestätigen und endgültig löschen gehen nur in der App.

## Skills

| Skill | Art | Wofür |
|---|---|---|
| `coach-desk-einrichten` | Workflow | Verbindung prüfen, Team wählen, Teamkontext ansehen, erste Schritte |
| `coach-desk-einheit-planen` | Workflow | Einheit aus Teamkontext, letzten Einheiten und Katalog planen oder Agenda ändern |
| `coach-desk-technik-erfassen` | Workflow | Techniken, Übungen und Spielformen im Katalog anlegen oder ergänzen |
| `coach-desk-nach-dem-training` | Workflow | Anwesenheit, Nachbemerkung und Fortschritt zu Zielen eintragen |
| `coach-desk-makroplan` | Workflow | Saison, Phasen, Turniere und Prüfungen mit Zielen planen, Soll-Ist prüfen |
| `coach-desk-fehler` | Troubleshooting | Fehlermeldungen mit Ursache und Lösung |

## Beispiele

- „Plan mir das Training morgen für die U13. Drei fehlen, in drei Wochen ist Prüfung.“
- „Nimm das Randori raus und mach dafür mehr Fallschule.“
- „Leg Ko-uchi-gari aus der Bewegung im Katalog an.“
- „Trag ein: Mia und Ben waren heute nicht da.“
- „Plan mit mir die nächsten sechs Wochen: erst Erwerbstraining, dann Technik.“

## Codex

Installation und OAuth-Anmeldung: [Codex-Anleitung im Marketplace](../../README.md#codex-cli-app-ide). Claude-Code-Befehle wie `/mcp` gelten dort nicht.
