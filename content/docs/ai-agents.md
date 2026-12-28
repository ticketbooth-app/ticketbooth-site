Ticketbooth includes an MCP server, so an AI agent can read and update tickets through the same rules you use: the workflow applies to it too.

## Connect Claude Code

```sh
claude mcp add --scope user ticketbooth -- ticketbooth mcp
ticketbooth skill install
```

Start a new session and ask "what is left to do in this project?".

## Other MCP clients

Any client that runs a stdio server works. Most accept this:

```json
{
  "mcpServers": {
    "ticketbooth": { "command": "ticketbooth", "args": ["mcp"] }
  }
}
```

To limit an agent to one project, add its folder: `["mcp", "/full/path/to/project"]`.

## The skill

`ticketbooth skill install` copies a short instruction file that tells an agent how to work a ticket: find it, read it, move it to In Progress, and mark it Done only once the work is verified, with a comment saying how. Install it elsewhere with `ticketbooth skill install <folder>`.

## Tools

| Tool | What it does | Main inputs |
| --- | --- | --- |
| `list_projects` | Projects with open and total counts, and the current one | |
| `get_config` | Types, hierarchy, workflow and board | `project` |
| `search_tickets` | Find tickets | `project`, `status`, `type`, `feature`, `tag`, `text`, `open`, `sprint`, `assignee`, `limit` |
| `get_ticket` | One ticket with comments and links | `id` |
| `create_ticket` | Add a ticket | `project`, `title`, and any field |
| `update_ticket` | Change fields or status, or comment | `id` |
| `link_tickets`, `unlink_tickets` | Manage links | `id`, `type`, `target` |
| `list_sprints`, `create_sprint` | Plan | `project` |
| `start_sprint`, `complete_sprint` | Run | `project`, `id` |
| `query` | One read-only SQL `SELECT` | `sql` |

There is no delete tool. Changes and comments made over MCP are recorded with the author `ai`.

## Things to ask for

- "What should I work on next in this project?"
- "Break this feature into an epic and stories with acceptance criteria."
- "Start TRL-5. When the tests pass, move it to review and say how you checked."
- "What is blocked across all my projects?"
- "Plan a two-week sprint from the highest priority tickets."

## Working well with agents

- Put acceptance criteria in the description, as a checklist
- Ask for a comment on every status change
- Add a transition rule that [requires a comment](/docs/workflow/) before review
- Review ticket changes in the pull request with the code
