Ticketbooth is built for agents first. An agent can set up a project, find the next task, read the ticket and its specs, move it through your workflow and say what it did. The board is where you watch and steer. The workflow applies to agents exactly as it does to you.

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

## The loop

1. `next_tickets`: what to do, best first. Started work comes first, then the active sprint, then priority. Blocked, in-review and finished tickets and epics are left out
2. `get_ticket`: the ticket, with links, what blocks it, its sub-tasks and the status moves allowed from here
3. `list_documents` and `read_document`: the [specs](/docs/specs/) behind it
4. `update_ticket`: move to In Progress, then to Done or In Review with a comment saying how it was checked

The server sends these instructions to the agent when it connects, so it works without the skill.

## Tools

| Tool | What it does | Main inputs |
| --- | --- | --- |
| `init_project` | Set up and watch a folder, optionally importing checklists | `dir`, `key`, `import` |
| `next_tickets` | What to work on | `project`, `limit` |
| `get_ticket` | One ticket with everything around it | `id` |
| `update_ticket` | Change fields or status, or comment | `id` |
| `create_ticket` | Add a ticket | `title`, and any field |
| `search_tickets` | Find tickets | `project`, `status`, `type`, `feature`, `tag`, `text`, `open`, `sprint`, `assignee`, `limit` |
| `list_documents` | The project's PRD, architecture, UI spec and other documents | `project` |
| `read_document` | One document's text, in parts if long | `path`, `offset` |
| `link_tickets`, `unlink_tickets` | Manage links | `id`, `type`, `target` |
| `list_sprints`, `create_sprint` | Plan | `project` |
| `start_sprint`, `complete_sprint` | Run | `project`, `id` |
| `list_projects` | Projects with open and total counts, and the current one | |
| `get_config` | Types, hierarchy, workflow and board | `project` |
| `query` | One read-only SQL `SELECT` | `sql` |
| `wait_for_changes` | Wait for someone else to change a ticket | `timeoutSeconds` |

`project` defaults to the project of the folder the agent works in.

## Hearing about your changes

When you move a ticket or comment on the board while an agent works, it finds out. So does it for changes from another agent, an editor or `git pull`. Its own changes are not reported back.

| Way | How it works | Needs |
| --- | --- | --- |
| With the next reply | Every tool reply ends with what others changed since the last call | Nothing |
| Waiting | `wait_for_changes` returns as soon as something changes | The agent to call it |
| Watching | `ticketbooth watch --ignore ai` prints one line per change | An agent that can run a background command |
| Push | The change arrives in the session by itself, even when the agent is idle | Claude Code channels |

The first works with every MCP client. An idle agent makes no calls, so to reach it use one of the others.

### Push with Claude Code channels

[Channels](https://code.claude.com/docs/en/channels) are a research preview in Claude Code. Start the session with:

```sh
claude --dangerously-load-development-channels server:ticketbooth
```

Claude Code asks you to confirm, because a channel puts text into the session by itself. Team and Enterprise organizations have to enable channels first. Without the flag, pushed events are ignored and the other three ways still work.

> Ticket comments are sent to the agent as written, including ones that arrive with `git pull`. Turn push on only for repositories whose contributors you trust.

## Safe for an agent to use

- A misspelled or unknown field is refused, so nothing is silently lost
- A status move the workflow does not allow is refused, with the allowed ones listed
- Read-only tools are marked as such, so a client can approve them without asking
- There is no delete tool
- Changes and comments are recorded with the author `ai`

## Without MCP

```sh
ticketbooth next --json
ticketbooth show TRL-3 --json
ticketbooth move TRL-3 "In Progress"
```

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
