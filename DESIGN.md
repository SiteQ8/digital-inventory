# Design

## Sheet and biro

A white sheet, black print and one blue. The form is printed in black. Whatever a person wrote on it is in blue, as on a paper form filled in with a biro, and blue is also the one main action. Nothing else is tinted, except red for removal and for the warning about a typed secret.

## Tokens

| Token | Value | Job |
|---|---|---|
| `--bg` | #ffffff | the sheet |
| `--surface` | #f2f3f5 | the ground behind the sheet, notes, the closing part |
| `--ink` | #111111 | print |
| `--muted` | #5c5f66 | secondary print |
| `--line`, `--line-strong` | #dfe1e5, #b4b8c0 | rules, field borders |
| `--accent` | #1a4be0 | what a person wrote, the main action, done, focus |
| `--accent-wash` | #edf1fe | the chosen row |
| `--danger` | #b3261e | removal and the warning about a typed secret |

Type is SUSE for Latin and IBM Plex Sans Arabic for Arabic, in weights 400 and 600. Space runs in steps of 4 px. Corners are 6 px everywhere. Every control is at least 44 px tall.

## The front page

It opens with the printed sheet itself, drawn by the tool's code from a sample inventory in which roles stand where names would. Then come the three steps with the tool window, what each service offers after a death with its official source, the family guide, and the questions. Each part begins with a heavy black rule, as the parts of a printed form do.

Nothing on the page moves by itself.

## The tool

A working screen first: a bar with four sections, then the list of assets beside the open asset. On a phone the list and the open asset take turns. Controls are the browser's own: inputs, selects, checkboxes, links.

## Rules the tests hold

Colours and durations exist only as tokens. Both languages carry the same keys. No page names another host or carries a style attribute.
