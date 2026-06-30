# Card Counting Instructions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an instruction panel that explains how running count and true count are calculated.

**Architecture:** Keep the app as one self-contained `index.html`. Add static instruction markup, modal/panel styling, and small state-free show/hide handlers. Extend the existing Node test runner to assert the instruction content is present and formula text is not accidentally removed.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js test runner.

---

## File Structure

- Modify `index.html`: add `How to Count` trigger, instruction panel, styles, and event handlers.
- Modify `tests/card-counting.test.mjs`: add content assertions for instruction copy and formulas.
- Modify `docs/superpowers/specs/2026-06-30-card-counting-helper-design.md`: document the instruction view.

## Task 1: Instruction Content Test

- [x] **Step 1: Add failing assertions**

Add checks that `index.html` contains `How to Count`, the Hi-Lo groups, Running Count explanation, Decks Remaining explanation, True Count explanation, and the `+6 / 3.0 / +2.0` example.

- [x] **Step 2: Run test to verify failure**

Run: `node tests/card-counting.test.mjs`

Expected: assertion failure because the instruction panel has not been implemented yet.

## Task 2: Instruction Panel

- [x] **Step 1: Implement panel**

Add a compact trigger button, accessible panel/dialog markup, close button, explanatory copy, and show/hide handlers.

- [x] **Step 2: Run tests**

Run: `node tests/card-counting.test.mjs`

Expected: `card-counting tests passed`.

## Task 3: Browser Verification

- [x] **Step 1: Verify panel opens and closes**

Open the local page, click `How to Count`, confirm the panel becomes visible, click close, and confirm it hides.

- [x] **Step 2: Commit and push**

Commit `index.html`, the test update, the spec update, and this plan. Push to `main`.
