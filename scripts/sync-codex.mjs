#!/usr/bin/env node
// Generate Codex metadata from the existing Claude plugin sources.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const check = process.argv.includes('--check');
const catalog = JSON.parse(await readFile(path.join(root, '.claude-plugin/marketplace.json'), 'utf8'));
const presentation = {
  culinari: ['Culinari', 'Kochen mit deiner KI-Familie', 'Other', [
    'Richte mir Culinari ein.',
    'Plane meine Abendessen für nächste Woche.',
    'Hilf mir beim Kochen meines gespeicherten Rezepts.',
  ]],
  taskflow: ['TaskFlow', 'Aufgaben und Projekte planen'],
  instaslides: ['Instaslides', 'Präsentationen erstellen'],
  hippocampus: ['Hippocampus', 'Projektwissen merken'],
  design2production: ['Design2Production', 'Schnittmuster gestalten'],
  'coach-desk': ['Coach Desk', 'Training im Team planen', 'Productivity', [
    'Richte Coach Desk ein.',
    'Plan mir das nächste Training meiner Gruppe.',
    'Trag ein, wer heute beim Training war.',
  ]],
  ankercode: ['Ankercode', 'Interviews deduktiv codieren'],
  'ask-me': ['ask me', 'Rückfragen als Formular', 'Productivity', [
    'Richte mir ask me ein.',
    'Stell mir deine offenen Fragen mit ask me.',
  ]],
};
// Server ohne Anmeldung: keine OAuth-Abfrage bei der Installation.
const withoutLogin = new Set(['ask-me']);
const plugins = [];
let stale = false;

async function output(relative, value) {
  const target = path.join(root, relative);
  const expected = JSON.stringify(value, null, 2) + '\n';
  if (check) {
    const actual = await readFile(target, 'utf8').catch(error => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (actual !== expected) {
      console.error(`Nicht aktuell: ${relative}`);
      stale = true;
    }
  } else {
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, expected);
  }
}

for (const entry of catalog.plugins) {
  const directory = path.resolve(root, entry.source);
  if (!directory.startsWith(root) || directory === root) throw new Error(`Ungültiger Plugin-Pfad: ${entry.source}`);
  const manifest = JSON.parse(await readFile(path.join(directory, '.claude-plugin/plugin.json'), 'utf8'));
  // Claude resolves this dependency-only bundle. Do not offer an empty plugin in Codex.
  if (manifest.dependencies?.length) {
    if (manifest.name !== 'nonnast-dev') throw new Error(`Codex-Abhängigkeiten ungeklärt: ${manifest.name}`);
    continue;
  }
  if (manifest.name !== entry.name || manifest.version !== entry.version) throw new Error(`Name/Version abweichend: ${entry.name}`);
  const [displayName, shortDescription, category = 'Productivity', defaultPrompt = `Richte ${displayName} ein und zeige mir die ersten Schritte.`] = presentation[entry.name] ?? [];
  if (!displayName || shortDescription.length > 30) throw new Error(`Anzeigeinformationen fehlen: ${entry.name}`);
  const mcp = JSON.parse(await readFile(path.join(directory, '.mcp.json'), 'utf8'));
  if (!Object.keys(mcp.mcpServers ?? {}).length) throw new Error(`MCP fehlt: ${entry.name}`);
  for (const server of Object.values(mcp.mcpServers)) {
    if (server.type !== 'http' || new URL(server.url).protocol !== 'https:') throw new Error(`Remote-HTTPS-MCP erwartet: ${entry.name}`);
  }
  const setup = entry.name === 'design2production' ? 'd2p-einrichten' : `${entry.name}-einrichten`;
  await readFile(path.join(directory, 'skills', setup, 'SKILL.md'), 'utf8');
  await readFile(path.join(directory, '.claude-plugin/icon.png'));
  const { name, description, version, author, homepage, repository, license, keywords } = manifest;
  await output(`plugins/${name}/.codex-plugin/plugin.json`, {
    name, description, version, author, homepage, repository, license, keywords,
    skills: './skills/',
    mcpServers: './.mcp.json',
    interface: {
      displayName, shortDescription, longDescription: description,
      developerName: author.name, category, capabilities: ['Read', 'Write'],
      websiteURL: homepage,
      ...(manifest.privacyPolicyUrl ? { privacyPolicyURL: manifest.privacyPolicyUrl } : {}),
      logo: './.claude-plugin/icon.png', composerIcon: './.claude-plugin/icon.png',
      defaultPrompt,
    },
  });
  plugins.push({
    name, source: { source: 'local', path: entry.source },
    policy: { installation: 'AVAILABLE', authentication: withoutLogin.has(name) ? 'ON_USE' : 'ON_INSTALL' },
    category,
  });
}

await output('.agents/plugins/marketplace.json', {
  name: catalog.name,
  interface: { displayName: 'Leon.Nonnast.dev' },
  plugins,
});
if (stale) {
  console.error('Mit node scripts/sync-codex.mjs neu erzeugen.');
  process.exitCode = 1;
} else {
  console.log(`Codex: ${plugins.length} Plugins ${check ? 'geprüft' : 'erzeugt'}.`);
}
