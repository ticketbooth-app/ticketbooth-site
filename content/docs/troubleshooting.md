## Messages

| Message | What to do |
| --- | --- |
| `... is not being watched` | Run `ticketbooth add` in that folder |
| `No .ticketbooth folder at or above ...` | Run `ticketbooth init` there, or name the right folder |
| `Key ... is already used by ...` | Change `project.key` in one `config.json`, then rename its ticket files and ids |
| `Missing --project` | You are outside a project: add `--project KEY` or `-C <dir>` |
| `The workflow does not allow A → B` | The message lists where you can go. Change [the workflow](/docs/workflow/) if the rule is wrong |
| `"Done" is blocked: N child ticket(s) still open` | Finish or move the sub-tasks |
| `"..." needs a comment` | The transition requires one |
| `... has child ticket(s)` | Move or delete the children first |
| `Unknown field "..."` | Check the [field names](/docs/tickets/) |
| `Another process is still writing to ...` | Wait and retry. A lock left by a crash clears after 30 seconds |
| `The query was stopped` | Narrow the query |
| `The web app is not built` | Installed from source: run `pnpm build` in the ticketbooth folder |

## A project is missing

- Run `ticketbooth projects`. A moved folder drops off: `remove` the old path and `add` the new one
- Read the warnings any command prints. A broken `config.json` is skipped, with the reason

## A ticket is missing

The file may be invalid: check that `id` matches the file name and that `title` and `status` are there. The warning names the file.

## The database looks wrong

It is a cache. Delete `~/.ticketbooth/ticketbooth.db` and it is rebuilt.

## The port is in use

`ticketbooth` moves to the next free port unless you asked for one:

```sh
ticketbooth --port 5000
```

## The browser does not open

Copy the address printed in the terminal. The browser opens only when the command runs in an interactive terminal.

## The agent does not see the tools

Restart the agent's session after adding the server. Check that `ticketbooth --version` works in the same shell.

## Still stuck

Open an issue with the output of `ticketbooth --version`, `node --version`, your operating system and the message you saw. Remove anything private first.
