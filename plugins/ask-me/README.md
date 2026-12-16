# ask-me-Plugin

[ask me](https://ask.nonnast.dev) macht aus den Rückfragen deines KI-Assistenten ein kurzes, ruhiges Formular – direkt im Chat. Eine Frage je Seite, jede mit dem Grund, warum sie zählt; Auswahl antippen, Spannen mit dem Regler wählen, alles noch einmal prüfen, absenden. Die Antworten landen als deine Nachricht im Chat, und dein Assistent arbeitet mit dem, was du wirklich willst.

Kostenlos, kein Konto, keine Anmeldung, keine Inhalte gespeichert. Antworten erreichen den Server nie; die Fragen sieht er kurz zur Prüfung. Der Quellcode ist offen: [LeonNonnast/ask_me](https://github.com/LeonNonnast/ask_me).

## Installation

### Claude Code

```text
/plugin marketplace add LeonNonnast/nonnast-dev-marketplace
/plugin install ask-me@nonnast-dev
```

Keine Anmeldung nötig. Claude Code zeigt keine Formulare im Chat; ask me liefert dort einen Link, den du im Browser öffnest.

### Codex

```bash
codex plugin marketplace add LeonNonnast/nonnast-dev-marketplace
codex plugin add ask-me@nonnast-dev
```

Danach eine neue Sitzung öffnen. `codex mcp login` ist nicht nötig.

### Claude (claude.ai, Desktop)

„Einstellungen“ → „Connectors“ → „Eigenen Connector hinzufügen“, Name `ask me`, Adresse `https://ask.nonnast.dev/mcp`. Skills als ZIP hochladen (siehe Haupt-README). Oder einfach: „Hey Claude, richte mir ask me ein: https://ask.nonnast.dev/start.md“

## MCP-Server

| | |
|---|---|
| URL | `https://ask.nonnast.dev/mcp` |
| Transport | Streamable HTTP, zustandslos |
| Anmeldung | keine |
| Werkzeuge | `ask` (Formular zeigen), `ask_schema` (Aufbau `leno.ask/1`), `ask_check` (Fragebogen prüfen); keines nimmt Antworten an |
| Oberfläche | MCP App `ui://ask-me/wizard.html`; ohne App-Unterstützung ein Link für den Browser |
| Daten | Antworten gehen vom Formular direkt in den Chat und erreichen den Server nie; die Fragen sieht er im Klartext zur Prüfung (kein Zero Knowledge, wer das braucht, betreibt ask me selbst); keine Datenbank, keine Konten, keine Inhalte in Logs. Details: [Vertrauen und Sicherheit](https://ask.nonnast.dev/vertrauen) |

## Skills

| Skill | Art | Wofür |
|---|---|---|
| `ask-me-einrichten` | Workflow | Verbindung prüfen und einrichten, erster Fragebogen |
| `ask-me-fragen` | Workflow | Wann ein Formular hilft, gute Fragen mit Grund, Empfehlung und passender Frageart, Antworten übernehmen |
| `ask-me-fehler` | Troubleshooting | Meldungen der Werkzeuge mit Ursache und Lösung, kein Formular sichtbar |

## Beispiele

- „Stell mir deine offenen Fragen mit ask me.“
- „Plan unseren Teamausflug im Juni – frag mich vorher, was du wissen musst.“
- „Bevor du das Konzept schreibst: Was brauchst du noch von mir?“
