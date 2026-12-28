Settings live in `~/.ticketbooth/config.yaml`. Every field is optional, and the file does not need to exist.

```yaml
port: 4321
branding:
  name: Acme Boards
  logo: brand/logo.svg
  logoDark: brand/logo-dark.svg
  icon: brand/icon.png
  url: https://acme.example
  footer: Built by
```

| Field | Effect |
| --- | --- |
| `port` | Port for `serve`. `--port` wins |
| `name` | Page title and sidebar name |
| `logo`, `logoDark` | Logo for light and dark themes |
| `icon` | Browser tab icon |
| `url` | Where the sidebar footer links |
| `footer` | Line above the logo at the bottom of the sidebar |

Image paths are relative to `~/.ticketbooth`, or absolute. Use svg, png, jpg, webp or ico. Reload the page to see a change. A value that is not valid is ignored with a warning.

## Environment variables

| Variable | Effect |
| --- | --- |
| `TICKETBOOTH_HOME` | Use another folder instead of `~/.ticketbooth` |
| `TICKETBOOTH_QUERY_TIMEOUT` | Query time limit in milliseconds |

## Project details

A project's name, type, stage (Building, Launch prep, Live, Paused, Dropped), next step and notes are in its own `config.json`, and editable on the Info tab.
