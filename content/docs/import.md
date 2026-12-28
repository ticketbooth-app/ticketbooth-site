`ticketbooth import` reads markdown files in the project and turns checkboxes into tickets.

```sh
ticketbooth import
ticketbooth import --from docs
```

## What you get

| In markdown | Becomes |
| --- | --- |
| The file name, or the level-2 heading for files like `todo.md` | A feature and its `type:Epic` |
| `- [ ] item` | A ticket in that epic |
| An indented checkbox | A `type:Sub-task` |
| `- [x] item` | A ticket already Done |

The type is a guess from the wording: fixes become `type:Bug`, research becomes `type:Spike`, screen work becomes `type:Story`, the rest `type:Task`. Tags are guessed the same way. Change anything afterwards.

## Running it again

Lines already imported are skipped. A line whose text or heading has changed counts as new, so check for duplicates after rewriting a checklist.

## What is skipped

Code blocks, dependency and build folders, symlinks, and folders that are their own ticketbooth project.
