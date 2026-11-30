# nonnast-dev-marketplace

Öffentlicher Plugin-Marketplace für Claude Code und Codex für die Apps von nonnast.dev. Jedes App-Plugin = Remote-MCP-Server + gemeinsame Skills, die zeigen, wie man ihn nutzt.

- Konvention, Skill-Aufbau und Checkliste: Skill `plugin-aufbau` (`.claude/skills/plugin-aufbau/SKILL.md`) – vor jeder Änderung an einem Plugin lesen.
- Plugins: `plugins/culinari` (https://culinari.nonnast.dev/mcp), `plugins/taskflow` (https://www.task-flow.ai/mcp), `plugins/instaslides` (https://www.instaslides.io/mcp), `plugins/hippocampus` (https://hippocampus.nonnast.dev/mcp + `/ingest/mcp`), `plugins/design2production` (https://d2p.nonnast.dev/mcp).
- Sammel-Plugin `plugins/nonnast-dev`: keine eigenen Skills/Server, nur `dependencies` auf alle Plugins. Neues Plugin → dort und in der Tabelle der README ergänzen.
- Quellcode der MCP-Server liegt in eigenen Repos; Tool-Namen und Fehlermeldungen in den Skills müssen zum Server passen. Bei Server-Änderungen die Skills (`references/known-errors.md`) nachziehen.

## Regeln

- Öffentliches Repo: keine Tokens, Keys, internen Hosts (z. B. Railway-Domains) oder privaten E-Mail-Adressen.
- Skills auf Deutsch (die Apps sind deutschsprachig); Skill-Namen mit Plugin-Präfix.
- Version in `plugins/<name>/.claude-plugin/plugin.json` und `.claude-plugin/marketplace.json` gemeinsam hochzählen.
- Codex-Dateien werden mit `node scripts/sync-codex.mjs` aus den Claude-Quellen erzeugt und eingecheckt. Nicht direkt bearbeiten. Vor jedem Commit `node scripts/sync-codex.mjs --check` ausführen. Das abhängigkeitenbasierte Sammel-Plugin bleibt Claude-spezifisch.
- Bei Verbindungs- oder Fehlerhilfe die Codex-Schritte getrennt von Claude Code beschreiben; bestehende Skills und Serverdefinitionen wiederverwenden.
- Vor jedem Commit: `claude plugin validate .` und `claude plugin validate plugins/<name>`.
- Skill-ZIPs für claude.ai: `scripts/package-skills.sh` (Ausgabe in `dist/`, nicht eingecheckt).
- Commits mit der privaten Git-Identität (kein `--author`-Override).
