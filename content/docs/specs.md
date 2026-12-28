Keep your specs in the project and read them next to its tickets. Ticketbooth finds them on its own: there is nothing to import or configure.

## Where they show up

Open a project and go to the **Info** tab. Documents are listed in groups. PRD, Architecture and UI spec are open to start with. Click one to read it, with the other documents listed beside it.

The files stay where they are. They are read from disk when you open the page, so an edit shows after a reload. Ticketbooth does not change them.

## Which files are loaded

- Markdown: `.md` and `.mdx`
- PDF: `.pdf`
- Text: `.txt`, only when the name starts with `prd`, `arch`, `ui_spec`, `readme` or `spec`

The project folder is searched, up to four folders deep, for at most 400 documents.

## How they are grouped

The file name decides. If the name matches nothing, the folder names are tried. The first group that matches wins, in this order:

| Group | Matched by | Examples |
| --- | --- | --- |
| PRD | `prd`, product spec, product requirements | `PRD.md`, `product-requirements.md` |
| Architecture | `arch`, `architecture`, `adr` | `architecture.md`, `adr/0001-storage.md` |
| UI spec | `ui spec`, `design`, `ux`, `screens`, `onboarding`, `accessibility` | `ui_spec.md`, `onboarding.md` |
| Specs | `spec` | `api-spec.md`, `specs/sync.md` |
| Plans | `plan`, `roadmap`, `task`, `todo`, `pending`, `launch`, `release` | `roadmap.md` |
| Guides | `readme`, `claude`, `agents`, `contributing`, `guide`, `ops` | `README.md`, `CONTRIBUTING.md` |
| Other | anything else | `notes.md` |

Words are matched inside names, so `system-design.md` counts as a UI spec. Rename a file if it lands in the wrong group.

A layout that sorts cleanly:

```
docs/
  PRD.md
  architecture.md
  ui_spec.md
  api-spec.md
  roadmap.md
```

## What is skipped

- Hidden files and folders
- `node_modules`, `build`, `dist`, `out`, `vendor`, `coverage`, `reference`, `test-results`
- `Pods`, `DerivedData`, `Packages`, `Library`, `Temp`, `Logs`
- Symlinks

## Limits

- PDFs are listed but not previewed; the page shows where the file is
- Images inside a document are not shown
- A very long document is cut off after 400,000 characters

## The project description

The **About** panel on the same tab takes the first paragraph of your `README.md`. Without one, it uses the description in the project's manifest.

## Specs and tickets

Point a ticket at its spec by writing the path in the description:

```md
See docs/ui_spec.md, "Map screen".

- [ ] One primary action: download this region
```

## Specs and agents

Over MCP, an agent lists the documents with `list_documents` and reads one with `read_document`. A path in the ticket sends it to the right one. PDF text is not extracted.

> Ask an agent to "read docs/PRD.md and break it into an epic and stories", and it can create the tickets over MCP.
