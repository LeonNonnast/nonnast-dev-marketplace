---
name: ask-me-fragen
description: Stellt mit ask me Rückfragen als Formular im Chat statt als Fließtext – Fragebogen leno.ask/1 bauen (Auswahl, Mehrfachauswahl, Regler für Spannen, Ja/Nein, Freitext, eigene Antwort, Notiz, Bedingungen), anzeigen und die Antworten übernehmen. Verwenden, wenn mehr als drei Fragen offen sind, Entscheidungen Hintergrund brauchen, bei "frag mich vorher", "stell mir deine Fragen mit ask me", "Fragebogen", oder wenn eine Aufgabe ohne Klärung nur geraten wäre.
---

# Rückfragen mit ask me

Der Aufbau des Fragebogens steht im Werkzeug `ask_schema` (Quelle: `leno.ask/1`). Diese Skill sagt, **wann** und **wie gut** gefragt wird; bei Abweichungen gilt `ask_schema`.

## Wann ask, wann Text

- `ask`, wenn mehr als drei Fragen offen sind, Freitext neben Auswahl gebraucht wird, Fragen von früheren Antworten abhängen oder die Person Hintergrund zum Entscheiden braucht.
- Eine einzelne kurze Rückfrage bleibt im Text.
- Nicht fragen, was sich selbst nachlesen lässt (Code, Dokumente, frühere Antworten).

## Ablauf

1. **Einmal `ask_schema` lesen**, bevor der erste Fragebogen entsteht.
2. **Fragebogen bauen:** kurzer `title`, in `intro.summary` zwei, drei Sätze, worum es geht. Lieber mehrere kurze Schritte als ein langer.
3. **Jede Frage braucht `context.why`** – den Grund in einem Satz. Hintergrund zum Entscheiden in `context.summaries`, nicht im Fragetext. Fachbegriffe ins `glossary`.
4. **Passende Art wählen:** `single`/`multi` mit Optionen, `range` für Spannen (Budget, Dauer) mit `unit`, `scale` für Bewertungen, `confirm` für Ja/Nein, `line`/`text` für Freitext. `allow_other` für „Andere Antwort“, `allow_note` für eine Notiz, `show_if` für Folgefragen.
5. **Empfehlen, wo du es weißt:** `recommended: true` an der Option und die Folge in `consequence`.
6. Bei Unsicherheit vorab mit `ask_check` prüfen. Fehler nennen die Fundstelle, z. B. `steps[0].questions[1].context.why`.
7. **`ask` aufrufen und warten.** Die Antworten kommen als nächste Nachricht der Person (`leno.ask.answers/1`). Die Fragen nicht noch einmal im Text stellen.
8. **Antworten übernehmen:** `label` ist der Text für Menschen, `value` der Wert. `status: "cancelled"` heißt, die Person hat abgebrochen – nachfragen, ob und wie es weitergehen soll. Fehlende bedingte Fragen wurden nicht gezeigt.

## Kein Formular sichtbar

Sagt die Person, dass kein Formular erscheint (z. B. in Claude Code), `ask` erneut mit `delivery: "link"` aufrufen und den Link **vollständig und unverändert** weitergeben. Die Person beantwortet die Fragen im Browser und fügt einen Antwortblock in den Chat ein. Die Seite hat ihn schon geprüft und beschriftet; nur die Prüfsumme in seiner Kopfzeile mit der aus dem `ask`-Ergebnis vergleichen. Antworten nie an ask me zurückschicken.

## Grenzen

Höchstens 50 Schritte und 200 Fragen. Keine Passwörter, Schlüssel oder andere Geheimnisse in Fragebögen. Fehler: Skill `ask-me-fehler`.
