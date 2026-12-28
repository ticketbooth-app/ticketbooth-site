Each ticket is one YAML file at `.ticketbooth/tickets/<feature>/<KEY>-<number>.yaml`. These files are the source of truth.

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
```

Comments and a change history are kept in the same file.

## Types and hierarchy

| Type | Level | Belongs to |
| --- | --- | --- |
| `type:Epic` | Top | Nothing |
| `type:Story` | Standard | An epic (optional) |
| `type:Task` | Standard | An epic (optional) |
| `type:Bug` | Standard | An epic (optional) |
| `type:Spike` | Standard | An epic (optional) |
| `type:Sub-task` | Child | A standard ticket (required) |

With `autoEpic` on (the default), an epic's status follows its children: all done, all not started, or in progress.

## Priority and severity

Priorities are `priority:Highest`, `priority:High`, `priority:Medium`, `priority:Low` and `priority:Lowest`. Severities are Critical, Major, Moderate and Minor.

## Fields

`title`, `type`, `status`, `priority`, `severity`, `assignee`, `reporter`, `tags`, `components`, `fixVersions`, `description`, `feature`, `epic`, `parent`, `sprint`, `storyPoints`, `estimate`, `startDate`, `dueDate`, `environment`, `resolution`, `links`.

Dates are written `YYYY-MM-DD`. Descriptions and comments are Markdown.

## Editing by hand

You can edit a file in any editor. Keep `id` the same as the file name, and keep `title` and `status`. A file that cannot be read is skipped with a warning, and the rest keep working.

> Prefer the CLI, the web app or MCP for changes. They keep ids unique, enforce the workflow and record history.

## Ids

Numbers go up and are never reused. Deleting the newest ticket writes `.ticketbooth/sequence` so its number is not handed out again. Commit that file too.
