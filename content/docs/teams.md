There is no server to share. The tickets are files, so your team shares them the way it shares code.

## What to commit

Commit the whole `.ticketbooth/` folder: `config.json`, `tickets/`, `sprints.yaml` and `sequence` if present. Your list of watched folders stays on your machine.

## Joining a project

```sh
git clone <your repository>
cd <folder>
ticketbooth add
ticketbooth
```

## A branch per task

Move the ticket in the same branch as the work. The pull request then shows the code and the ticket change together.

```sh
ticketbooth move API-12 In Progress
# ... write the code ...
ticketbooth comment API-12 "Added rate limiting; covered by tests"
ticketbooth move API-12 In Review
```

`git pull` updates the board while it is open, and a connected agent is told what changed.

## Assign work

```sh
ticketbooth set API-12 assignee=maya
ticketbooth query "select id, title from tickets where assignee = 'maya' and category != 'done'"
```

The assignee is a plain name. There are no accounts or permissions.

## Merge conflicts

- **Two branches change the same ticket:** resolve the YAML file like any other conflict
- **Two branches create a ticket:** both can take the next number, for example `API-31`. Git may merge them without a conflict if they are in different feature folders

After a merge, check for repeated ids:

```sh
ticketbooth query "select id, count(*) n from tickets group by id having n > 1"
```

To fix one, rename one file and the `id` inside it to an unused number, and update anything that refers to it.
