A SQLite copy of every watched project is kept at `~/.ticketbooth/ticketbooth.db` and brought up to date from the YAML files before each read. You can delete it at any time.

## Ways to ask

- The **Query** page in the app, with ready-made examples
- `ticketbooth query "..."`, which prints JSON
- The `query` tool over MCP
- Any SQLite tool, opening the database file (treat it as read-only)

## Tables

| Table | Columns |
| --- | --- |
| `projects` | key, name, type, stage, next_step, notes, path |
| `tickets` | id, project, type, title, status, category, priority, severity, feature, epic, parent, sprint, story_points, rank, assignee, reporter, tags, components, fix_versions, start_date, due_date, estimate, environment, resolution, resolved, links, description, source, created, updated, comments, history, file |
| `sprints` | project, id, name, goal, start, end, state, completed |
| `tags` | ticket, tag |
| `links` | source, type, target |

`category` is `todo`, `in_progress` or `done`. `tags`, `components` and `fix_versions` are comma-separated text; `links`, `comments` and `history` are JSON. Dates and times are ISO text, so they compare and sort as strings.

## Examples

Open tickets per project:

```sql
select p.name, count(*) open
from tickets t join projects p on p.key = t.project
where t.category != 'done' and t.type != 'Epic'
group by p.key
order by open desc
```

Progress of each epic:

```sql
select e.id, e.title,
  sum(t.category = 'done') done, count(*) total
from tickets t join tickets e on e.id = t.epic
where t.type != 'Epic'
group by e.id
```

Untouched for a long time:

```sql
select id, title, updated from tickets
where category = 'in_progress' and updated < '2026-01-01'
order by updated
```

Open work by tag:

```sql
select g.tag, count(*) open
from tags g join tickets t on t.id = g.ticket
where t.category != 'done'
group by g.tag
order by open desc
```

More in [Everyday recipes](/docs/recipes/).

## Limits

Only `SELECT` and `WITH` are accepted, on a read-only connection. Results stop at 500 rows, and a query is stopped after 5 seconds.

## Export

While the app is running:

| Address | Returns |
| --- | --- |
| `/api/query?sql=...` | JSON: `rows` and `truncated` |
| `/api/query?sql=...&format=csv` | CSV, safe to open in a spreadsheet |
| `/api/db` | The whole database file |
