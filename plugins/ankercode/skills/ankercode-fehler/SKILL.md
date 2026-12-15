---
name: ankercode-fehler
description: Erklärt Fehlermeldungen und Probleme von Ankercode mit Ursache und Lösung – Anmeldung klappt nicht, Zugangscode ungültig, Abo nicht aktiv, Tools fehlen, Navigator leer, Zitat nicht gefunden oder mehrdeutig, Codebuch veraltet, Dokument abgeschlossen. Verwenden, wenn ein Ankercode-Tool einen Fehler liefert oder die Person sagt "Ankercode geht nicht" oder "der Navigator zeigt nichts".
---

# Ankercode-Fehler beheben

1. Fehlerart (`not_found`, `ambiguous`, `closed`, `stale_codebook`, …) und Meldung aus der Antwort nehmen und in `references/known-errors.md` nachschlagen. Die Meldungen des Servers sind deutsch und nennen meist schon den nächsten Schritt.
2. Ursache in einem Satz erklären, dann den nächsten Schritt anbieten.
3. Nicht in der Liste: Meldung wörtlich zeigen, auf https://ankercode-production-57fe80de.up.railway.app/docs verweisen und anbieten, das Problem mit `feedback_submit` zu melden (ohne Interviewinhalte).

## Schnellcheck Verbindung

- **Codex, Tools fehlen / Anmeldung abgelaufen:** Prüfen, ob `ankercode@nonnast-dev` installiert und aktiviert ist. Neue Sitzung öffnen; bei fehlender Anmeldung `codex mcp login ankercode`. Manuelle Einträge mit `codex mcp list` prüfen und nur nach Zustimmung entfernen. `/mcp` und `claude mcp …` gelten hier nicht.
- **Tools fehlen ganz:** Claude Code → `/mcp`; steht `ankercode` auf „needs authentication“ oder „failed“: „Authenticate“. claude.ai: Connector im Chat einschalten; nach einem Update einmal trennen und neu verbinden.
- **„Der Zugangscode ist nicht gültig“:** Code ohne Leerzeichen kopieren. Wurde er erneuert, gilt nur der neue; alte Anmeldungen sind dann ungültig, neu verbinden.
- **„Das Abo dieses Workspace ist nicht aktiv“ / `subscription_inactive`:** Abo unter https://ankercode-production-57fe80de.up.railway.app/abo prüfen oder neu abschließen; danach neu verbinden.
- **Kein Zugangscode:** Workspace unter https://ankercode-production-57fe80de.up.railway.app/registrieren anlegen (Skill `ankercode-einrichten`).
