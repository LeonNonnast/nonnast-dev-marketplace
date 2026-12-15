---
name: ankercode-einrichten
description: Richtet Ankercode (deduktives Codieren qualitativer Interviews und Dokumente) ein und prüft die Verbindung – Workspace mit Abo anlegen, Zugangscode, Anmeldung, erstes Codebuch. Verwenden, wenn jemand Ankercode zum ersten Mal nutzt, "richte Ankercode ein", "Ankercode verbinden", "wie fange ich an", "Zugangscode" sagt, oder wenn Tools wie codebook_get fehlen.
---

# Ankercode einrichten

Ankercode hilft beim deduktiven Codieren nach Mayring und Kuckartz: Claude schlägt Codierungen nach einem Codebuch vor, die Person entscheidet. Der MCP-Server läuft gehostet unter `https://ankercode-production-57fe80de.up.railway.app/mcp`. Angemeldet wird mit dem **Zugangscode** eines Workspace (beginnt mit `ak_`), nicht mit Passwort oder E-Mail-Link. Ausführliche Anleitung für Menschen und Assistenten: https://ankercode-production-57fe80de.up.railway.app/start (als Text: https://ankercode-production-57fe80de.up.railway.app/start.md).

## 1. Verbindung prüfen

- `codebook_get` aufrufen. Antwortet es (auch mit „Noch kein Codebuch importiert“), ist die Verbindung da – weiter mit Schritt 3.
- **Codex (CLI, App, IDE):** Das Plugin bringt den Server mit. Nach der Installation eine neue Sitzung öffnen. Fehlt die Anmeldung, `codex mcp login ankercode` ausführen und im Browser den Zugangscode eingeben; danach eine neue Sitzung starten. Keinen zusätzlichen Server mit `codex mcp add` anlegen.
- **Claude Code:** Das Plugin trägt den Server `ankercode` ein. Steht er in `/mcp` auf „needs authentication“: dort `ankercode` wählen → „Authenticate“ → im Browser den Zugangscode eingeben.
- **claude.ai / Claude Desktop:** „Customize“ → „Connectors“ → „+ Add“ → „Add custom connector“, Name `Ankercode`, URL `https://ankercode-production-57fe80de.up.railway.app/mcp`, Client-ID und Secret leer lassen, „Connect“, dann den Zugangscode eingeben. Im Chat Ankercode über das Werkzeug-Menü einschalten.
- Doppelte Tools: einen älteren Eintrag (`claude mcp remove ankercode` bzw. per `codex mcp list` prüfen) nach Zustimmung entfernen; das Plugin bringt den Server mit.

## 2. Kein Zugangscode?

Ankercode gibt es im Abo, ohne Free-Plan. Unter https://ankercode-production-57fe80de.up.railway.app/registrieren legt die Person einen Workspace an und bezahlt bei Stripe; den Zugangscode zeigt die Seite danach **genau einmal** – sicher aufbewahren. Hochschulen und Testpersonen bekommen ggf. einen Promo-Code; er wird im Stripe-Bezahlvorgang eingegeben. Kündigen, Zahlungsdaten und einen neuen Code gibt es unter https://ankercode-production-57fe80de.up.railway.app/abo. Den Preis nennt die Registrierungsseite; keinen Preis aus dem Gedächtnis nennen.

## 3. Datenschutz kurz erklären

Bevor das erste Transkript hochgeladen wird, in zwei Sätzen sagen:
- Ankercode speichert Dokumente verschlüsselt und nur, solange daran gearbeitet wird; `document_close` oder 30 Tage ohne Aktivität löschen Text und Schlüssel, Codierungen bleiben.
- Was der Assistent liest, verarbeitet auch dessen Anbieter. Dokumenttitel bleiben erhalten, also keine Namen hineinschreiben. Mehr: https://ankercode-production-57fe80de.up.railway.app/trust

## 4. Abschluss

- Prüfansicht (Absatz-Navigator) gibt es nur in Clients mit MCP Apps, z. B. Claude im Browser oder Desktop. In Claude Code und Codex lässt sich codieren und auswerten, geprüft wird dann in Claude.
- Zwei Beispielsätze zeigen: „Importiere dieses Codebuch und codiere das Interview deduktiv.“ und „Zeig mir den Navigator.“
- Für den Ablauf: Skill `ankercode-codieren`.
