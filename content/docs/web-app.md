Launch it with `ticketbooth`. It opens in your browser at `http://127.0.0.1:4321`; add `--no-open` to stop that. If it is already running, the command opens the running one. Use `--port` or [settings](/docs/settings/) for another port.

To see one project only, name its folder: `ticketbooth ~/code/api`. It opens on that project, and takes the next free port if the usual one is busy.

## Live updates

Pages update by themselves when tickets change on disk, whoever changed them: you, an agent, the command line, an editor or `git pull`. This covers every watched project.

On the board and backlog, moved tickets slide to their new place, new ones fade in and changed ones are outlined. A short message says what an agent or a file edit did. If a description changes while you are editing it, you are warned before saving over it.

With your system set to reduce motion, pages still update but nothing moves.

## All projects

Every watched project with its progress, technology and latest commit date.

- **Group** by platform, project type, stage or technology
- **Filter** by stage, technology or platform, and search
- **Sort** by recent activity, name or progress, as a grid or a list
- **Add project:** pick a folder, and optionally import its checklists
- **Remove:** stops watching a project; its files stay

Filters stay in the address, so a view can be bookmarked.

## Project header

The share of tickets done, with a bar split into Done, In progress and To do. Epics are not counted.

## Board

Columns come from the workflow. With an active sprint the board shows that sprint, with a link to show everything.

- Drag a card to another column. Columns the workflow does not allow are dimmed
- **Undo** appears after a move when the workflow allows the way back
- Click a card to open it beside the board, or `⌘`-click for a new tab
- **Add task** at the foot of the To Do column creates one in place
- Search, filter by epic or type, or group by epic
- A card waiting on unfinished work shows **Blocked by**

## Backlog

- **New sprint**, then name it and set a goal and dates
- Drag tickets into a sprint, or up and down to order them
- Select several (shift-click for a range) and move them together
- **Start** and **Complete** sprints

## A ticket

- Change the status from the button under the title; it lists only allowed moves
- Edit the title in place and the description as Markdown, with a preview
- **Details** and **Planning** panels for every field; changes save when you leave the field
- **Comments** and **History**
- **Sub-tasks** (or child issues on an epic), added in place
- **Linked issues:** choose a relationship, search, link
- **Clone** or **Delete**

## Tickets

A table of every ticket. Filter by type, status, priority, severity or feature, sort by any column, and switch **Hierarchy** on to nest tickets under their epics and parents.

## Summary

A burndown of the active sprint, open tickets by status, type, priority and severity, progress for each epic, and completed sprints.

## Info

The description from your README, version and bundle ids, branch, remote, commits and uncommitted files, dependencies, and the project's [specs and documents](/docs/specs/) (PRD, architecture, UI spec, plans) with a reader. Set the stage, next step and notes here.

## Workflow

The statuses and transitions in use, and an editor for `config.json`.

## Query

Run SQL over all projects and download the result. See [Queries and export](/docs/queries/).

## Keyboard

| Key | Action |
| --- | --- |
| `⌘K` or `Ctrl K` | Search projects and tickets |
| `c` | Create a ticket |
| `/` | Focus the search on the page |

Light and dark themes follow your system; switch with the button beside the name.
