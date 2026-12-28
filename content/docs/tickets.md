Each ticket is one YAML file at `.ticketbooth/tickets/<feature>/<KEY>-<number>.yaml`. These files are the source of truth. The database is only a copy of them.

## The folder

```
.ticketbooth/
  config.json              types, statuses, workflow, project details
  sprints.yaml             sprints
  sequence                 highest number used, written after deleting the newest ticket
  tickets/
    offline-maps/
      TRL-1.yaml
      TRL-2.yaml
    trip-log/
      TRL-9.yaml
```

## An example

```yaml
id: TRL-3
type: Story
status: In Progress
priority: Highest
severity: Moderate
reporter: me
assignee: maya
tags:
  - ui
title: Download a map region for offline use
storyPoints: 8
epic: TRL-1
feature: Offline maps
sprint: 1
description: |-
  Pick an area on the map and keep it on the device.

  - [x] Draw a rectangle to choose the region
  - [ ] Show the download size first
links:
  - type: depends on
    id: TRL-4
created: 2026-12-28T15:09:09.711Z
updated: 2026-12-28T15:09:09.751Z
comments:
  - at: 2026-12-28T15:09:09.751Z
    author: maya
    body: Storage is in. Size estimate is in review.
history:
  - at: 2026-12-28T15:09:09.714Z
    author: me
    field: status
    from: To Do
    to: In Progress
```

## Types and hierarchy

| Type | Level | Belongs to | Use it for |
| --- | --- | --- | --- |
| `type:Epic` | Top | Nothing | A large piece of work, such as a feature |
| `type:Story` | Standard | An epic (optional) | Something a user can see or do |
| `type:Task` | Standard | An epic (optional) | Work that needs doing |
| `type:Bug` | Standard | An epic (optional) | Something broken |
| `type:Spike` | Standard | An epic (optional) | Research before deciding |
| `type:Sub-task` | Child | A standard ticket (required) | A step of one ticket |

With `autoEpic` on (the default), an epic's status follows its children: done when all are done, not started when none has started, and in progress otherwise.

A sub-task takes its parent's epic. A ticket with children cannot be moved to a different level, or deleted, until the children are moved or removed.

## Priority and severity

Priority is how soon: `priority:Highest`, `priority:High`, `priority:Medium` (the default), `priority:Low`, `priority:Lowest`.

Severity is how bad: Critical, Major, Moderate (the default) or Minor. The board shows it on bugs.

## Fields

| Field | Meaning |
| --- | --- |
| `title` | One-line summary. Required |
| `type`, `status`, `priority`, `severity` | From the lists in `config.json` |
| `description` | Markdown, including checklists and tables |
| `feature` | Groups tickets; names the folder |
| `epic`, `parent` | The ticket above this one |
| `assignee`, `reporter` | Plain names |
| `tags` | Labels for filtering |
| `components`, `fixVersions` | Lists of words |
| `sprint` | Sprint number |
| `storyPoints` | 0 or more |
| `estimate` | Free text, such as `2d 4h` |
| `startDate`, `dueDate` | `YYYY-MM-DD` |
| `environment` | Free text |
| `resolution`, `resolved` | Set when the ticket is finished; cleared when reopened |
| `links` | [Relationships](/docs/sprints-and-links/) with other tickets |
| `rank` | Order in the backlog, set by dragging |

## Editing by hand

You can edit a file in any editor:

- Keep `id` the same as the file name
- Keep `title` and `status`
- Use values that exist in `config.json`

A file that cannot be read is skipped with a warning, and the rest keep working. Edits by hand are not checked against the workflow and add nothing to the history.

> Prefer the web app, the CLI or MCP for changes. They keep ids unique, enforce the workflow, record history and stop two writers overwriting each other.

Open pages in the app show a hand edit within a few seconds, and a connected agent is told about it.

## Ids

Numbers go up and are never reused. Deleting the newest ticket writes `.ticketbooth/sequence` so its number is not handed out again. Commit that file too.

## Deleting

Delete on the ticket page removes the file and any links pointing to it. There is no delete command in the CLI or over MCP. To keep a record instead, move the ticket to Won't Do.
