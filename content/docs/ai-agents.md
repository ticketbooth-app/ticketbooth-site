Ticketbooth includes an MCP server, so an agent can read and update tickets through the same rules you use.

## Connect

For Claude Code:

```sh
claude mcp add --scope user ticketbooth -- ticketbooth mcp
ticketbooth skill install
```

Any MCP client can run `ticketbooth mcp` over stdio. The skill tells an agent how to work a ticket: read it, move it to In Progress, and mark it Done only once the work is verified.

## Tools

| Tool | What it does |
| --- | --- |
| `list_projects` | Projects with open and total counts, and the current one |
| `get_config` | Types, hierarchy, workflow and board |
| `search_tickets`, `get_ticket` | Find and read tickets |
| `create_ticket`, `update_ticket` | Add and change tickets |
| `link_tickets`, `unlink_tickets` | Manage links |
| `list_sprints`, `create_sprint`, `start_sprint`, `complete_sprint` | Sprints |
| `query` | One read-only SQL `SELECT` |

There is no delete tool. Comments and changes made over MCP are recorded with the author `ai`.

## Things to ask for

- "What should I work on next in this project?"
- "Break this feature into an epic and stories."
- "Move TRL-5 to review and say how you tested it."
