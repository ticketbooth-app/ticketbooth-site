## The web app has no login

It is meant for one person on their own machine. Anyone who can use your account can use it.

It protects you from web pages and untrusted repositories:

- Listens on `127.0.0.1` only
- Refuses other host names, which blocks DNS rebinding
- Refuses cross-site requests to the data and query routes
- Loads no remote images, so opening a ticket or README calls no other server
- Runs git with repository hooks and monitors turned off
- Does not follow symlinks among ticket files
- Stops long-running queries

> Do not put it behind a public proxy or bind it to another address.

## What is stored

Tickets are plain text in your repository. Do not write secrets in them.

## Reporting a problem

Use the repository's private vulnerability report, not a public issue.
