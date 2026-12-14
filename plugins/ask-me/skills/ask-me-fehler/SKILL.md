---
name: ask-me-fehler
description: Erklärt Fehlermeldungen und Probleme von ask me mit Ursache und Lösung – Werkzeuge fehlen, kein Formular im Chat, Fragebogen ungültig oder zu lang, Antworten passen nicht zum Fragebogen, Link geht nicht. Verwenden, wenn ein ask-me-Werkzeug einen Fehler liefert oder die Person sagt "ask me geht nicht" oder "ich sehe kein Formular".
---

# ask me: Fehler beheben

1. Meldung aus der Antwort nehmen und in `references/known-errors.md` nachschlagen.
2. Ursache in einem Satz erklären, dann selbst korrigieren (Fragebogen) oder den nächsten Schritt anbieten (Verbindung).
3. Nicht in der Liste: Meldung wörtlich zeigen und auf https://ask.nonnast.dev/docs verweisen.

## Schnellcheck Verbindung

- **Werkzeuge fehlen, Claude Code:** `/mcp` öffnen; steht `ask-me` auf „failed“, „Reconnect“ wählen. Eine Anmeldung gibt es nicht.
- **Werkzeuge fehlen, Codex:** Prüfen, ob `ask-me@nonnast-dev` installiert und aktiviert ist, und eine neue Sitzung öffnen. `codex mcp login` ist nicht nötig.
- **Werkzeuge fehlen, claude.ai / Desktop:** Connector unter „Einstellungen“ → „Connectors“ prüfen und im Chat unter „+“ → „Connectors“ einschalten.
- **Kein Formular sichtbar:** Der Client zeigt keine MCP Apps (z. B. Claude Code). `ask` mit `delivery: "link"` aufrufen und den Link unverändert weitergeben.
