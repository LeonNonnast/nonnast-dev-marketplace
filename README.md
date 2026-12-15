# nonnast-dev-marketplace

Plugins für Claude Code und Codex für die Apps von [nonnast.dev](https://nonnast.dev). Jedes App-Plugin verbindet den MCP-Server der App und bringt gemeinsame Skills mit, die zeigen, wie man ihn sinnvoll nutzt.

| Plugin | App | Was es kann |
|---|---|---|
| [`culinari`](plugins/culinari) | [Culinari](https://culinari.nonnast.dev) – Kochassistent mit KI-Koch-Familie | Rezepte sammeln und importieren, Wochenplan, Einkaufsliste, Resteküche, Nährwerte, Schritt-für-Schritt-Kochen |
| [`taskflow`](plugins/taskflow) | [TaskFlow](https://www.task-flow.ai) – Aufgabenverwaltung | Aufgaben aus Mails/Meetings erfassen, Tages- und Wochenüberblick, Projekte planen, Routinen |
| [`instaslides`](plugins/instaslides) | [Instaslides](https://instaslides.io) – animierte HTML-Präsentationen aus YAML | Folien schreiben, prüfen, Vorschau direkt im Chat, Export als eine HTML-Datei |
| [`hippocampus`](plugins/hippocampus) | [Hippocampus](https://hippocampus.nonnast.dev) – Langzeitgedächtnis für KI-Assistenten | Entscheidungen (ADRs), Lösungen und Projektwissen merken und wiederfinden |
| [`design2production`](plugins/design2production) | [Design2Production](https://d2p.nonnast.dev) – digitales Atelier für Schnittmuster | Vorlage aussuchen, Größe wählen, mit Reglern anpassen, auf A4/A3 drucken; Körpermaße bleiben in der App |
| [`coach-desk`](plugins/coach-desk) | [Coach Desk](https://coach-desk-production-7c4fb993.up.railway.app) – Trainingsplaner für Trainer im Leistungs- und Vereinssport | Einheiten aus Teamkontext und Technikkatalog planen, Techniken erfassen, Saisonziele, Anwesenheit und Fortschritt je Athlet |
| [`ankercode`](plugins/ankercode) | [Ankercode](https://ankercode-production-57fe80de.up.railway.app) – deduktives Codieren qualitativer Interviews | Codebuch importieren, begründete Codiervorschläge, Prüfung im Navigator, Übereinstimmung (Kappa); im Abo mit Zugangscode |
| [`ask-me`](plugins/ask-me) | [ask me](https://ask.nonnast.dev) – Rückfragen als Formular im Chat | Fragen mit Grund, Auswahl und Reglern statt Fließtext; Antworten kommen als deine Nachricht zurück; kostenlos, ohne Konto, nichts gespeichert |
| [`nonnast-dev`](plugins/nonnast-dev) | alle Apps | Claude-Code-Sammel-Plugin: installiert alle Plugins auf einmal |

## Codex (CLI, App, IDE)

Marketplace hinzufügen und beispielsweise TaskFlow installieren (aktuelle Codex CLI):

```bash
codex plugin marketplace add https://github.com/LeonNonnast/nonnast-dev-marketplace.git
codex plugin add taskflow@nonnast-dev
```

Die Marketplace-ID bleibt `nonnast-dev`; der Anzeigename für Codex ist **Leon.Nonnast.dev**. In einer Codex-Oberfläche mit „Add plugin marketplace“ dieselbe Repository-URL eintragen, nicht die URL der JSON-Datei.

Weitere Apps einzeln mit `codex plugin add culinari@nonnast-dev` installieren; entsprechend `instaslides`, `hippocampus`, `design2production`, `coach-desk`, `ankercode` oder `ask-me`. Das Claude-Sammel-Plugin wird in Codex nicht angeboten, weil es nur Claude-Abhängigkeiten enthält. Für alle Apps alle acht Installationsbefehle ausführen.

Nach der Installation eine neue Codex-Sitzung öffnen. Die Server kommen aus dem Plugin; keine zusätzlichen Einträge mit `codex mcp add` anlegen. Wenn die Installation noch keine Anmeldung gestartet hat, im Terminal beim gewünschten Server anmelden:

| Plugin | Anmeldung |
|---|---|
| TaskFlow | `codex mcp login taskflow` |
| Culinari | `codex mcp login culinari` |
| Instaslides | `codex mcp login instaslides` |
| Hippocampus | `codex mcp login hippocampus` und `codex mcp login hippocampus-write` |
| Design2Production | `codex mcp login d2p` |
| Coach Desk | `codex mcp login coach-desk` |
| Ankercode | `codex mcp login ankercode` (im Browser den Zugangscode eingeben) |
| ask me | keine Anmeldung nötig |

Danach eine neue Sitzung starten und beispielsweise „Richte TaskFlow ein“ schreiben. Ein Konto und gegebenenfalls eine Freischaltung oder ein Abo bei der jeweiligen App bleiben erforderlich. Interaktive Ansichten hängen vom Codex-Client ab; die Veröffentlichung im Git-Marketplace ist keine Veröffentlichung im öffentlichen ChatGPT-Verzeichnis.

### Codex-Dateien pflegen

Claude-Manifeste und `.mcp.json` bleiben die Quelle. Gemeinsame Skills liegen weiterhin nur einmal unter `plugins/<name>/skills/`. Der Generator erzeugt `.agents/plugins/marketplace.json` und die `.codex-plugin/plugin.json` je App mit Anzeigeinformationen, Skills und vorhandener MCP-Datei. Der Start-Prompt ruft die Einrichtung auf; ein automatisch gestarteter Einrichtungsdialog wird nicht vorausgesetzt:

```bash
node scripts/sync-codex.mjs
node scripts/sync-codex.mjs --check
```

Bei Änderungen die generierten Dateien mit einchecken; die CI prüft auf Abweichungen. Neue App-Plugins benötigen auch Anzeigeinformationen in `scripts/sync-codex.mjs`. Die unterstützten Formate beschreibt [OpenAI](https://developers.openai.com/plugins/build/plugins).

## Claude Code

Alles auf einmal:

```text
/plugin marketplace add LeonNonnast/nonnast-dev-marketplace
/plugin install nonnast-dev@nonnast-dev
```

Oder einzeln: `/plugin install culinari@nonnast-dev` (bzw. `taskflow`, `instaslides`, `hippocampus`, `design2production`, `coach-desk`, `ankercode`, `ask-me`).

Danach `/mcp` öffnen, jeden Server (`culinari`, `taskflow`, `instaslides`, `hippocampus`, `hippocampus-write`, `d2p`, `coach-desk`, `ankercode`) wählen und im Browser anmelden; `ask-me` braucht keine Anmeldung. Die Skills greifen automatisch, z. B. bei „Plan mir die Woche“, „Was steht heute an?“ oder „Merk dir das“.

Hast du einen Server schon vorher mit `claude mcp add` eingetragen, entferne den alten Eintrag (`claude mcp remove culinari`), damit die Tools nicht doppelt erscheinen.

## Culinari in Codex

Culinari enthält ein eigenes Codex-Manifest unter
`plugins/culinari/.codex-plugin/plugin.json`. Es bindet die acht vorhandenen Skills
und dieselbe MCP-Konfiguration wie das Claude-Plugin ein. Die Installation wird
mit Codex CLI 0.168.0 geprüft; OAuth-Anmeldung und authentifizierte Toolaufrufe
sind separat im eigenen Culinari-Konto zu testen.

```bash
codex plugin marketplace add LeonNonnast/nonnast-dev-marketplace
codex plugin add culinari@nonnast-dev
codex mcp login culinari
```

Die ersten beiden Befehle registrieren den GitHub-Marketplace und installieren das
Plugin lokal im aktuellen Benutzerprofil. Sie laden nichts in einen OpenAI-Workspace
hoch und veröffentlichen keine App im öffentlichen Directory. Der letzte Befehl
startet die Anmeldung am Culinari-Konto im Browser; den E-Mail-Link im selben
Browser öffnen und bestätigen. Anschließend einen neuen Codex-Chat öffnen und
„Richte mir Culinari ein“ schreiben.

Mit `codex plugin list --marketplace nonnast-dev --json` lässt sich prüfen, ob das
Plugin installiert und aktiviert ist. Rückgängig machen:

```bash
codex plugin remove culinari@nonnast-dev
codex plugin marketplace remove nonnast-dev
```

### Private Veröffentlichung und Firmenkonto

Dieses öffentliche GitHub-Repository gehört zu `LeonNonnast`. Die Verteilung über
diesen Marketplace braucht keine Einreichung über eine OpenAI-Organisation.
Eine spätere Veröffentlichung im öffentlichen ChatGPT-/Codex-Directory ist ein
separater Vorgang: dafür das verifizierte private OpenAI-Publisherkonto auswählen
und die Organisation vor dem Upload prüfen. Ein aktiver Firmenkontext ist dafür
keine Freigabe. GitHub-Verteilung, lokale Plugin-Installation und öffentliche
OpenAI-Einreichung sind getrennte Schritte.

## Claude (claude.ai, Desktop, Mobile)

Plugins gibt es dort nicht direkt; du kombinierst Connector und Skills:

1. **Connector:** „Customize“ → „Connectors“ → „+ Add“ → „Add custom connector“ und die MCP-URL eintragen:
   - Culinari: `https://culinari.nonnast.dev/mcp`
   - TaskFlow: `https://www.task-flow.ai/mcp`
   - Instaslides: `https://www.instaslides.io/mcp` (Präsentationen erscheinen direkt im Chat)
   - Hippocampus: `https://hippocampus.nonnast.dev/mcp` (Suchen) und `https://hippocampus.nonnast.dev/ingest/mcp` (Merken), zwei Connectors
   - Design2Production: `https://d2p.nonnast.dev/mcp` (Zugang derzeit mit Einladung)
   - Coach Desk: `https://coach-desk-production-7c4fb993.up.railway.app/mcp`
   - Ankercode: `https://ankercode-production-57fe80de.up.railway.app/mcp` (Anmeldung mit dem Zugangscode aus der [Registrierung](https://ankercode-production-57fe80de.up.railway.app/registrieren); Navigator direkt im Chat)
   - ask me: `https://ask.nonnast.dev/mcp` (ohne Konto; Rückfragen erscheinen als Formular im Chat)

   Anmeldung (OAuth) stehen lassen, dann „Connect“. ask me hat keine Anmeldung.
2. **Skills:** Die ZIPs aus dem neuesten [Release](https://github.com/LeonNonnast/nonnast-dev-marketplace/releases) laden – oder selbst bauen mit `scripts/package-skills.sh` – und unter „Customize“ → „Skills“ → „Upload skill“ einzeln hochladen. „Code execution“ muss in den Einstellungen aktiv sein.

## Mitmachen / eigenes Plugin

Die gemeinsamen Projektvorgaben stehen in [AGENTS.md](AGENTS.md).
Der Skill [plugin-aufbau](.agents/skills/plugin-aufbau/SKILL.md) beschreibt das
Erstellen und Pflegen von Claude- und Codex-Plugins mit gemeinsamen Workflow-Skills.
Er liegt unter `.agents/skills/`; Claude nutzt dieselbe Datei über einen Symlink
unter `.claude/skills/`. `CLAUDE.md` importiert die zentralen Vorgaben aus `AGENTS.md`.
Prüfen mit:

```bash
claude plugin validate .
claude plugin validate plugins/culinari
```

## Lizenz

MIT – siehe [LICENSE](LICENSE). Die Apps selbst und ihre Nutzungsbedingungen sind davon nicht berührt.
