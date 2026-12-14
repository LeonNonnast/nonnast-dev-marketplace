# Bekannte Fehler von Ankercode

| Fehlerart / Meldung | Ursache | Lösung |
|---|---|---|
| „Der Zugangscode ist nicht gültig.“ | Code falsch kopiert oder inzwischen erneuert. | Code ohne Leerzeichen eingeben; nach einer Erneuerung nur den neuen Code nutzen und neu verbinden. |
| „Das Abo dieses Workspace ist nicht aktiv“, `subscription_inactive` (403) | Abo gekündigt, abgelaufen oder Zahlung offen. | Unter `/abo` mit dem Zugangscode das Kundenportal öffnen; danach neu verbinden. |
| `not_found` „Noch kein Codebuch importiert“ | Im Workspace gibt es noch kein Codebuch. | `codebook_import` mit YAML oder JSON. |
| `ambiguous` „Mehrere Codebücher vorhanden“ | Mehr als ein Codebuch im Workspace. | `slug` aus der Meldung angeben. |
| `stale_codebook` „codebookVersionId ist veraltet“ | Das Codebuch wurde neu importiert. | `codebook_get` erneut aufrufen und die neue `codebookVersionId` verwenden. |
| `not_found` „Code … gibt es in dieser Codebuch-Version nicht“ | Code-Schlüssel falsch oder aus einer anderen Version. | Schlüssel aus `codebook_get` übernehmen. |
| `ambiguous` „Das Zitat kommt mehrfach vor“ | Dasselbe Zitat steht in mehreren Absätzen. | `paragraph` angeben oder länger zitieren. |
| `invalid` „Das Zitat reicht über eine Absatzgrenze“ | Ein Vorschlag umfasst mehrere Einheiten. | Pro Absatz einzeln codieren. |
| `not_found` „Das Zitat steht nicht wörtlich …“ | Zitat nicht wörtlich übernommen. | Genau so zitieren, wie es in `document_get` steht. |
| `invalid` „Begründung oder Abgrenzung wiederholt das Transkript wörtlich“ / „Die Notiz enthält eine längere Passage“ | Diese Felder bleiben nach dem Löschen erhalten. | Auf Definition, Codierregel oder Ankerbeispiel verweisen statt zu zitieren. |
| `closed` „Das Dokument ist abgeschlossen, der Text ist gelöscht“ | `document_close` oder 30 Tage ohne Aktivität. | Dieselbe Datei mit `document_add` und `replacesDocumentId` erneut hochladen. |
| `too_large` „Text zu lang“ | Dokument über 400.000 Zeichen. | Dokument aufteilen und einzeln hochladen. |
| `invalid` „Der Text ist leer“ | Kein Text übergeben. | Inhalt der Datei mitschicken. |
| `conflict` „Der Vorschlag ist bereits entschieden“ | Die Person hat im Navigator schon entschieden. | `codings_list` lesen; nichts erneut entscheiden. |
| `invalid_view` | Ansicht aus `view_compose` ungültig (Komponente, Kind, §-Angabe, Code). | Meldung lesen, mit `ui_catalog` abgleichen und korrigieren. |
| `contains_transcript` | Feedback enthält eine Passage aus einem Transkript. | Feedback ohne Interviewinhalte formulieren; es ist für alle lesbar. |
| `rate_limited` | Zu viel Feedback in kurzer Zeit. | Später erneut senden. |
| Navigator bleibt leer | Prüfansicht abgelaufen (gilt zwei Stunden, nur für ein Dokument) oder Client ohne MCP Apps. | `review_open` erneut aufrufen; in Claude Code oder Codex Claude im Browser oder Desktop nutzen. |
