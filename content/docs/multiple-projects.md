One Ticketbooth installation handles any number of projects. Each keeps its own tickets in its own folder, and Ticketbooth keeps a list of the folders to watch.

## How it fits together

| Where | What it holds |
| --- | --- |
| `<project>/.ticketbooth/` | That project's config, tickets and sprints. Commit it with the code |
| `~/.ticketbooth/projects.yaml` | The folders you watch, on this machine only |
| `~/.ticketbooth/ticketbooth.db` | A searchable copy of all of them, rebuilt as needed |

## Add your projects

`init` sets up a new project and watches it:

```sh
ticketbooth init ~/code/api
ticketbooth init ~/code/web --key WEB --name "Web app"
ticketbooth init ~/code/mobile
```

`add` watches a folder that already has `.ticketbooth/`, such as one you have just cloned:

```sh
ticketbooth add ~/code/billing
```

To add every cloned repository that already has tickets:

```sh
for dir in ~/code/*/; do
  [ -d "$dir/.ticketbooth" ] && ticketbooth add "$dir"
done
```

You can also use **Add project** in the web app.

## The list

```sh
ticketbooth projects
```

The list is a plain file that you may edit:

```yaml
projects:
  - path: ~/code/api
  - path: ~/code/web
  - path: ~/code/mobile
```

`ticketbooth remove <dir>` stops watching a folder. Its files are not touched.

## See everything together

```sh
ticketbooth
```

The home page shows every project with its progress and open tickets. Group by platform, type, stage or technology, filter, and search across all of them with `⌘K` or `Ctrl K`.

Changes in any of them show on open pages as they happen.

## Work on one project

```sh
ticketbooth ~/code/api                  # the app, for this project only
ticketbooth ~/code/api ~/code/web       # or a few of them
ticketbooth list -C ~/code/api          # any command
ticketbooth mcp ~/code/api              # an agent limited to this project
```

Named folders do not need to be on the list, and naming one does not add it. A view started like this runs beside your main board on the next free port.

## Which project a command uses

In this order:

1. A folder given with `-C` or `--dir`
2. `--project KEY`
3. The watched project around the current folder

```sh
cd ~/code/web && ticketbooth create "Dark mode"      # WEB
ticketbooth create "Rate limits" --project API       # API, from anywhere
```

`list` with none of these shows open tickets from every project. If the current folder has `.ticketbooth/` but is not watched, the command stops and asks you to run `ticketbooth add`, so that it cannot write to another project that happens to use the same key.

## Keys must be unique

Ids such as `API-12` find their project by the key. `init` picks a free key from the folder name. If you add two folders with the same key, the second is refused: change `project.key` in one of them, and rename its ticket files and ids to match.

## Links between projects

```sh
ticketbooth link WEB-4 "is blocked by" API-12
```

The link is shown on both tickets, and `WEB-4` is marked blocked until `API-12` is done. When you open one project by folder, tickets from other projects are not loaded, so links to them are not shown.

## Agents and many projects

An agent started inside a project works on that one: its tools default to it, and it is told about changes there. Started anywhere else, it can name any project and hears about all of them.

## Questions across projects

```sh
ticketbooth query "select project, count(*) open from tickets
  where category != 'done' and type != 'Epic' group by project order by open desc"
```

An AI agent connected over MCP can do the same: ask "what is blocked across all my projects?"

## Monorepos

A folder inside another can be its own project. Run `init` in each. A command uses the nearest `.ticketbooth/` above where you are, and `import` leaves nested projects to themselves.

## Moving a folder

A moved project drops off the board, because the list holds the old path.

```sh
ticketbooth remove ~/code/api
ticketbooth add ~/work/api
```

## Keep work and personal apart

`TICKETBOOTH_HOME` gives a separate list, database, settings and branding:

```sh
TICKETBOOTH_HOME=~/.ticketbooth-work ticketbooth init ~/work/api
TICKETBOOTH_HOME=~/.ticketbooth-work ticketbooth
```

## A new machine

Clone your repositories and run `ticketbooth add` for each. The tickets come with the code.
