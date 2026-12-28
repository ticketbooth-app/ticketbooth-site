Run `ticketbooth --help` for the list. You can run it from anywhere.

## Which projects

| You run | It uses |
| --- | --- |
| `ticketbooth` | Every watched project, from `~/.ticketbooth/projects.yaml` |
| `ticketbooth <dir>...` | Only these folders, watched or not, and opens the app |
| `ticketbooth <command> -C <dir>` | That folder, for any command |

A named folder must have `.ticketbooth/`, at it or above it. Naming it does not add it to the watched list.

Without a named folder, ticket commands act on the watched project around the current folder. Add `--project KEY` to act on another. See [Multiple projects](/docs/multiple-projects/).

## Set up projects

| Command | What it does |
| --- | --- |
| `init [dir] [--key K] [--name N] [--type T]` | Create `.ticketbooth/` and watch the folder |
| `add [dir]` | Watch a folder that already has `.ticketbooth/` |
| `remove [dir]` | Stop watching. Files are kept |
| `projects` | List watched projects and their paths |
| `import [dir] [--from folder]` | Turn markdown checkboxes into tickets |

`dir` defaults to the current folder. Running `init` again on a project keeps its config.

## Read tickets

```sh
ticketbooth list                              # open tickets, up to 50
ticketbooth list --status "In Progress"
ticketbooth list --tag release
ticketbooth list --feature "Offline maps"
ticketbooth list --text download              # title, description or id
ticketbooth list --all --limit 500            # including finished
ticketbooth show TRL-3                        # the ticket file
ticketbooth show TRL-3 --json                 # with blockers and allowed moves
ticketbooth next                              # what to work on
ticketbooth list --json                       # for scripts and agents
```

## Create

```sh
ticketbooth create "Show download size" \
  --type Task --priority High --feature "Offline maps" \
  --tags ui,offline --description "Before the download starts."
```

It prints the new id. To put the ticket in an epic or sprint, use `set` afterwards.

## Change

```sh
ticketbooth move TRL-3 In Review
ticketbooth comment TRL-3 "Ready for a look"
ticketbooth set TRL-3 severity=Major storyPoints=3 sprint=1
ticketbooth set TRL-3 tags=ui,offline assignee=maya dueDate=2026-03-31
ticketbooth set TRL-3 assignee=               # empty clears a field
ticketbooth link TRL-7 "is blocked by" TRL-3
ticketbooth unlink TRL-7 "is blocked by" TRL-3
```

`move` follows the [workflow](/docs/workflow/). `set` accepts the [ticket fields](/docs/tickets/); lists are separated by commas. Quote values that contain spaces: `set TRL-3 "title=New title"`.

## Sprints

```sh
ticketbooth sprint                   # list
ticketbooth sprint create Sprint 5
ticketbooth sprint start 2           # 14 days unless dates are set
ticketbooth sprint complete 2        # unfinished tickets return to the backlog
```

## Query

```sh
ticketbooth query "select id, title from tickets where status = 'Blocked'"
```

Prints JSON, so it pipes into other tools. See [Queries and export](/docs/queries/).

## App and agents

| Command | What it does |
| --- | --- |
| `serve [dir...] [--port N] [--no-open]` | Launch the app. This is the default command |
| `next [--limit N]` | What to work on next |
| `watch [--ignore ai]` | Print each ticket change as it happens |
| `mcp [dir...]` | Start the MCP server on stdio |
| `skill install [dir]` | Install the agent skill, by default in `~/.claude/skills` |
| `--version`, `--help` | Version and help |

## Watch for changes

```sh
ticketbooth watch                 # one line for each change, until stopped
ticketbooth watch --project TRL
ticketbooth watch --ignore ai     # leave out what agents did
ticketbooth watch --json
```

## Exit codes

`0` on success. `1` with a message on standard error when something is refused, so scripts can rely on it.
