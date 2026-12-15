# nonnast-dev-marketplace

Öffentlicher Marketplace für **Claude- und Codex-Plugins** der Apps von nonnast.dev.
Die Plugins verbinden Remote-MCP-Server und liefern Skills für deren Nutzung.
Alle acht App-Plugins haben Claude- und Codex-Manifeste. Neue App-Plugins werden
für beide Clients angelegt, sofern die Aufgabe keinen einzelnen Client vorgibt.

## Verbindlicher Einstieg

Vor Änderungen an Plugins, Skills, Manifesten oder dem Katalog den gemeinsamen
Skill [plugin-aufbau](.agents/skills/plugin-aufbau/SKILL.md) lesen. Er beschreibt
den Aufbau, Claude-/Codex-Manifeste, MCP-Konfiguration, Versionierung und Prüfungen.
Den Skill unter `.agents/skills/plugin-aufbau/SKILL.md` pflegen. Der Pfad
`.claude/skills/plugin-aufbau` ist ein Symlink dorthin, damit Claude denselben Skill
entdeckt. `CLAUDE.md` importiert diese `AGENTS.md` für Claude Code.

## Projektkontext

- Plugins: `plugins/culinari`, `plugins/taskflow`, `plugins/instaslides`,
  `plugins/hippocampus`, `plugins/design2production`, `plugins/coach-desk`,
  `plugins/ankercode`, `plugins/ask-me`.
- `plugins/nonnast-dev` ist das bestehende Claude-Sammel-Plugin mit Abhängigkeiten.
  Neue Plugins im Katalog und in der README-Tabelle ergänzen; das Sammel-Plugin
  passend nachziehen. Codex-Unterstützung des Sammel-Plugins separat prüfen.
- Quellen: `.claude-plugin/marketplace.json`, die Claude-Manifeste und `.mcp.json`.
  `node scripts/sync-codex.mjs` erzeugt daraus die Codex-Manifeste und den Katalog
  `.agents/plugins/marketplace.json`. Neue App-Anzeigeinformationen im Generator
  ergänzen. Generierte Dateien einchecken und nicht von Hand bearbeiten.
- Der Quellcode der MCP-Server liegt in eigenen Repos. Tool-Namen und Fehlermeldungen
  der Skills mit dem tatsächlichen Server abgleichen; bekannte Fehler unter
  `references/known-errors.md` nachziehen.

## Regeln

- Öffentliches Repo: keine Tokens, Keys, internen Hosts oder privaten Kontaktdaten.
- Skills auf Deutsch; ausgelieferte Skill-Namen mit Plugin-Präfix.
- Plugin-Versionen im Claude-Manifest und Quellkatalog gemeinsam hochzählen, dann
  Codex-Dateien neu erzeugen. Reine Änderungen an diesen Repo-Vorgaben ändern keine
  Plugin-Versionen. Bei Verbindungshilfe beide Client-Schritte berücksichtigen.
- Vor jedem Commit `node scripts/sync-codex.mjs --check` ausführen. Außerdem
  `claude plugin validate .` und für geänderte Plugins
  `claude plugin validate plugins/<name>` ausführen. Codex-Manifeständerungen in
  einem temporären `CODEX_HOME` prüfen, siehe Aufbau-Skill.
- Skill-ZIPs für claude.ai: `scripts/package-skills.sh`; Ausgabe in `dist/`.
- Private Git-Identität verwenden, keinen `--author`-Override. GitHub-Ziel ist
  `LeonNonnast/nonnast-dev-marketplace`. Im Firmenkontext keine privaten Plugins
  installieren oder über eine Firmenorganisation bei OpenAI einreichen.
