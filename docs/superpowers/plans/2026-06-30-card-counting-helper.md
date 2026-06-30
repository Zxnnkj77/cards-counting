# Card Counting Helper Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-file browser-based card counting practice helper from the approved design spec.

**Architecture:** The shipped app is one self-contained `index.html` with embedded CSS and JavaScript. The JavaScript is organized into pure counting-engine functions, canonical state transitions, rendering, event binding, and optional in-browser development assertions. A separate local `tests/card-counting.test.mjs` file verifies the embedded engine behavior during development without adding runtime dependencies to the page.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js for local test extraction, local browser/manual verification.

---

## File Structure

- Create `index.html`: complete static trainer UI, styles, state, counting logic, and optional `?test=1` browser assertions.
- Create `tests/card-counting.test.mjs`: local Node test runner that extracts the counting engine from `index.html` and verifies the required math behavior.
- Modify `docs/superpowers/plans/2026-06-30-card-counting-helper.md`: track execution progress.

## Task 1: Counting Engine Test Harness

**Files:**
- Create: `tests/card-counting.test.mjs`

- [x] **Step 1: Write the failing test runner**

```javascript
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const match = html.match(/\\/\\* COUNTING_ENGINE_START \\*\\/[\\s\\S]*?\\/\\* COUNTING_ENGINE_END \\*\\//);
assert.ok(match, "index.html exposes a counting engine block");

const context = { console };
vm.createContext(context);
vm.runInContext(match[0], context);

const engine = context.countingEngine;
assert.ok(engine, "countingEngine exists");

for (const rank of ["2", "3", "4", "5", "6"]) {
  assert.equal(engine.getHiLoValue(rank), 1, `${rank} is +1`);
}
for (const rank of ["7", "8", "9"]) {
  assert.equal(engine.getHiLoValue(rank), 0, `${rank} is 0`);
}
for (const rank of ["10", "J", "Q", "K", "A"]) {
  assert.equal(engine.getHiLoValue(rank), -1, `${rank} is -1`);
}

for (const deckCount of [1, 2, 4, 6, 8]) {
  assert.equal(engine.buildShoe(deckCount).length, deckCount * 52, `${deckCount} deck shoe size`);
}

assert.equal(engine.calculateRoundedDecksRemaining(52), 1);
assert.equal(engine.calculateRoundedDecksRemaining(39), 1);
assert.equal(engine.calculateRoundedDecksRemaining(38), 0.5);
assert.equal(engine.calculateRoundedDecksRemaining(13), 0.5);
assert.equal(engine.calculateRoundedDecksRemaining(0), 0);
assert.equal(engine.calculateTrueCount(4, 0.5), 8);
assert.equal(engine.calculateTrueCount(4, 0), null);

const fixture = [
  { id: "5h", rank: "5", suit: "hearts", hiLoValue: 1 },
  { id: "ks", rank: "K", suit: "spades", hiLoValue: -1 },
  { id: "8c", rank: "8", suit: "clubs", hiLoValue: 0 },
  { id: "2d", rank: "2", suit: "diamonds", hiLoValue: 1 },
  { id: "ah", rank: "A", suit: "hearts", hiLoValue: -1 }
];
let state = engine.createInitialState(1, fixture);
for (const expectedRunningCount of [1, 0, 0, 1, 0]) {
  state = engine.dealCard(state);
  assert.equal(state.runningCount, expectedRunningCount);
  assert.equal(state.cardsDealt, state.drawIndex);
  assert.equal(state.cardsDealt, state.dealtCards.length);
  assert.equal(state.cardsRemaining, state.shoe.length - state.cardsDealt);
}

console.log("card-counting tests passed");
```

- [x] **Step 2: Run the test and verify it fails**

Run: `node tests/card-counting.test.mjs`

Expected: failure because `index.html` does not exist or does not expose `countingEngine`.

## Task 2: Self-Contained Trainer Page

**Files:**
- Create: `index.html`

- [x] **Step 1: Implement `index.html`**

Create a complete self-contained HTML page with:

- A large responsive card display.
- Default 6-deck shoe on load.
- `Deal`, `Peek Stats`, `Keep Open`, `New Shoe`, and deck-count controls.
- Spacebar dealing.
- Press-and-hold stats reveal.
- Canonical state transitions matching the design spec.
- A `/* COUNTING_ENGINE_START */` through `/* COUNTING_ENGINE_END */` block that defines `globalThis.countingEngine`.

- [x] **Step 2: Run the tests and verify they pass**

Run: `node tests/card-counting.test.mjs`

Expected: `card-counting tests passed`.

## Task 3: Browser Verification

**Files:**
- Modify: `index.html` only if verification finds a defect.

- [x] **Step 1: Open the page locally**

Run: `python3 -m http.server 8000`

Open: `http://127.0.0.1:8000/index.html`

- [x] **Step 2: Verify required UI behavior**

Check:

- Page opens in ready state with 6 decks selected.
- `Deal` deals one visible card.
- Spacebar deals one visible card.
- Stats are hidden by default.
- Holding `Peek Stats` reveals stats and releasing hides them.
- `Keep Open` pins stats.
- Changing deck count starts a new shoe.

## Task 4: Commit And Push

**Files:**
- Commit: `index.html`, `tests/card-counting.test.mjs`, `docs/superpowers/plans/2026-06-30-card-counting-helper.md`

- [ ] **Step 1: Inspect status**

Run: `git status -sb`

Expected: only intended files are modified or untracked, plus ignored/local `.DS_Store` files that must not be staged.

- [ ] **Step 2: Stage intended files**

Run: `git add index.html tests/card-counting.test.mjs docs/superpowers/plans/2026-06-30-card-counting-helper.md`

- [ ] **Step 3: Commit**

Run: `git commit -m "Add self-contained card counting trainer"`

- [ ] **Step 4: Push**

Run: `git push`

Expected: branch `main` updates on `Zxnnkj77/cards-counting`.
