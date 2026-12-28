A SQLite copy of every watched project is kept at `~/.ticketbooth/ticketbooth.db` and refreshed from the YAML before each read.

## Ask

Use the Query page, the CLI or the MCP `query` tool.

```sql
select project, count(*) open
from tickets
where category != 'done' and type != 'Epic'
group by project
order by open desc
```

```sh
ticketbooth query "select id, title from tickets where status = 'Blocked'"
```

Only `SELECT` and `WITH` are accepted. Results stop at 500 rows, and a query is stopped after 5 seconds.

## Tables

| Table | Columns |
| --- | --- |
| `projects` | key, name, type, stage, next_step, notes, path |
| `tickets` | id, project, type, title, status, category, priority, severity, feature, epic, parent, sprint, story_points, rank, assignee, reporter, tags, components, fix_versions, start_date, due_date, estimate, environment, resolution, resolved, links, description, source, created, updated, comments, history, file |
| `sprints` | project, id, name, goal, start, end, state, completed |
| `tags` | ticket, tag |
| `links` | source, type, target |

## Export

While `serve` is running:

| Address | Returns |
| --- | --- |
| `/api/query?sql=...` | JSON |
| `/api/query?sql=...&format=csv` | CSV |
| `/api/db` | The SQLite file |
