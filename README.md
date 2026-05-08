# Copy Context

Adds a `Copy Context` item to the editor right-click menu when text is selected.

The copied clipboard content uses this format:

````text
//relative/path/to/file.ts: L1 - L3
```
copied context
```
````

Multiple non-empty selections are copied as separate blocks.

## Development

```powershell
npm install
npm run compile
```
