# Culinari-Plugin

## What this plugin does (English)

Culinari is a cooking assistant with an AI chef family. Save recipes or import them from a web page, plan your week, turn the plan into a shopping list, find dishes for leftovers, calculate nutrition facts (BLS 4.0) and cook step by step. The plugin connects the Culinari MCP server (`https://culinari.pro/mcp`, OAuth sign-in) and adds skills for these tasks. Free plan: cook with one Oma of your choice; paid plans add more chefs.

### What the server's tools can do

All tools act only on the signed-in person's own Culinari account.

- **Read:** recipes, meal plan, cooking sessions, chefs, preferences, nutrition facts, subscription status, stored personal data.
- **Create and change:** recipes (including import from a URL the person gives), meal plan entries, cooking sessions, preferences, the chef family, custom chefs and knowledge resources, chef ratings.
- **Delete:** recipes, custom chefs, knowledge resources, chefs in the family, and on explicit request after a confirmation step the whole account (`culinari_konto_loeschen`, alias `delete_my_account`).
- **Publish and change access:** make an own chef public or submit it to the public gallery (`culinari_toggle_chef_visibility`, `culinari_publish_chef_to_family`, Premium). Nothing else is shared with other users.
- **Pay:** no tool pays or changes a plan. `culinari_subscribe_to_tier`, `culinari_change_subscription` and `culinari_manage_subscription` only return a Stripe link; the person confirms there. Cancelling happens in the Stripe customer portal.
- **Send:** no tool sends messages to anyone. Culinari only emails the account owner (sign-in link, confirmation of account deletion).

Persona texts that other users wrote for their chefs are never passed to Claude, only their description.

Docs: https://culinari.pro/docs · Privacy: https://culinari.pro/legal

## Deutsch

[Culinari](https://culinari.pro) ist ein deutschsprachiger Kochassistent mit einer **Koch-Familie** aus KI-Köchen (Omas und Profiköche). Dieses Plugin verbindet den Culinari-MCP-Server und bringt Skills für die typischen Abläufe mit.

## Installation

```text
/plugin marketplace add LeonNonnast/nonnast-dev-marketplace
/plugin install culinari@nonnast-dev
```

Dann `/mcp` → `culinari` → im Browser anmelden: E-Mail eingeben, Link aus der Mail öffnen, „Anmeldung bestätigen“. Das Konto entsteht dabei automatisch; der Einstieg (Free) ist kostenlos.

### Codex

```bash
codex plugin marketplace add LeonNonnast/nonnast-dev-marketplace
codex plugin add culinari@nonnast-dev
codex mcp login culinari
```

Danach einen neuen Codex-Chat öffnen und „Richte mir Culinari ein“ schreiben.
Das Codex-Manifest unter `.codex-plugin/plugin.json` bindet dieselben acht Skills
und die gemeinsame `.mcp.json` ein. Die Installation erfolgt lokal; eine öffentliche
OpenAI-Store-Einreichung ist damit nicht verbunden.

In claude.ai: Custom Connector mit `https://culinari.pro/mcp` anlegen und die Skills als ZIP hochladen (siehe Haupt-README).

## MCP-Server

| | |
|---|---|
| URL | `https://culinari.pro/mcp` |
| Transport | Streamable HTTP |
| Anmeldung | OAuth 2.1 mit dynamischer Client-Registrierung (Magic Link per E-Mail) |
| Anleitung | https://culinari.pro/docs |

## Was die Tools des Servers tun können

Alle Tools wirken nur auf das eigene Culinari-Konto der angemeldeten Person.

- **Lesen:** Rezepte, Wochenplan, Kochsessions, Köche und Galerie, Vorlieben, Nährwerte (BLS 4.0), Abo-Status, gespeicherte persönliche Daten.
- **Anlegen und ändern:** Rezepte (auch Import von einer Webseite), Einträge im Wochenplan, Kochsessions, Vorlieben, Koch-Familie, eigene Köche und Wissens-Ressourcen, Bewertungen.
- **Löschen:** Rezepte, eigene Köche, Wissens-Ressourcen, Köche aus der Familie und auf ausdrücklichen Wunsch (mit Bestätigung) das ganze Konto.
- **Veröffentlichen und Sichtbarkeit ändern:** eigene Köche öffentlich schalten oder zur Aufnahme in die öffentliche Galerie einreichen (Premium).
- **Bezahlen:** keine Zahlung über die Tools. Abo-Abschluss und Abo-Wechsel liefern nur einen Link zu Stripe; dort bestätigt die Person selbst. Die Kündigung läuft über das Stripe-Kundenportal.
- **Senden:** keine Nachrichten an Dritte. Culinari verschickt nur eigene E-Mails an die Person (Anmeldelink, Bestätigung der Kontolöschung).

Persona-Texte, die andere Nutzer für ihre Köche geschrieben haben, gibt der Server nicht an Claude weiter, nur deren Beschreibung.

## Skills

| Skill | Art | Wofür |
|---|---|---|
| `culinari-einrichten` | Workflow | Verbindung, Koch-Familie zusammenstellen, Vorlieben speichern |
| `culinari-wochenplan` | Workflow | Mahlzeiten der Woche planen und eintragen |
| `culinari-einkaufsliste` | Generator | Einkaufsliste aus dem Plan, nach Abteilungen |
| `culinari-restekueche` | Workflow | Gerichte für vorhandene Zutaten |
| `culinari-rezeptarchiv` | Workflow | Rezepte importieren, erfassen, ändern |
| `culinari-kochbegleitung` | Workflow | Schritt-für-Schritt-Kochsession mit einem Koch |
| `culinari-naehrwerte` | Workflow | Nährwerte über BLS 4.0 |
| `culinari-fehler` | Troubleshooting | Fehlermeldungen mit Ursache und Lösung |

## Beispiele

- „Richte mir Culinari ein.“
- „Plan mir die Abendessen für nächste Woche, freitags Pizza.“
- „Mach die Einkaufsliste dazu.“
- „Was kann ich mit Zucchini, Feta und Reis kochen?“
- „Speicher das Rezept: https://…“
- „Lass uns Omas Gulasch kochen.“
- „Wie viele Kalorien hat eine Portion?“
