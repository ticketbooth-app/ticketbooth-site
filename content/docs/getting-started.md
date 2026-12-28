Ticketbooth is a command-line tool that launches the Ticketbooth app. It keeps a project's tickets in a `.ticketbooth/` folder inside the project, and you work with them from a local web board, the command line, or an AI agent.

It is free and open source under the MIT license. There is nothing to sign up for.

## Requirements

- Node.js 22.18 or later (`node --version`)
- macOS or Linux. Windows has not been tested yet
- git is optional, and needed only to share tickets

## Install

```sh
{{install}}
```

Check that it worked:

```sh
ticketbooth --version
ticketbooth --help
```

If the shell cannot find `ticketbooth`, make sure npm's global `bin` folder is on your `PATH`. `npm prefix -g` prints the folder that contains it.

## Connect your agent

```sh
claude mcp add --scope user ticketbooth -- ticketbooth mcp
ticketbooth skill install
```

Then ask it to "set up ticketbooth here and plan the PRD as tickets". Any MCP client can run `ticketbooth mcp`; see [AI agents](/docs/ai-agents/). Everything below can also be done by hand.

## Set up your first project

Go to the project's folder and run `init`:

```sh
cd ~/code/my-app
ticketbooth init
```

This does two things:

1. Creates `.ticketbooth/` with a `config.json` and an empty `tickets/` folder
2. Adds the folder to `~/.ticketbooth/projects.yaml`, the list of projects you watch

The project key, used in ids such as `API-12`, comes from the folder name. Choose your own with `--key`:

```sh
ticketbooth init --key TRL --name Trailhead --type App
```

A key is 1 to 12 capital letters or digits, starting with a letter. Two watched projects cannot share one. Changing it later means renaming every ticket, so choose it now.

## Add some tickets

If you already keep checklists in markdown, start from those:

```sh
ticketbooth import
```

See [Importing markdown](/docs/import/) for what it reads. Or create tickets one at a time:

```sh
ticketbooth create "Offline maps" --type Epic --feature "Offline maps"
ticketbooth create "Download a map region" --type Story --priority High --feature "Offline maps"
ticketbooth list
```

## Launch the app

```sh
ticketbooth
```

It starts on `http://127.0.0.1:4321` and opens in your browser. Leave the terminal running; press `Ctrl C` to stop.

## Watch your agent work

Keep the app open while an agent works. Cards move as it changes their status, and you can answer with a comment on the ticket, which the agent [hears about](/docs/ai-agents/).

## Move your first ticket

Drag a card to **In Progress** on the board, or:

```sh
ticketbooth move TRL-2 In Progress
```

## Commit the folder

```sh
git add .ticketbooth
git commit -m "Add tickets"
```

Tickets now branch, merge and get reviewed with your code.

## Next steps

- [Tickets and files](/docs/tickets/): what a ticket holds
- [Multiple projects](/docs/multiple-projects/): one board for all your work
- [AI agents and MCP](/docs/ai-agents/): let an agent work the tickets
- [Workflow](/docs/workflow/): make the statuses match how you work

## Uninstall

```sh
npm uninstall -g @ticketbooth-app/ticketbooth
```

Your projects keep their `.ticketbooth/` folders. Delete `~/.ticketbooth` to remove the watched list, settings and database.
