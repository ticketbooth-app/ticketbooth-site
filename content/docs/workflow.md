Each project has `.ticketbooth/config.json`. It holds the ticket types, statuses, priorities, workflows and board columns. Edit it in a text editor or on the project's Workflow tab.

## Statuses

Every status has a category, `todo`, `in_progress` or `done`. Categories drive progress, "open" lists and blocked badges.

The default statuses are Backlog, To Do, In Progress, Blocked, In Review, Done and Won't Do.

## Transitions

A workflow is a starting status and a list of named transitions.

```json
"workflows": {
  "software": {
    "initial": "To Do",
    "transitions": [
      { "name": "Start progress", "from": ["To Do", "Blocked"], "to": "In Progress" },
      { "name": "Send to review", "from": ["In Progress"], "to": "In Review", "requires": ["comment"] },
      { "name": "Done", "from": ["In Review"], "to": "Done", "blockIfOpenChildren": true },
      { "name": "Won't do", "from": "*", "to": "Won't Do", "resolution": "Won't Do" }
    ]
  }
}
```

| Rule | Meaning |
| --- | --- |
| `from: "*"` | Allowed from any status |
| `requires` | Fields that must be filled, or `"comment"` |
| `blockIfOpenChildren` | Refused while a child ticket is unfinished |
| `resolution` | Resolution to set |
| `assign` | Person to assign |

## Different workflows per type

```json
"workflowScheme": { "*": "software", "Bug": "bugs" }
```

## Board columns

```json
"board": { "columns": [
  { "name": "In Progress", "statuses": ["In Progress", "Blocked"], "limit": 4 }
] }
```

A column over its `limit` is shaded.

> Saving from the web app refuses a change that would leave existing tickets with a status, type, priority or severity that no longer exists.
