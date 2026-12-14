---
name: coach-desk-fehler
description: Erklärt Fehlermeldungen und Probleme von Coach Desk (Trainingsplaner) mit Ursache und Lösung – Anmeldung erforderlich, Tools fehlen, Team nicht gefunden, unbekannte IDs, Termin schon belegt, Zurücknehmen geht nicht, Bestätigen nur in der App. Verwenden, wenn ein Coach-Desk-Tool einen Fehler liefert oder die Person sagt "Coach Desk geht nicht" oder "der Trainingsplaner macht nicht mit".
---

# Coach-Desk-Fehler beheben

1. Die Meldung aus der Antwort nehmen. Die Tools liefern verständliche deutsche Sätze; viele nennen das Feld und das Tool mit den gültigen Werten (z. B. „valueIds: unbekannte Merkmalswerte; list_dimensions liefert die gültigen.“).
2. In `references/known-errors.md` nachschlagen, Ursache in einem Satz erklären und den nächsten Schritt anbieten oder selbst ausführen (z. B. gültige IDs neu laden).
3. Nicht in der Liste: Meldung wörtlich zeigen, `get_help` mit einem passenden Suchbegriff aufrufen und auf die Hilfe in der App verweisen.

## Schnellcheck Verbindung

- **Codex, Tools fehlen / Anmeldung abgelaufen:** Prüfen, ob `coach-desk@nonnast-dev` installiert und aktiviert ist. Neue Sitzung öffnen; bei fehlender Anmeldung `codex mcp login coach-desk`. Manuelle MCP-Einträge mit `codex mcp list` prüfen und nur nach Zustimmung entfernen.
- **Claude Code, Tools fehlen:** `/mcp` → `coach-desk` → „Authenticate“ und im Browser anmelden.
- **claude.ai:** Connector unter „Customize“ → „Connectors“ neu verbinden.
- **„Anmeldung erforderlich.“ / 401:** Anmeldung abgelaufen oder in der App unter Mein Konto → Verbundene Assistenten getrennt („Auf allen Geräten abmelden“ trennt ebenfalls). Neu verbinden.
- **Kein Anmeldelink:** Spam-Ordner prüfen; den Link im selben Browser öffnen, in dem die Anmeldung begonnen wurde. Ein Link gilt nur einmal.
