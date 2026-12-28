Ticketbooth keeps a project's tickets in a `.ticketbooth/` folder inside the project. You work with them from the command line, a local web board, or an AI agent.

## Requirements

- Node.js 22.18 or later
- macOS or Linux. Windows has not been tested yet

## Install

```sh
{{install}}
```

Check it:

```sh
ticketbooth --version
```

## Set up a project

Run this in the project's folder. It creates `.ticketbooth/` and adds the folder to the list of watched projects.

```sh
ticketbooth init
```

The project key (used in ids such as `TRL-3`) comes from the folder name. Choose your own with `--key`:

```sh
ticketbooth init --key TRL --name Trailhead --type App
```

A key is 1 to 12 capital letters or digits, starting with a letter. Two watched projects cannot share one.

## Add some tickets

```sh
ticketbooth import
ticketbooth create "Download a map region" --type Story --priority High --feature "Offline maps"
ticketbooth list
```

`import` turns markdown checkboxes into tickets. See [Importing markdown](/docs/import/).

## Open the board

```sh
ticketbooth serve
```

Then open `http://127.0.0.1:4321`.

## Commit the folder

Commit `.ticketbooth/` with your code, so tickets branch and merge with it.

> A teammate who clones the repository runs `ticketbooth add` once to watch it on their machine.
