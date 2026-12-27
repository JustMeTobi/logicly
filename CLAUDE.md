# Logicly: notes for Claude

A puzzle app for the phone: a static PWA in plain HTML, CSS and vanilla JS, with no build step. Meant for GitHub Pages from `main`.

- `js/app.js`: everything. `WORDS` and `QUIZ` hold the content, `M` the morning/road/bedtime sets, `PLAY` one function per puzzle.
- `css/style.css`: one colour palette per time of day (`data-m`).
- `sw.js`: offline support. Files are kept in IndexedDB on purpose: QuestFit shares the web address and its service worker deletes all other caches.
- Save key: `localStorage['logicly.v1']`. Keep old saves loading; add defaults in `fresh()`. `S.miss` and `S.seen` hold positions in `QUIZ`, so only add questions at the end.

## Shipping a change

1. `node --check` the changed JS files.
2. Run `node tests/test.js` (Playwright and Chromium needed).
3. The owner uses an iPhone. Chrome tests miss Safari layout bugs, so check layout changes in WebKit too.
4. Bump `VERSION` in `sw.js`, or phones keep the old files. An open app gets the new version the next time it is opened.

The owner isn't a programmer: answer in plain, short language. No AI model names in commits or code.
