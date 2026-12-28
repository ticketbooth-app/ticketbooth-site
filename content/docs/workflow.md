Each project has `.ticketbooth/config.json`. It holds the statuses, the workflows and the board columns. Edit it in a text editor or on the project's **Workflow** tab. Every project can work differently.

## Statuses

Every status has a category:

| Category | Meaning | Default statuses |
| --- | --- | --- |
| `todo` | Not started | Backlog, To Do |
| `in_progress` | Being worked on | In Progress, Blocked, In Review |
| `done` | Finished | Done, Won't Do |

Categories drive progress bars, "open" lists, the burndown and blocked badges, so a status of your own behaves correctly once it has one.

```json
"statuses": [
  { "name": "To Do", "category": "todo" },
  { "name": "Building", "category": "in_progress" },
  { "name": "Shipped", "category": "done" }
]
```

## The default workflow

| Transition | From | To |
| --- | --- | --- |
| Move to backlog | To Do, Won't Do | Backlog |
| To do | Backlog, In Progress, Blocked, Done, Won't Do | To Do |
| Start progress | To Do, Blocked, In Review, Done | In Progress |
| Block | In Progress | Blocked |
| Send to review | In Progress | In Review |
| Done | To Do, In Progress, In Review | Done (refused with open children) |
| Won't do | Backlog, To Do, Blocked | Won't Do |

## Transitions

A workflow is a starting status and a list of named moves. A status can only change along one of them.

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
| `resolution` | Resolution to record |
| `assign` | Person to assign |

## Examples

Require an assignee before work starts:

```json
{ "name": "Start", "from": ["To Do"], "to": "In Progress", "requires": ["assignee"] }
```

Send finished work to a tester:

```json
{ "name": "Ready to test", "from": ["In Progress"], "to": "In Review", "assign": "maya" }
```

The simplest board there is:

```json
"transitions": [
  { "name": "To do", "from": "*", "to": "To Do" },
  { "name": "Start", "from": "*", "to": "In Progress" },
  { "name": "Finish", "from": "*", "to": "Done" }
]
```

## Different workflows per type

```json
"workflowScheme": { "*": "software", "Bug": "bugs" }
```

`*` is the workflow for every type not named.

## Board columns

```json
"board": { "columns": [
  { "name": "To Do", "statuses": ["To Do"] },
  { "name": "In Progress", "statuses": ["In Progress", "Blocked"], "limit": 4 },
  { "name": "Done", "statuses": ["Done", "Won't Do"] }
] }
```

A column can hold several statuses; a drop picks the first one the workflow allows. A column over its `limit` is shaded. The Backlog column appears only when it has tickets.

## Agents and the workflow

Agents follow the same rules. `get_ticket` tells them which moves are allowed from where the ticket is, and what each one requires.

## Changing a live workflow

Saving from the web app is refused if existing tickets would be left with a status, type, priority or severity that no longer exists. Move those tickets first:

1. Add the new status, keeping the old one
2. Move tickets across
3. Remove the old status

See [config.json](/docs/config/) for the rest of the file.
