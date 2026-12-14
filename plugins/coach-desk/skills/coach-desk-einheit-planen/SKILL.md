---
name: coach-desk-einheit-planen
description: Plant mit Coach Desk eine Trainingseinheit aus dem echten Wissen des Teams – Teamkontext, Trainingsgruppe, letzte Einheiten und Technikkatalog – und legt sie als Entwurf an oder ändert die Agenda. Verwenden bei "plan mir das Training", "Einheit für Montag", "Training morgen für die U13", "nimm das Randori raus", "mehr Fallschule", "Agenda ändern".
---

# Einheit planen

Ziel: eine Einheit, die an die letzten Einheiten anknüpft, Bausteine aus dem Katalog nutzt und in die verfügbare Zeit passt. Der Server bietet dafür auch den Prompt `einheit_planen` (Argumente `teamId`, optional `sessionId`, `wunsch`), der den Kontext bündelt.

## Ablauf

1. **Team und Gruppe klären.** `list_teams`, dann `list_training_groups`. Nur nachfragen, was fehlt (Gruppe, Tag, Wunsch).
2. **Termin finden.** `list_sessions` mit `trainingGroupId` und ggf. `from`. Einträge mit `id = null` sind Termine aus den Trainingszeiten ohne Einheit; vorhandene Einheiten mit `get_session` öffnen.
3. **Kontext lesen.** `get_team_context`; bei einer vorhandenen Einheit liefert `get_session` die zuletzt in der Gruppe trainierten Inhalte. Wenn es um Saisonziele geht, `list_plan_items` mit `trainingGroupId` und dem Datum lesen.
4. **Katalog durchsuchen.** `search_catalog` mit Suchbegriff `q` und bei Bedarf `valueIds` aus `list_dimensions` (z. B. Altersklasse). Bausteine mit `catalogItemId` statt Freitext planen; Freitext (`title`) nur, wenn nichts passt.
5. **Vorschlag zeigen.** Agenda mit Minuten je Baustein, Summe gegen Dauer der Einheit, ein Satz, warum der Plan so aussieht. Erst nach Zustimmung schreiben.
6. **Schreiben.**
   - Neue Einheit: `create_session` mit `teamId`, `trainingGroupId`, `date` (JJJJ-MM-TT), `start` (HH:MM), `durationMin`, `focus`, `blocks` (je `catalogItemId` oder `title`, `durationMin`, `note`). Agenda einer früheren Einheit übernehmen: `copyFromSessionId`.
   - Vorhandene Einheit: `update_session_agenda` mit `operations` (`add`, `update`, `remove`, `move`); Baustein-IDs aus `get_session`. Schwerpunkt, Zeit oder Status: `update_session`.
7. **Abschließen.** Link aus der Antwort weitergeben und sagen: Die Einheit ist ein **Entwurf vom Assistenten**, bestätigt wird in der App. Mit „mach das rückgängig“ nimmt `undo` den letzten Auftrag zurück.

## Regeln

- IDs nur aus Tool-Antworten übernehmen, nie raten.
- Eine bestätigte Einheit wird durch eine Änderung wieder zum Entwurf – vorher darauf hinweisen.
- „Für diesen Termin gibt es schon eine Einheit“: die vorhandene öffnen und dort weiterplanen statt neu anlegen.
- Fehlende Teilnehmer oder Prüfungstermine, die der Trainer nennt, in den Plan einbeziehen (z. B. weniger Partnerübungen), aber keine Namen abfragen, wenn es nicht nötig ist.
