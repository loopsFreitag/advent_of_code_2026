# Advent of Code 2026

My solutions for [Advent of Code 2026](https://adventofcode.com/2026), written in JavaScript using [p5.js](https://p5js.org).

## Structure

Each day has its own folder, with one subfolder per puzzle part:

```
day1/
├── input.txt
├── part1/
│   ├── index.html
│   └── sketch.js
└── part2/
    ├── index.html
    └── sketch.js
```

- `input.txt` — the day's puzzle input, shared by both parts.
- `sketch.js` — the solution, written as a p5.js sketch (the logic lives in `setup()`).
- `index.html` — loads p5.js from a CDN and runs the sketch.

## Running a solution

Solutions read the day's input with p5's `loadStrings('../input.txt')`, so serve the **day** folder over HTTP (browsers block `loadStrings` on `file://`):

```bash
cd day1
python -m http.server
```

Then open http://localhost:8000/part1/ or http://localhost:8000/part2/ and check the browser console for the answer.

You can also paste `sketch.js` into the [p5.js web editor](https://editor.p5js.org), upload `input.txt` there and change the path to `'input.txt'`.

## Progress

| Day | Part 1 | Part 2 |
|-----|:------:|:------:|
| 1   | ⭐     | ⭐     |
| 2   | ⭐     |        |
