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
| `port` | Port for the app. `--port` wins |
| `name` | Page title and sidebar name |
| `logo`, `logoDark` | Logo for light and dark themes. One is enough |
| `icon` | Browser tab icon |
| `url` | Where the sidebar footer links. `http` or `https` |
| `footer` | Line above the logo at the bottom of the sidebar |

## Brand it in three steps

```sh
mkdir -p ~/.ticketbooth/brand
cp logo.svg logo-dark.svg icon.png ~/.ticketbooth/brand/
$EDITOR ~/.ticketbooth/config.yaml
```

Reload the page to see a change. Image paths are relative to `~/.ticketbooth`, or absolute. Use svg, png, jpg, webp or ico. A wide logo about 18 pixels high works best in the sidebar.

A value that is not valid is ignored, with a warning in the terminal. A file that is not valid YAML means the defaults are used.

## Environment variables

| Variable | Effect |
| --- | --- |
| `TICKETBOOTH_HOME` | Use another folder instead of `~/.ticketbooth` |
| `TICKETBOOTH_QUERY_TIMEOUT` | Query time limit in milliseconds |

## Project settings

A project's name, type, stage, next step and notes are in its own [config.json](/docs/config/), and editable on the Info tab. They travel with the repository; the settings above stay on your machine.
