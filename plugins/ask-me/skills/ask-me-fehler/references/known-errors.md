# Bekannte Fehler von ask me

Abgeglichen mit `internal/mcp/tools.go` in [LeonNonnast/ask_me](https://github.com/LeonNonnast/ask_me).

| Meldung | Ursache | Lösung |
|---|---|---|
| `questionnaire fehlt.` | `ask`, `ask_check` oder `ask_check_answers` ohne Fragebogen aufgerufen. | Fragebogen als Objekt (oder JSON-Text) unter `questionnaire` mitgeben; Aufbau in `ask_schema`. |
| `Der Fragebogen ist ungültig (n Befunde) …` | Pflichtfelder fehlen oder passen nicht, z. B. `context.why`, doppelte `id`, zu wenige Optionen, `show_if` auf eine spätere Frage. | Jede Fundstelle korrigieren und erneut aufrufen; im Zweifel vorher `ask_check`. |
| `Der Fragebogen ist zu groß (… Byte, höchstens …)` | Fragebogen überschreitet die Größengrenze. | Kürzen: lange Hintergrundtexte zusammenfassen, auf mehrere Fragebögen aufteilen. |
| `Der Fragebogen ist zu lang: höchstens 50 Schritte und 200 Fragen.` | Zu viele Schritte oder Fragen. | Auf das Nötige kürzen oder in Runden fragen. |
| `Link nicht erzeugt: …` | Der Fragebogen ließ sich nicht in den Link packen. | Fragebogen kürzen und erneut versuchen; sonst Meldung zeigen. |
| `answers fehlt.` | `ask_check_answers` ohne Antworten. | Den eingefügten Antwortblock unter `answers` mitgeben. |
| `Die Antworten passen nicht zum Fragebogen: …` | Antworten gehören zu einem anderen oder geänderten Fragebogen, oder Pflichtfragen fehlen. | Genau den Fragebogen übergeben, mit dem `ask` aufgerufen wurde; sonst die Person bitten, das Formular erneut auszufüllen. |
| `unbekanntes Werkzeug …` | Falscher Werkzeugname. | Nur `ask`, `ask_schema`, `ask_check`, `ask_check_answers` verwenden. |
| HTTP 429 | Zu viele Anfragen in kurzer Zeit (Ratenlimit ohne Konto). | Eine Minute warten und erneut versuchen. |
| Kein Formular im Chat | Client zeigt keine MCP Apps. | `ask` mit `delivery: "link"`; Antworten danach mit `ask_check_answers` prüfen. |
