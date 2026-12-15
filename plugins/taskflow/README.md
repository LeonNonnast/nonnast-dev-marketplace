# TaskFlow

[TaskFlow](https://www.task-flow.ai) ist eine Aufgabenverwaltung im Browser und direkt im Chat – Liste, Kanban, Eisenhower-Matrix und Kalender, mit Projekten und Workspaces. Dieses Plugin verbindet den TaskFlow-MCP-Server und bringt Skills mit, mit denen der Assistent Aufgaben aus dem Gespräch, aus Mails oder Meetings erfasst, einen Tages- und Wochenüberblick gibt, Projekte mit Unteraufgaben plant, Routinen pflegt und bei Fehlern hilft.

## Was die Tools des Servers können

Der Assistent sieht nur die Tools, die der bei der Anmeldung gewählte Zugriff erlaubt (Lesen, Schreiben, Einstellungen), und nur die freigegebenen Workspaces und Projekte.

- **Lesen:** Aufgaben, Projekte, Workspaces, Tags, Quellen, Status, letzte Änderungen, Papierkorb, Projekt-Instruktionen, Handbuch und Changelog lesen, suchen und zählen.
- **Anlegen und ändern (Schreiben):** Aufgaben und Projekte anlegen, ändern und archivieren, Aufgaben verknüpfen und Verknüpfungen lösen, Aufgaben in ein anderes Projekt verschieben.
- **Löschen:** `delete_task` (mit Schreiben) sowie `delete_project` und `delete_workspace` (mit Einstellungen, nur Owner) verschieben Aufgaben, Projekte und ganze Workspaces samt Inhalt in den Papierkorb. Dort sind sie 30 Tage lang wiederherstellbar (`restore_task`, `restore_project`, `restore_workspace`). Endgültig löschen oder den Papierkorb leeren können die Tools nicht.
- **Einstellungen ändern (Einstellungen):** Projekt-Icon und -Farbe ändern, Projekt-Instruktionen überschreiben (`set_instructions`) und ein Projekt in einen anderen Workspace verschieben. Nach dem Verschieben sehen die Mitglieder des Ziel-Workspace das Projekt; Personen, für die das Projekt einzeln freigegeben ist, behalten ihren Zugriff.

Die Tools **senden nichts** (keine Nachrichten, E-Mails oder Einladungen), **veröffentlichen nichts**, **zahlen nichts** und **ändern keine Freigaben**: Mitglieder, Rollen, Zugangstokens, Verbindungen und Abos werden nur in der TaskFlow-Web-App verwaltet. Tools, die Daten entfernen oder überschreiben, sind als solche gekennzeichnet; die Skills fragen vor jedem Anlegen, Ändern oder Löschen nach.

### In English

The server's tools read, search and count tasks, projects and workspaces; with write access they create and change tasks and projects and link tasks. They **delete** by moving tasks (`delete_task`, write access), projects (`delete_project`) and whole workspaces (`delete_workspace`, settings access, owners only) to the trash, where items can be restored for 30 days; they never delete permanently. With settings access they also change project icon, color and instructions and can move a project to another workspace, which makes it visible to that workspace's members. The tools **never send** messages, email or invitations, **never publish** anything, **never make payments** and **never change who has access** (members, roles, tokens and subscriptions are managed only in the TaskFlow web app).

## Installation

```text
/plugin marketplace add LeonNonnast/nonnast-dev-marketplace
/plugin install taskflow@nonnast-dev
```

Dann `/mcp` → `taskflow` → im Browser mit Microsoft- oder Google-Konto anmelden und auf „Zugriff erlauben?“ den gewünschten Umfang wählen. Codex und claude.ai: siehe [Haupt-README](../../README.md).

## Skills

| Skill | Wofür |
|---|---|
| `taskflow-einrichten` | Verbindung, Zugang, erstes Projekt, geführter Einstieg |
| `taskflow-aufgaben-erfassen` | Aufgaben aus Gespräch, Mails, Meetings erfassen – ohne Dubletten |
| `taskflow-ueberblick` | Heute, überfällig, Woche, Zählungen, Änderungen |
| `taskflow-projekt-planen` | Projekt mit Features, Unteraufgaben, Abhängigkeiten |
| `taskflow-routine` | Wiederkehrende Routinen in den Projekt-Instruktionen anlegen und ausführen |
| `taskflow-fehler` | Fehlermeldungen mit Ursache und Lösung |

## Beispiele

- „Richte mir TaskFlow ein.“
- „Was steht heute an?“
- „Mach Aufgaben aus den Mails von heute Morgen.“
- „Plan das Projekt Website-Relaunch bis Ende Januar.“

## Datenschutz und Hilfe

[Datenschutzerklärung](https://www.task-flow.ai/privacy) · [Einrichtung für Assistenten](https://www.task-flow.ai/start.md)
