---
name: coach-desk-makroplan
description: Plant mit Coach Desk Saison, Phasen, Turniere und Prüfungen mit Schwerpunkten und messbaren Zielen und prüft Soll-Ist zwischen Plan und tatsächlichem Training. Verwenden bei "Quartalsziel", "Saisonplan", "plan die nächsten sechs Wochen", "bis zur Gürtelprüfung", "Turniervorbereitung", "zahlt unser Training auf die Ziele ein", "was blieb liegen".
---

# Makroplan

Vom Quartalsziel bis zur einzelnen Einheit. Der Server bietet den Prompt `makroplan` (Argumente `teamId`, `trainingGroupId`, optional `wunsch`), der Ziele, Stand und Soll-Ist einer Gruppe bündelt.

## Ablauf

1. **Stand lesen.** `list_teams`, `list_training_groups`, dann `list_plan_items` mit `trainingGroupId` und Zeitraum (`from`, `to`). Für ein bestehendes Element `get_plan_item`: Ziele, Schwerpunkte und Soll-Ist (Minuten je Schwerpunkt, wie oft die Katalogeinträge der Ziele vorkamen; `count 0` = liegengeblieben).
2. **Wunsch klären.** Zeitraum, Häufigkeit, Höhepunkte (Turnier, Prüfung), Schwerpunkte, einzelne Athleten mit eigenen Zielen.
3. **Bausteine wählen.**
   - Typen: `list_plan_item_types` (Saison, Phase, Turnier, Prüfung, Ferien …) liefert `typeId`.
   - Schwerpunkte: Werte von Katalog-Merkmalen aus `list_dimensions` mit Anteil in Prozent (Summe höchstens 100).
   - Ziele: `measure` (`check`, `participation`, `count`, `time`, `measure`, `scale`, `placement`), `target`, optional `baseline`, `unit`, `catalogItemId` (zählt im Soll-Ist).
   - Zuordnung: `assignments` mit `kind` `team`, `group` (mit `id`) oder `participant` (mit `id`).
4. **Vorschlag zeigen** als kurze Zeitleiste mit Phasen, Schwerpunkten und Zielen. Erst nach Zustimmung schreiben.
5. **Schreiben.** `create_plan_item` (Beginn `dateFrom`, Ende `dateTo`, Unterordnung über `parentId`, z. B. Phasen unter der Saison). Ändern mit `update_plan_item`; `goals` ersetzt die Zielliste, bestehende Ziele deshalb mit `id` mitgeben. `moveChildren` verschiebt Untergeordnetes mit.
6. **Abschluss.** Link weitergeben: Planelemente sind Entwürfe, bestätigt wird in der App. Für die einzelnen Einheiten weiter mit `coach-desk-einheit-planen`.

## Regeln

- Nur vorhandene IDs verwenden; Fehlermeldungen nennen das betroffene Feld und welches Tool die gültigen Werte liefert.
- Soll-Ist ehrlich wiedergeben, auch wenn Ziele liegengeblieben sind, und konkrete Bausteine für die nächsten Einheiten vorschlagen.
