---
name: coach-desk-technik-erfassen
description: Erfasst mit Coach Desk Techniken, Übungen und Spielformen im Technikkatalog des Teams oder ändert vorhandene Einträge – mit Beschreibung, wann einsetzen, wie ausführen und Merkmalen. Verwenden bei "leg die Technik an", "nimm die Übung in den Katalog auf", "Spielform speichern", "ergänze den Katalogeintrag", "was haben wir zu Uchi-mata".
---

# Technik erfassen

## Ablauf

1. **Team klären:** `list_teams`.
2. **Dubletten vermeiden:** `search_catalog` mit dem Namen und Varianten (z. B. „Ko-uchi-gari“, „Kouchi“). Gibt es den Eintrag schon, `get_catalog_item` lesen und anbieten, ihn zu ergänzen statt neu anzulegen.
3. **Merkmale zuordnen:** `list_dimensions` lesen und passende Werte auswählen (z. B. Bereich „Stand“, Gürtel „gelb“). Nur vorhandene Wert-IDs als `valueIds` verwenden; neue Merkmale oder Werte legt das Team in der App an.
4. **Entwurf zeigen:** Titel, `description` (Was ist das?), `whenToUse` (Wann einsetzen?), `howTo` (Wie ausführen?), `notes`, Merkmale. Inhalte aus dem stammen, was der Trainer sagt; Fachliches nur ergänzen, wenn er das möchte, und als Vorschlag kennzeichnen.
5. **Schreiben nach Zustimmung:**
   - Neu: `create_catalog_item`. Standard ist privat (`visibility: "private"`); `"team"` nur, wenn der Trainer ausdrücklich für alle anlegen will.
   - Ändern: `update_catalog_item` mit `itemId`; nicht genannte Felder bleiben.
6. **Abschluss:** Link weitergeben. Private Einträge teilt der Trainer in der App mit dem Team. `undo` nimmt den Auftrag zurück.

## Hinweise

- Ein Eintrag „ist nicht mehr da oder für dich nicht sichtbar“: er liegt im Papierkorb oder ist privat bei jemand anderem.
- Verknüpfungen zwischen Einträgen und Videos/Bilder pflegt man in der App.
