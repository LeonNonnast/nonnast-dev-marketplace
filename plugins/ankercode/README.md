# Ankercode-Plugin

[Ankercode](https://ankercode-production-57fe80de.up.railway.app) hilft beim deduktiven Codieren qualitativer Interviews und anderer Textdokumente nach Mayring und Kuckartz. Claude schlägt Codierungen nach einem Codebuch vor, mit wörtlichem Zitat und Begründung; die forschende Person prüft sie Absatz für Absatz im Navigator und entscheidet. Dieses Plugin bindet den gehosteten MCP-Server ein und bringt Skills für den Ablauf mit.

Transkripte liegen verschlüsselt und nur, solange daran gearbeitet wird; danach werden Text und Schlüssel mit Löschnachweis entfernt, die Codierungen bleiben. Details: [Trust-Seite](https://ankercode-production-57fe80de.up.railway.app/trust).

## Zugang

Ankercode gibt es im Abo (4,99 € im Monat, kein Free-Plan; der aktuelle Preis steht auf der Registrierungsseite). Unter [/registrieren](https://ankercode-production-57fe80de.up.railway.app/registrieren) einen Workspace anlegen und bei Stripe bezahlen; danach erscheint einmalig der **Zugangscode** (`ak_…`). Hochschulen erhalten auf Anfrage einen Promo-Code, der im Bezahlvorgang eingelöst wird. Kündigen und Zahlungsdaten: [/abo](https://ankercode-production-57fe80de.up.railway.app/abo).

## Installation

### Claude Code

```text
/plugin marketplace add LeonNonnast/nonnast-dev-marketplace
/plugin install ankercode@nonnast-dev
```

Danach `/mcp` öffnen, `ankercode` wählen, „Authenticate“ und im Browser den Zugangscode eingeben. Claude Code zeigt keine MCP Apps; geprüft wird im Navigator in Claude im Browser oder Desktop.

### Claude (claude.ai, Desktop)

Connector: „Customize“ → „Connectors“ → „+ Add“ → „Add custom connector“, URL `https://ankercode-production-57fe80de.up.railway.app/mcp`, Client-ID und Secret leer lassen, „Connect“, Zugangscode eingeben. Skills als ZIP hochladen (siehe Haupt-README).

Ausführliche Anleitung für Menschen und Assistenten: https://ankercode-production-57fe80de.up.railway.app/start

## MCP-Server

| | |
|---|---|
| URL | `https://ankercode-production-57fe80de.up.railway.app/mcp` |
| Transport | Streamable HTTP |
| Anmeldung | OAuth 2.1 mit dynamischer Client-Registrierung und PKCE; auf der Anmeldeseite den Zugangscode des Workspace eingeben |
| Wichtige Tools | `codebook_import`, `codebook_get`, `document_add`, `document_get`, `coding_suggest`, `review_open`, `agreement_report`, `document_close` |
| Prompt | `deductive_coding` führt Schritt für Schritt durch einen Codierdurchgang |
| Prüfen | Annehmen, Verwerfen und Ändern geht nur im Navigator (MCP App), nicht durch den Assistenten |

## Skills

| Skill | Art | Wofür |
|---|---|---|
| `ankercode-einrichten` | Workflow | Zugang und Anmeldung prüfen, Abo und Zugangscode, Datenschutz kurz erklären |
| `ankercode-codieren` | Workflow | Codebuch importieren, Dokument hochladen, begründete Vorschläge, Navigator, Übereinstimmung, Abschluss |
| `ankercode-fehler` | Troubleshooting | Meldungen des Servers mit Ursache und Lösung |

## Beispiele

- „Importiere dieses Codebuch und codiere das Interview deduktiv.“
- „Zeig mir den Navigator.“
- „Wie gut stimmen meine Entscheidungen mit deinen Vorschlägen überein?“

## Codex

Installation und OAuth-Anmeldung: [Codex-Anleitung im Marketplace](../../README.md#codex-cli-app-ide). Claude-Code-Befehle wie `/mcp` gelten dort nicht.
