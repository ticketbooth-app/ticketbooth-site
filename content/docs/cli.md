Run `ticketbooth --help` for the list. Commands act on the project around the current folder; add `--project KEY` to act on another.

## Projects

| Command | What it does |
| --- | --- |
| `init [dir] [--key --name --type]` | Set up a project and watch it |
| `add [dir]` | Watch a folder that already has `.ticketbooth/` |
| `remove [dir]` | Stop watching. Files are kept |
| `projects` | List watched projects |
| `import [dir] [--from folder]` | Turn markdown checkboxes into tickets |

## Tickets

| Command | What it does |
| --- | --- |
| `list` | Open tickets. Filters: `--status`, `--tag`, `--feature`, `--text`, `--all`, `--limit` |
| `show <ID>` | Print the ticket file |
| `create <title>` | Options: `--type`, `--feature`, `--priority`, `--tags a,b`, `--description` |
| `move <ID> <status>` | Change status, following the workflow |
| `set <ID> field=value ...` | Change fields |
| `comment <ID> <text>` | Add a comment |
| `link <ID> "<relationship>" <ID>` | Link two tickets |
| `unlink <ID> "<relationship>" <ID>` | Remove a link |

```sh
ticketbooth set TRL-3 severity=Major storyPoints=3 sprint=1 tags=ui,offline
ticketbooth move TRL-3 In Review
ticketbooth link TRL-7 "is blocked by" TRL-3
```

## Sprints

```sh
ticketbooth sprint                 # list
ticketbooth sprint create Sprint 5
ticketbooth sprint start 2         # 14 days unless dates are set
ticketbooth sprint complete 2      # unfinished tickets return to the backlog
```

## Query, serve and agents

| Command | What it does |
| --- | --- |
| `query "<select ...>"` | SQL over every project, printed as JSON |
| `serve [--port N]` | Start the web app |
| `mcp` | Start the MCP server on stdio |
| `skill install [dir]` | Install the agent skill, by default in `~/.claude/skills` |
| `--version` | Print the version |
