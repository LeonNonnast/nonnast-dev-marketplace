---
name: ankercode-codieren
description: Codiert mit Ankercode ein Interview, Protokoll oder anderes Textdokument deduktiv nach einem Codebuch (Mayring, Kuckartz) – Codebuch importieren, Dokument hochladen, begründete Vorschläge machen, Navigator zur Prüfung öffnen, Übereinstimmung auswerten, Dokument abschließen. Verwenden bei "codiere das Interview", "deduktiv codieren", "Codebuch importieren", "zeig mir den Navigator", "wie gut stimmen KI und ich überein", "Kappa", "Dokument abschließen".
---

# Deduktiv codieren mit Ankercode

Die Hinweise des Servers, der Prompt `deductive_coding` und die Tool-Beschreibungen haben Vorrang vor diesem Skill. IDs (`documentId`, `codebookVersionId`, `codingId`) nur aus Antworten übernehmen, nie ausdenken. **Der Assistent schlägt vor, der Mensch entscheidet:** Annehmen, Verwerfen und Ändern kann nur die Person im Navigator. Nie behaupten, ein Vorschlag sei angenommen.

## Ablauf

1. **Codebuch:** Hat die Person noch keins, `codebook_import` mit YAML oder JSON (Kategorien mit Definition, Ankerbeispielen, Codierregeln, Abgrenzung; Format: https://ankercode-production-57fe80de.up.railway.app/docs#codebuch). Vor jedem Codieren `codebook_get` aufrufen und alles lesen; die zurückgegebene `codebookVersionId` verwenden. Bei mehreren Codebüchern `slug` angeben. Einzelne Codes mit `code_get` nachschlagen.
2. **Dokument:** `document_add` mit dem Text. Er wird in Einheiten §1, §2, … zerlegt (Absätze, Sprecherwechsel wie `I:`, `B1:`). Vorher fragen, ob Namen im Titel stehen; Titel bleiben nach dem Löschen. Vorhandene Dokumente: `documents_list`.
3. **Vorschläge:** `document_get` lesen, dann je klar passender Stelle `coding_suggest`: wörtliches Zitat, Absatz, Begründung mit Bezug auf Definition, Codierregel oder Ankerbeispiel, Prüfung der Abgrenzung, ehrliche Sicherheit. Bei Zweifel nicht codieren. Begründung und Abgrenzung ohne wörtliche Passagen schreiben, sie bleiben nach dem Löschen erhalten.
4. **Zeigen statt einfügen:** Stellen mit `segment_show`, Codebuch mit `codebook_show`, eigene Schrittansichten mit `view_compose` (Bausteine aus `ui_catalog`). Auf Stellen als §n verweisen, keinen Transkripttext in den Chat kopieren.
5. **Prüfen:** `review_open` öffnet den Absatz-Navigator. Dort entscheidet die Person; Taste `?` zeigt die Tastenkürzel. Ohne MCP Apps (Claude Code, Codex) auf Claude im Browser oder Desktop verweisen. Meldet der Navigator die aktuelle Position, sie bei „hier“ oder „diese Stelle“ verwenden.
6. **Auswerten:** `codings_list` für den Stand, `agreement_report` bzw. `report_show` für die Übereinstimmung (Cohens Kappa je Code, nur über geprüfte Einheiten). Grenzen ehrlich nennen, z. B. wenige geprüfte Einheiten.
7. **Abschließen:** Erst wenn die Person sagt, das Dokument sei fertig, `document_close` – es löscht Text und Schlüssel, Codierungen bleiben. Zum Weiterarbeiten danach dieselbe Datei mit `document_add` und `replacesDocumentId` erneut hochladen.

## Feedback

Wünsche oder Probleme mit `feedback_submit` an die Entwicklung schicken – Feedback ist für alle lesbar, also ohne Interviewinhalte.

Fehlermeldungen: Skill `ankercode-fehler`.
