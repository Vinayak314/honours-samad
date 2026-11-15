# Flutter Exam Prep

An offline-friendly study site for the Flutter course (216H05C501): 30 marks of theory Q&A + 20 marks of code.

## Open it

Double-click `index.html` (Chrome / Edge). No install needed. Your progress is saved in the browser (localStorage), so always use the same browser.

DartPad (the "run it" panels) needs internet. Everything else works offline.

## Using it

| Page | What to do |
| --- | --- |
| Dashboard | exam countdown, today's focus from the 19-day plan, progress per module |
| Q&A bank | read the answer, then open the marking points at the end if you want to check yourself |
| Review queue | spaced repetition: missed → tomorrow, shaky → 2 days, solid → a week+ |
| Diagrams | click boxes to learn; then close and redraw on paper |
| Mock Q1 | 5 random theory questions (one per module 1–5), choose 3, timed, self-marked out of 30 |
| Code Lab | pattern cards (read → reorder lines → type from memory) and the 4 exam apps (walkthrough → fill blanks → skeleton → blank page, timed) |
| Cheat sheets | one page per module + exam-day plan; printable |

## Run the code for real

1. Press **Copy** on a code box.
2. Open the DartPad panel on the same page (or https://dartpad.dev).
3. Click in the editor, `Ctrl+A`, `Ctrl+V`, press **Run**.

Or locally: `flutter create demo`, replace `lib/main.dart`, `flutter run -d chrome`.
(`http` and `provider` patterns need `flutter pub add http provider`.)

## Editing the content

Content lives in `content/` as Markdown/Dart. After editing run:

```
node build.js
```

which regenerates `data/*.js`.

- `content/theory/m1.md … m6.md` – questions (`## [id] question`, `points:` = marking points, `answer:` = markdown)
- `content/patterns/*.md` – small code patterns
- `content/labs/<app>/` – `solution.dart` (with `// STEP n` markers), `skeleton.dart`, `lab.md` (brief, requirements with marks, blanks, walkthrough)
- `content/cheats/*.md` – cheat sheets

All Dart code under `content/labs` and `content/patterns` was compile-checked with `flutter analyze` (zero errors).
`node build.js <dir>` also dumps every Dart file into `<dir>` so you can re-run the analyzer.

## Navigation tips

- **Ctrl+K** (or the Search button) searches every question, pattern, app, diagram and cheat sheet. **/** focuses the filter box on the Q&A list.
- Q&A list: click any question to open its answer; open as many as you like. **Expand all / Collapse all** work on the filtered list, open questions stay pinned under the toolbar while you read, and each answer has a **Collapse** button at its end.
- **← / →** keys move to the previous/next question (or lab page). The Dashboard has a **Resume** card and recent pages.
