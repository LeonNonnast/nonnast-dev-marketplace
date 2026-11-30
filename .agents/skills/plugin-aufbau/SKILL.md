---
name: plugin-aufbau
description: Erstellt und pflegt Claude- und Codex-Plugins in nonnast-dev-marketplace mit gemeinsamen Skills, MCP-Konfiguration, Manifesten und Katalogeinträgen. Verwenden bei neuen Plugins, Plugin-Portierungen, Skill-Änderungen, Manifesten, Marketplace-Einträgen und der Vorbereitung eines GitHub-Releases.
---

# Claude- und Codex-Plugins erstellen und pflegen

Lies die [Projektvorgaben](../../../AGENTS.md). Dieser Skill ist die gemeinsame
Anleitung für Claude Code und Codex. Seine Quelle liegt unter `.agents/skills/`;
Claude entdeckt sie zusätzlich über den Symlink unter `.claude/skills/`.

## Ziel und Umfang

Neue App-Plugins für **Claude und Codex** anlegen, sofern die Person keinen
einzelnen Client vorgibt. Bei bestehenden Plugins nur den beauftragten Umfang
ändern. Die vorhandenen Skills und Server wiederverwenden; Hosting,
Authentifizierung, Namen und Zielgruppe beibehalten.

Ein App-Plugin besteht hier normalerweise aus einem Remote-MCP-Server und
mindestens einem Workflow-Skill. Skills-only-Plugins sind möglich. Beim bestehenden
Sammel-Plugin `nonnast-dev` die Claude-Abhängigkeiten erhalten; daraus keine
ungeprüfte Codex-Kompatibilität ableiten.

## Verzeichnisse und gemeinsame Quellen

```text
nonnast-dev-marketplace/
├── AGENTS.md
├── CLAUDE.md                         # importiert @AGENTS.md
├── .agents/skills/plugin-aufbau/SKILL.md
├── .claude/skills/plugin-aufbau       # Symlink zur gemeinsamen Skill-Quelle
├── .claude-plugin/marketplace.json    # Quellkatalog
├── .agents/plugins/marketplace.json   # generierter Codex-Katalog
├── scripts/sync-codex.mjs             # erzeugt Codex-Metadaten
└── plugins/<plugin-name>/
    ├── .claude-plugin/plugin.json    # Claude-Metadaten
    ├── .codex-plugin/plugin.json     # generierte Codex-Metadaten
    ├── .mcp.json                     # gemeinsame MCP-Verbindungen
    ├── README.md
    └── skills/<plugin-name>-<workflow>/
        ├── SKILL.md
        └── references/              # nur bei Bedarf
```

Der Aufbau-Skill unter `.agents/skills/` dient der Arbeit **an diesem Repo**.
Die mit einem Plugin ausgelieferten Skills liegen unter `plugins/<name>/skills/`
und werden gemeinsam von Claude und Codex verwendet. Keine zweiten Kopien derselben
Workflow-Skills pro Client anlegen. In `.claude-plugin/` und `.codex-plugin/`
liegen die jeweiligen Manifeste, die Komponenten bleiben im Plugin-Root.

## Manifeste für beide Clients

Claude-Manifeste, Quellkatalog und `.mcp.json` sind die gepflegten Quellen.
Codex-Manifeste und `.agents/plugins/marketplace.json` werden mit
`node scripts/sync-codex.mjs` erzeugt und eingecheckt, nicht direkt bearbeitet.
Für ein neues App-Plugin zusätzlich die Anzeigeinformationen in der
`presentation`-Tabelle des Generators ergänzen. Er erwartet einen Einrichtungs-Skill,
ein Icon unter `.claude-plugin/icon.png` und mindestens einen Remote-HTTPS-MCP.
Der Einrichtungs-Skill heißt `<plugin>-einrichten`, bei Design2Production
`d2p-einrichten`. Das bestehende Claude-Sammel-Plugin wird für Codex ausgelassen.

Bestehendes Muster: [Culinari](../../../plugins/culinari/).

- **Claude:** `plugins/<name>/.claude-plugin/plugin.json` mit `name`,
  `description`, `version`, `author` sowie passenden vorhandenen Metadaten.
  Claude entdeckt `skills/` und `.mcp.json` im Plugin-Root.
- **Codex:** `plugins/<name>/.codex-plugin/plugin.json` mit denselben
  Identitätsfeldern, `skills: "./skills/"` und `mcpServers: "./.mcp.json"`.
  Der Generator ergänzt die Darstellung unter `interface`: `displayName`, `shortDescription`
  (höchstens 30 Zeichen), `developerName` und eine gültige Codex-Kategorie
  wie `Productivity`, `Developer Tools` oder `Other`.
- Namen, Version, Autor und Server über die Quellen und den Generator konsistent halten.
  Alle Pfade im Codex-Manifest beziehen sich auf den Plugin-Root.
- Claude-spezifische Felder nicht blind ins Codex-Manifest kopieren.
  Beispielsweise steht die Datenschutz-URL dort unter `interface.privacyPolicyURL`.
- Keine App-IDs oder `.app.json`-Bindungen erfinden. Der bestehende Remote-MCP
  wird über seine öffentliche URL verbunden.

Dieses Repo verwendet die kompatiblen Client-Manifeste. Ein portables Paket mit
Root-`plugin.json` und Schema `https://agent-plugins.org/schemas/1.0.0/plugin.schema.json`
ist eine andere Paketvariante; nicht beiläufig parallel hinzufügen. Bei einer
solchen Migration auch `mcp.json` samt Schema und Transport `streamable-http`
verwenden und die Manifest-Priorität beider Clients prüfen.

## MCP-Konfiguration

Gemeinsame `.mcp.json` im Plugin-Root, ohne Geheimnisse:

```json
{
  "mcpServers": {
    "culinari": {
      "type": "http",
      "url": "https://culinari.nonnast.dev/mcp"
    }
  }
}
```

Echte öffentliche Endpunkte und das tatsächliche Auth-Verfahren verwenden.
Anmeldung läuft bei den bestehenden Apps über OAuth im Browser. Keine Tokens,
Keys oder privaten Header einchecken. Bei lokalen Prozessen nur die vom jeweiligen
Client unterstützten Root-Variablen verwenden; `${CLAUDE_PLUGIN_ROOT}` nicht als
clientübergreifend voraussetzen. Lokale Prozesse separat mit beiden Clients prüfen.

## Gemeinsame Skills schreiben

Jeder ausgelieferte Skill braucht YAML-Frontmatter mit einem eindeutigen Namen
`<plugin>-<workflow>` und einer Beschreibung, die Fähigkeit und Auslöser nennt:

```markdown
---
name: culinari-wochenplan
description: Plant mit Culinari Mahlzeiten aus gespeicherten Rezepten und trägt sie in den Wochenplan ein. Verwenden bei Wochenplanung und „plan mir die Abendessen“.
---

Zeitraum klären, bestehenden Plan lesen, eigene Rezepte auswählen und nach
Freigabe eintragen. recipe_id aus tatsächlichen Ergebnissen übernehmen.
```

Anweisungen auf Deutsch formulieren, tatsächliche Tools und Parameter nennen.
IDs und Ergebnisse nie erfinden. Bei Schreibaktionen die Freigabe der Person
beachten. Verbindung und Anmeldung für beide Clients erklären, wenn der Skill
sie behandelt: Claude Code über `/mcp`, Codex über die unterstützte MCP-Anmeldung.
Inhalte und Geschäftsabläufe gemeinsam halten; nur diese Client-Schritte trennen.

Umfangreiche Tarif-, Domänen- oder Fehlerdetails bei Bedarf nach `references/`
auslagern und aus dem Skill verlinken. `references/known-errors.md` mit dem Server
abgleichen. Für reine Skill-Pakete keine nicht vorhandenen MCP-Tools voraussetzen.

## Katalog und Versionierung

In `.claude-plugin/marketplace.json` einen Eintrag je Plugin pflegen: `name`,
`source: "./plugins/<name>"`, Beschreibung und Version. Der Generator erzeugt
`.agents/plugins/marketplace.json` für Codex mit `source.source: "local"`,
`source.path`, Installations-/Authentifizierungsrichtlinie und Kategorie. Beide
Kataloge verwenden `nonnast-dev` als ID; der Codex-Anzeigename ist `Leon.Nonnast.dev`.
Kein `.codex-plugin/marketplace.json` anlegen.

Bei Plugin-Änderungen dieselbe neue Version im Claude-Manifest und Quellkatalog
setzen, danach `node scripts/sync-codex.mjs` ausführen und die generierten Dateien
mit einchecken. Der Generator übernimmt die Version ins Codex-Manifest.
README-Tabelle, Client-Unterstützung und Installationsanleitung pflegen; bei neuen
Apps auch das bestehende Claude-Sammel-Plugin passend ergänzen. Bei einem explizit
auf einen Client beschränkten Auftrag den Generator nicht durch manuelle Änderungen
an seinen Ausgabedateien umgehen, sondern die betroffene Quelle passend erweitern.

## Prüfen und veröffentlichen

1. JSON und YAML parsen, Versionsgleichheit und alle referenzierten Dateien prüfen.
   Den gemeinsamen Aufbau-Skill bei Änderungen mit `quick_validate.py` aus dem
   verfügbaren `skill-creator`-Skill prüfen; falls nicht verfügbar, Frontmatter,
   Namen und relative Links direkt validieren.
2. `node scripts/sync-codex.mjs --check`, `claude plugin validate .` und
   `claude plugin validate plugins/<name>` ausführen. Die CI prüft den Generatorstand.
3. Codex-Änderungen mit temporärem `CODEX_HOME` prüfen: lokalen Marketplace
   registrieren, das betroffene Plugin installieren, Version und Skills ansehen,
   MCP-URL mit `codex mcp get <server> --json` prüfen. Für alle Befehle dasselbe
   temporäre Profil verwenden und danach aufräumen. Keine Tests im Firmenprofil.
   Installation und Konfigurationsprüfung belegen keine erfolgreiche OAuth-Session.
4. Authentifizierte Funktionen nur im passenden eigenen Testkonto ausführen.
   Nicht ausgeführte Tests ausdrücklich kennzeichnen.
5. Vor einem autorisierten Push GitHub-Ziel und private Git-Identität prüfen.
   Kein `--author`-Override. GitHub-Verteilung ist eine andere Aktion als eine
   öffentliche OpenAI-Einreichung; dafür wäre das private verifizierte
   Publisherkonto und ein eigener Einreichungsauftrag erforderlich.

Skill-ZIPs für claude.ai erzeugt das bestehende `scripts/package-skills.sh` aus
`plugins/*/skills/`; der Repo-Aufbau-Skill gehört nicht in diese App-Pakete.
