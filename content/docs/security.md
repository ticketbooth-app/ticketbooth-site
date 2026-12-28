## The web app has no login

It is meant for one person on their own machine. Anyone who can use your account can use it.

## What it protects against

Web pages you visit and repositories you did not write are treated as untrusted:

- Listens on `127.0.0.1` only
- Refuses other host names, which blocks DNS rebinding
- Refuses cross-site requests to the data, query and live update routes
- Loads no remote images, so opening a ticket or README calls no other server
- Runs git with repository hooks and monitors turned off
- Does not follow symlinks among ticket files
- Checks project keys, so a config cannot write outside its folder
- Stops long-running queries

## What it does not protect against

- Other people or programs already running as you
- Secrets you write into tickets: they are plain text in your repository
- Exposing the port yourself

> Do not put it behind a public proxy or bind it to another address.

## Ticket text reaches agents

Descriptions and comments are read by agents, and with [channels](/docs/ai-agents/) turned on, new comments are pushed into the session. Treat tickets from a repository you do not trust like any other text in it.

## An agent has your permissions

The MCP server offers no delete tool and records changes as `ai`, but an agent that can run commands can edit files like you can. Review its ticket changes as you review its code.

## Reporting a problem

Use the repository's private vulnerability report, not a public issue.
