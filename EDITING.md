# How to edit CANON

All the lore lives in the **`data/`** folder, one small file per topic. You never need to touch `app.js` or `style.css` to change lore.

| File | What's in it |
|---|---|
| `data/chronicle-1-injustice.js` | The Chronicles, Volume I: the original series, chapter by chapter |
| `data/chronicle-2-rebirth.js` | Volume II: Rebirth |
| `data/chronicle-3-legacy.js` | Volume III: the Drago–Reines Saga |
| `data/chronicle-4-realm.js` | Volume IV: the Realm (keep future plot out, friends read it) |
| `data/files-original.js` | Personnel files: original series characters |
| `data/files-rebirth.js` | Personnel files: Rebirth characters (and CANON itself) |
| `data/files-legacy.js` | Personnel files: Dragos, Reines, the far future |
| `data/files-realm.js` | Personnel files: Overworld 7921 and 101526, the Elder |
| `data/timeline.js` | Canon Line events |
| `data/incidents.js` | Incident Reports (`[[text]]` makes a clickable redaction) |
| `data/anomalies.js` | Anomaly Desk tickets |
| `data/atlas.js` | Layers of reality, locations, artifacts, glossary |
| `data/bloodlines.js` | Family trees and heritage table |
| `data/realm.js` | The five Overworld 7921 year tabs |
| `data/nihilista.js` | Nihilista's messages |
| `data/core.js` | Division colors and the orientation reel |

## Add a chapter (example)
Open a chronicle file, copy one whole `{ t: ..., era: ..., body: [...], refs: [...] },` block, paste it where it belongs in the story, and change the text. Each item in `body` is one paragraph. A paragraph that starts with `Archivist's note` shows up as a red margin note.

## Add a character (example)
Copy a whole `{ "id": ... }` block in one of the `files-*.js` files and change it. The `id` must be unique with no spaces (for example `"nyx"`). Put other ids in `links` to make cross-reference buttons.

## Rules that keep it from breaking
- Keep the commas between entries.
- Wrap text in quotes. If your text contains a `"`, write it as `\"`.
- After saving, refresh the site. If a page goes blank, the last edit has a missing comma or quote.

## Having Claude edit it for you
- **Connect GitHub to claude.ai** (Settings → Connectors → GitHub). Then, in this Project, say "update the CANON repo: add …". Claude can clone the repo, edit the right data file, and push the change, and GitHub Pages republishes automatically.
- **Or use Claude Code in VS Code** with the repo folder open, and ask it the same way.
