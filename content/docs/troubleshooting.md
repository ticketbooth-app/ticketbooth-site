## "is not being watched"

The folder has `.ticketbooth/` but is not on your list. Run `ticketbooth add`.

## "Key is already used"

Two projects have the same `project.key`. Change it in one `config.json`, then rename that project's ticket files and ids to match.

## A project or ticket is missing

Run any command and read the warnings. A broken `config.json` or ticket file is skipped, with the reason.

## The database looks wrong

It is a cache. Delete `~/.ticketbooth/ticketbooth.db` and it is rebuilt.

## "The workflow does not allow"

The message lists the statuses you can move to. Change the transitions in [the workflow](/docs/workflow/) if the rule is wrong.

## The port is in use

```sh
ticketbooth serve --port 5000
```

## "The web app is not built"

Installed from source, run `pnpm build` in the ticketbooth folder.
