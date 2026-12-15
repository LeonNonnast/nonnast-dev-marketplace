---
name: ask-me-einrichten
description: Richtet ask me ein und prüft die Verbindung – Connector für Rückfragen als Formular im Chat, ohne Konto und ohne Anmeldung. Verwenden, wenn jemand ask me zum ersten Mal nutzt, "richte ask me ein", "Fragebogen-Connector verbinden", "stell mir Fragen als Formular" sagt, oder wenn die Werkzeuge ask und ask_schema fehlen.
---

# ask me einrichten

ask me zeigt Rückfragen als ruhiges Formular direkt im Chat: eine Frage je Seite, der Grund dahinter „?“, Übersicht vor dem Absenden. Die Antworten kommen als nächste Nachricht der Person zurück. Der MCP-Server läuft unter `https://ask.nonnast.dev/mcp` (Streamable HTTP). Es gibt **kein Konto und keine Anmeldung**; der Server speichert nichts.

## 1. Verbindung prüfen

- Sind die Werkzeuge `ask` und `ask_schema` da, ist ask me verbunden – weiter mit Schritt 2.
- **Codex (CLI, App, IDE):** Das Plugin bringt den Server `ask-me` mit. Nach der Installation eine neue Sitzung öffnen. Eine Anmeldung mit `codex mcp login` ist nicht nötig. Keinen zusätzlichen Server mit `codex mcp add` anlegen; bei doppelten Tools mit `codex mcp list` nach einem manuellen Eintrag suchen und ihn nur nach Zustimmung entfernen.
- **Claude Code:** Das Plugin trägt den Server `ask-me` ein. In `/mcp` sollte er ohne Anmeldung als verbunden erscheinen. Claude Code zeigt keine Formulare im Chat; `ask` liefert dort einen Link, den die Person im Browser öffnet.
- **claude.ai / Claude Desktop:** Den Connector kann nur die Person anlegen: „Einstellungen“ → „Connectors“ → „Eigenen Connector hinzufügen“, Name `ask me`, Adresse `https://ask.nonnast.dev/mcp`, ohne Client-ID und Secret. Danach im Chat unter „+“ → „Connectors“ einschalten. In Firmenkonten legt das an, wer Claude für das Team verwaltet.
- **Andere Assistenten:** `https://ask.nonnast.dev/mcp` als MCP-Server mit Streamable HTTP eintragen. Ausführliche Anleitung für Assistenten: https://ask.nonnast.dev/start.md
- Doppelte Tools: älteren Eintrag mit `claude mcp remove ask-me` entfernen; das Plugin bringt den Server mit.

## 2. Ausprobieren

Einmal `ask_schema` lesen und dann einen kleinen Fragebogen mit zwei, drei Fragen über `ask` stellen, z. B. zu dem, woran die Person gerade arbeitet. Beispielsätze für die Person:

- „Stell mir deine offenen Fragen mit ask me.“
- „Plan unseren Teamausflug – frag mich vorher, was du wissen musst.“

Wie man gute Fragebögen baut: Skill `ask-me-fragen`.

## 3. Datenschutz in einem Satz

Antworten gehen vom Formular direkt in den Chat und erreichen den Server nie; die Fragen sieht er nur kurz zur Prüfung. Keine Geheimnisse in Fragebögen schreiben. Details für IT und Datenschutz: https://ask.nonnast.dev/vertrauen
