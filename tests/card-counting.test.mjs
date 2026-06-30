import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const match = html.match(/\/\* COUNTING_ENGINE_START \*\/[\s\S]*?\/\* COUNTING_ENGINE_END \*\//);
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

while (!state.isShoeComplete) {
  state = engine.dealCard(state);
}

assert.equal(state.trueCount, null);
assert.equal(state.roundedDecksRemaining, 0);

console.log("card-counting tests passed");
