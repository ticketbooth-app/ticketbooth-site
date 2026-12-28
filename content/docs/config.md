Each project is described by `.ticketbooth/config.json`. `init` writes a complete one, so change only what you need.

## Keys

| Key | What it holds |
| --- | --- |
| `version` | Format version, currently 2 |
| `project` | `key`, `name`, `type`, `stage`, `next`, `notes` |
| `ticketTypes` | Allowed types |
| `hierarchy` | Three lists: epic level, standard level, sub-task level |
| `priorities`, `severities`, `resolutions` | Allowed values |
| `linkTypes` | Allowed relationships |
| `statuses` | Each with a `name` and a `category` |
| `workflows` | Named workflows. See [Workflow](/docs/workflow/) |
| `workflowScheme` | Which workflow each type uses; `*` is the rest |
| `board` | `columns`, each with `name`, `statuses` and an optional `limit` |
| `autoEpic` | Whether an epic's status follows its children |

## The project block

```json
"project": {
  "key": "API",
  "name": "Public API",
  "type": "Service",
  "stage": "Building",
  "next": "Ship rate limits",
  "notes": ""
}
```

`type` is any word you like; projects can be grouped by it. `stage` is Building, Launch prep, Live, Paused or Dropped in the web app.

## Add a ticket type

List it in `ticketTypes` and in exactly one level of `hierarchy`:

```json
"ticketTypes": ["Epic", "Story", "Task", "Bug", "Spike", "Chore", "Sub-task"],
"hierarchy": [["Epic"], ["Story", "Task", "Bug", "Spike", "Chore"], ["Sub-task"]]
```

A new type is shown with the Task icon.

> Keep the built-in types, the Medium priority and the Moderate severity. New tickets and the markdown import use them by name.

## Rules that are checked

- `key` is 1 to 12 capital letters or digits, starting with a letter
- Status names are unique, and each has a category
- Workflows and board columns only name statuses that exist
- Every type is in exactly one hierarchy level
- `workflowScheme` has a `*` entry

A project whose config breaks a rule is skipped with a message saying why. The others keep working.
