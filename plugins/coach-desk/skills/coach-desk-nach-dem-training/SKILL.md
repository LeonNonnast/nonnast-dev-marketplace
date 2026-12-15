---
name: coach-desk-nach-dem-training
description: Trägt mit Coach Desk nach dem Training Anwesenheit, Nachbemerkung, Status und Fortschritt der Athleten zu ihren Zielen ein. Verwenden bei "trag ein, wer da war", "Mia und Ben fehlten", "Training ist durch", "Notiz zur Einheit", "Fortschritt eintragen", "Ben hat jetzt 12 Liegestütze", "Prüfung bestanden".
---

# Nach dem Training eintragen

## 1. Einheit finden

`list_teams`, dann `list_sessions` mit `trainingGroupId` und `from` (Standard heute; für gestern das Datum setzen). Bei mehreren Treffern nachfragen.

## 2. Anwesenheit

1. `get_attendance` mit `sessionId` liefert die Teilnehmer der Gruppe mit IDs. Die Liste enthält Namen; nur dafür verwenden.
2. Namen aus der Nachricht des Trainers den IDs zuordnen. Bei Unklarheit (zwei „Ben“) nachfragen.
3. `record_attendance` mit `entries` (`participantId`, `present`). Nur abgeben, was der Trainer genannt hat; „alle anderen waren da“ nur, wenn er es so sagt.

## 3. Einheit abschließen

`update_session` mit `status: "done"` und bei Bedarf `note` (Nachbemerkung, z. B. „Randori zu lang, nächste Woche mehr Fallschule“). Abgesagt: `status: "cancelled"`.

## 4. Fortschritt zu Zielen

1. Ziele finden: `get_participant_progress` mit `trainingGroupId` (Ziel-Matrix) oder mit `participantId` (Ziele eines Athleten). Alternativ aus `list_plan_items`.
2. Messart beachten: `value` bei Anzahl, Zeit, Maß, Skala (Stufe ab 1) und Platzierung; `achieved` bei Abhaken und Teilnahme.
3. `record_progress` mit `goalId`, `values` (je `participantId`, `value` oder `achieved`, optional `note`), optional `at` und `sessionId`. Einträge sind als vom Assistenten erfasst gekennzeichnet.

## Abschluss

Kurz zusammenfassen, was eingetragen wurde, Link zur Einheit geben. Falsch eingetragen: `list_recent_changes` und `undo`.
