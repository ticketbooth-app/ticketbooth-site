## Sprints

A project has at most one active sprint. Sprints are stored in `.ticketbooth/sprints.yaml`.

1. Create a sprint on the Backlog tab, or with `ticketbooth sprint create`
2. Add tickets by dragging them in, or `ticketbooth set TRL-3 sprint=1`
3. Start it. It runs 14 days unless you set dates
4. Complete it. Unfinished tickets move to the next sprint (web) or back to the backlog (CLI)

The burndown counts story points when tickets have them, and tickets otherwise.

## Links

A link is stored on one ticket and shown on both, worded from each side.

| Relationship | Seen from the other ticket |
| --- | --- |
| blocks | is blocked by |
| depends on | is depended on by |
| duplicates | is duplicated by |
| clones | is cloned by |
| causes | is caused by |
| relates to | relates to |

Links can cross projects. Add them on the ticket page under **Linked issues**, or:

```sh
ticketbooth link TRL-3 "depends on" TRL-4
```

A ticket with `depends on` or `is blocked by` an unfinished ticket is marked as blocked on the board. This is a marker: it does not stop you moving it.
