## Start the day

```sh
ticketbooth list                                  # open tickets
ticketbooth list --status "In Progress"
```

## What should I do next?

```sh
ticketbooth query "select id, priority, title from tickets
  where category = 'todo' and type != 'Epic'
  order by case priority when 'Highest' then 0 when 'High' then 1
    when 'Medium' then 2 when 'Low' then 3 else 4 end, rank limit 10"
```

## Hand a task to an agent

> "Take the next ticket. Move it to In Review when the tests pass, and wait for my answer."

Review it on the board. Comment, or move it back to In Progress: the waiting agent picks that up.

## What is waiting on something?

```sh
ticketbooth query "select l.source, l.type, l.target from links l
  join tickets t on t.id = l.target
  where l.type in ('depends on', 'is blocked by') and t.category != 'done'"
```

## Plan a feature

```sh
ticketbooth create "Offline maps" --type Epic --feature "Offline maps"
ticketbooth create "Download a region" --type Story --feature "Offline maps"
ticketbooth set API-2 epic=API-1
```

Use the ids that `create` prints.

## Run a sprint

```sh
ticketbooth sprint create "Sprint 5"
ticketbooth set API-2 sprint=1 storyPoints=5
ticketbooth sprint start 1
ticketbooth sprint complete 1
```

## Turn an old checklist into tickets

```sh
ticketbooth import --from docs
```

## What got done this week?

Replace the date with last Monday's.

```sh
ticketbooth query "select project, id, title from tickets
  where resolved >= '2026-01-05' order by resolved desc"
```

## Get a spreadsheet

With the app running:

```sh
curl -o open.csv "http://127.0.0.1:4321/api/query?format=csv&sql=select%20*%20from%20tickets%20where%20category!='done'"
```
