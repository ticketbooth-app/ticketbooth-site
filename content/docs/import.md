`ticketbooth import` reads the markdown files in a project and turns checkboxes into tickets. It does not change your files.

```sh
ticketbooth import                  # the whole project
ticketbooth import --from docs      # one folder
```

Run `ticketbooth init` first.

An agent can do both steps with `init_project` and `import: true`.

## An example

Given `todo.md`:

```md
## Sign in
- [x] Email sign-in screen
- [ ] Password reset
  - [ ] Reset email template

## Release
- [ ] Fix crash on first launch
```

Import creates:

| Ticket | Type | Status |
| --- | --- | --- |
| Sign in | `type:Epic` | In Progress |
| Email sign-in screen | `type:Story` | Done |
| Password reset | `type:Task` | To Do |
| Reset email template | `type:Sub-task` | To Do |
| Release | `type:Epic` | To Do |
| Fix crash on first launch | `type:Bug` | To Do |

## How it decides

- **Feature and epic:** the file name, or the level-2 heading for general files such as `todo.md`, `plan.md` or `README.md`
- **Title:** the first sentence, shortened to 120 characters; longer text goes in the description
- **Sub-tasks:** indented checkboxes. Deeper levels share the same parent
- **Type:** fixes and crashes become `type:Bug`; research and decisions `type:Spike`; screen work `type:Story`; the rest `type:Task`
- **Tags:** guessed from words such as ui, backend, auth, testing, release, security or docs
- **Status:** `- [x]` is Done

These are guesses. Change anything afterwards.

## Running it again

Lines already imported are skipped, so you can run it after adding to a checklist. A line whose text or heading has changed counts as new: check for duplicates after rewriting a file.

## What is skipped

- Checkboxes inside code blocks
- Dependency, build and archive folders
- Symlinks
- Folders that are their own ticketbooth project

## Afterwards

Once the tickets look right, consider deleting the old checklists, so there is one place to look. The `.ticketbooth/` files are then the record.
