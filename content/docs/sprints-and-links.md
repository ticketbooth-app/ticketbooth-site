## Sprints

A sprint is a fixed period with a set of tickets. A project has at most one active sprint. Sprints are optional: without one, the board shows every ticket.

Sprints are stored in `.ticketbooth/sprints.yaml`.

### From the web app

1. On **Backlog**, choose **New sprint**
2. Give it a name, a goal and, if you like, dates
3. Drag tickets in, or select several and move them together
4. **Start sprint**. The board now shows it
5. **Complete sprint**. Unfinished tickets move to the next planned sprint, or to the backlog

### From the command line

```sh
ticketbooth sprint create Sprint 5
ticketbooth set TRL-3 sprint=1
ticketbooth sprint start 1
ticketbooth sprint complete 1     # unfinished tickets return to the backlog
```

A sprint started without dates runs 14 days from today.

### Burndown

On **Summary**, the burndown compares work left with a straight line to zero. It counts story points if any ticket in the sprint has them, and tickets otherwise. Epics are not counted.

### Sprints and agents

While a sprint is active, `next_tickets` puts its tickets first, after work already started. Agents can create, start and complete sprints, and are told to start or complete one only when you ask.

## Links

A link says how two tickets are related. It is stored on one ticket and shown on both, worded from each side.

| Relationship | Seen from the other ticket | Use it when |
| --- | --- | --- |
| blocks | is blocked by | One must finish before the other can |
| depends on | is depended on by | One needs the other's result |
| duplicates | is duplicated by | The same work twice |
| clones | is cloned by | Set automatically by Clone |
| causes | is caused by | A bug traced to a change |
| relates to | relates to | Worth reading together |

Add a link on the ticket page under **Linked issues**, or:

```sh
ticketbooth link TRL-3 "depends on" TRL-4
ticketbooth unlink TRL-3 "depends on" TRL-4
```

Links can cross [projects](/docs/multiple-projects/).

### Blocked badges

A ticket that `depends on` or `is blocked by` an unfinished ticket shows **Blocked by** on the board, and the badge disappears when the other is done. It is a marker: it does not stop you moving the ticket. For a rule that refuses a move, use [workflow](/docs/workflow/) conditions.
