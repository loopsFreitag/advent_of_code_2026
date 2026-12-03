# Advent of Code 2026

My solutions for [Advent of Code 2026](https://adventofcode.com/2026), written in JavaScript using [p5.js](https://p5js.org).

## Structure

Each day has its own folder, with one subfolder per puzzle part:

```
day1/
├── part1/
│   ├── index.html
│   └── sketch.js
└── part2/
    ├── index.html
    └── sketch.js
```

- `sketch.js` — the solution, written as a p5.js sketch (the logic lives in `setup()`).
- `index.html` — loads p5.js from a CDN and runs the sketch.

## Running a solution

Solutions read the puzzle input with p5's `loadStrings('input.txt')`, so:

1. Put your puzzle input in the part's folder as `input.txt` (e.g. `day1/part1/input.txt`).
2. Serve the folder over HTTP (browsers block `loadStrings` on `file://`), for example:
   ```bash
   cd day1/part1
   python -m http.server
   ```
3. Open http://localhost:8000 and check the browser console for the answer.

You can also paste `sketch.js` into the [p5.js web editor](https://editor.p5js.org) and upload `input.txt` there.

> Puzzle inputs are not committed — Advent of Code asks that inputs not be shared publicly.

## Progress

| Day | Part 1 | Part 2 |
|-----|:------:|:------:|
| 1   | ⭐     | ⭐     |
