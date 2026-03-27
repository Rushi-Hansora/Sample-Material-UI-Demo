# D-Book

D-Book is a small React + Vite demo app that looks up word definitions using the free Dictionary API (https://dictionaryapi.dev/) and shows meanings, examples, synonyms and phonetic audio where available. It uses Material UI for controls and simple, responsive CSS for layout.

## Quick start

1. Open a terminal and change into the project folder:

```bash
cd D-Book
```
2. Install dependencies:

```bash
npm install
```
3. Start the dev server:

```bash
npm run dev
```
Open the URL Vite shows (typically http://localhost:5173).

Note: run commands from the `D-Book` directory (not its parent) so the correct `package.json` is used.

## What it does

- Provides a search input and language selector to query the Dictionary API.
- Shows definitions, examples and synonyms as cards.
- Plays available phonetic audio for English entries.
- Supports light/dark toggle and responsive layout for mobile.
- Debounces user input and cancels stale requests to prevent race conditions.

## UX / API behavior

- The app waits 500ms after typing stops before querying the API and ignores queries shorter than 2 characters to avoid repeated 404s from partial input.
- Loading and error states are surfaced in the UI. 404 responses from the API are shown as "No Definitions Found" messages.
- Audio is only shown when the API returns a valid phonetic audio URL; there is no built-in TTS fallback.

## Project structure

- `src/` — React source
	- `main.jsx` — app entry
	- `App.jsx` — main layout and API logic
	- `components/`
		- `Header/` — title, search input, language selector
		- `Definitions/` — definitions list and audio player
	- `data/category.js` — language list used by selector
	- `index.css` — global CSS variables and base styles

## Styling & responsiveness

- Uses CSS variables in `src/index.css` for colors and radii.
- Header and Definitions styles include responsive breakpoints so the UI works on mobile (stacked inputs, full-width fields).

## Common issues & troubleshooting

- If Vite complains about missing `package.json`, ensure you ran `npm run dev` from the `D-Book` folder.
- If audio doesn't appear for a word, that dictionary entry may not include phonetic audio. Try other words (e.g., "hello").
- If you see many 404s while typing rapidly, debounce and minimum length rules should prevent them — try typing slower or rely on the search delay.

## Development notes

- API calls are implemented with `axios` and use `AbortController` to cancel stale requests.
- MUI components are used; custom switch styling uses MUI v5 `styled` (no `@mui/styles`).

## Contributing

- Fixes, improvements and PRs welcome. Create a branch, add changes, and open a PR.

## License

Add a license file if you plan to publish this project (MIT is a common choice).

---

If you want, I can run the dev server and take screenshots of the mobile and desktop layouts, or add a TTS fallback for words without phonetic audio.
