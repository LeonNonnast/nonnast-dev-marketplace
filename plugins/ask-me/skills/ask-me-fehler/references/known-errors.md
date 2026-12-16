# Bekannte Fehler von ask me

Abgeglichen mit `internal/mcp/tools.go` in [LeonNonnast/ask_me](https://github.com/LeonNonnast/ask_me).

| Meldung | Ursache | Lösung |
|---|---|---|
| `questionnaire fehlt.` | `ask` oder `ask_check` ohne Fragebogen aufgerufen. | Fragebogen als Objekt (oder JSON-Text) unter `questionnaire` mitgeben; Aufbau in `ask_schema`. |
| `Der Fragebogen ist ungültig (n Befunde) …` | Pflichtfelder fehlen oder passen nicht, z. B. `context.why`, doppelte `id`, zu wenige Optionen, `show_if` auf eine spätere Frage. | Jede Fundstelle korrigieren und erneut aufrufen; im Zweifel vorher `ask_check`. |
| `Der Fragebogen ist zu groß (… Byte, höchstens …)` | Fragebogen überschreitet die Größengrenze. | Kürzen: lange Hintergrundtexte zusammenfassen, auf mehrere Fragebögen aufteilen. |
| `Der Fragebogen ist zu lang: höchstens 50 Schritte und 200 Fragen.` | Zu viele Schritte oder Fragen. | Auf das Nötige kürzen oder in Runden fragen. |
| `Link nicht erzeugt: …` | Der Fragebogen ließ sich nicht in den Link packen. | Fragebogen kürzen und erneut versuchen; sonst Meldung zeigen. |
| `unbekanntes Werkzeug …` | Falscher Werkzeugname, oder das entfernte `ask_check_answers`. | Nur `ask`, `ask_schema`, `ask_check` verwenden. Antworten prüft die Seite selbst; nur die Prüfsumme im Antwortblock mit der aus `ask` vergleichen. |
| HTTP 429 | Zu viele Anfragen in kurzer Zeit (Ratenlimit ohne Konto). | Eine Minute warten und erneut versuchen. |
| Kein Formular im Chat | Client zeigt keine MCP Apps. | `ask` mit `delivery: "link"`; die Prüfsumme im eingefügten Antwortblock mit der aus `ask` vergleichen. |
