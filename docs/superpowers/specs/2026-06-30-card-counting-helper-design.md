# Card Counting Practice Helper Design

## Purpose

Build a lightweight card counting practice helper that opens directly into practice. The user should be able to load one webpage, press a button or the spacebar, and count cards without setup friction.

The v1 experience is pure self-check. The page does not quiz the user, collect answers, score accuracy, save history, or require an account. The user controls when to reveal the correct running count and true count.

## Delivery Shape

V1 is a single self-contained `index.html` file. It has no backend, no build step, no package manager, and no external runtime dependencies.

The file should still be organized into clear internal sections:

- HTML structure for the trainer surface.
- CSS for a quiet, responsive practice layout.
- JavaScript counting engine functions.
- JavaScript state, rendering, and event handling.
- A small development-only test routine or console-checkable assertions for core counting math.

The repository `Zxnnkj77/cards-counting` is currently empty. The local workspace has only the harness document at `/Users/jennyzhu/codex-playground/card-counting/card-counting-trainer-harness.md`, so this design targets a fresh static page implementation.

## User Experience

On page load, the trainer immediately creates a shuffled 6-deck shoe. The first card is not dealt automatically. The card display starts in a neutral ready state.

The primary action is dealing the next card:

- Click the main `Deal` button to deal one card.
- Press the spacebar to deal one card.
- Dealing is disabled when the shoe is exhausted.

The main screen prioritizes a large, stable card display. The card should show rank and suit clearly, with red suits for hearts and diamonds and dark suits for spades and clubs. The design should not show count hints near the card or visually encode Hi-Lo values.

The controls stay compact:

- `Deal` as the primary action.
- `Peek Stats` as a press-and-hold reveal control.
- A secondary persistent stats toggle for convenience.
- `New Shoe` to reset with the current deck count.
- A compact deck-count selector for `1`, `2`, `4`, `6`, and `8` decks.

Changing deck count starts a new shuffled shoe with that deck count.

## Instruction View

The trainer includes a lightweight `How to Count` instruction panel. It is hidden during practice and opens from a compact control near the main trainer controls.

The panel explains the Hi-Lo system in beginner-friendly terms:

- Low cards `2`, `3`, `4`, `5`, and `6` add `+1`.
- Neutral cards `7`, `8`, and `9` add `0`.
- High cards `10`, `J`, `Q`, `K`, and `A` subtract `1`.
- Running Count is the total of those card values as cards are dealt.
- Decks Remaining is cards remaining divided by `52`, rounded to the nearest half deck.
- True Count is Running Count divided by rounded Decks Remaining.

The panel includes a short example: if the running count is `+6` and there are `3.0` decks remaining, the true count is `+2.0`. The instruction view should not replace the practice screen or add scoring.

## Stats Reveal

Stats are hidden by default. The page should not leak count information until the user deliberately reveals it.

The main reveal interaction is press-and-hold:

- Pointer down or key down on `Peek Stats` reveals stats.
- Pointer up, pointer leave, blur, or key up hides stats again.

A secondary persistent toggle can keep stats open when the user wants to inspect values without holding. If both reveal modes exist, stats are visible when either the hold reveal or persistent toggle is active.

The stats panel displays:

- Running Count.
- Decks Remaining, using nearest half-deck rounding.
- True Count, using the rounded deck count.
- Cards Dealt and Cards Remaining may appear as secondary context, but they should not be visually louder than the count values.

When the shoe is exhausted, true count displays `--`.

## State Model

Use one canonical state object:

- `selectedDeckCount`
- `shoeId`
- `shoe`
- `drawIndex`
- `currentCard`
- `dealtCards`
- `runningCount`
- `rawDecksRemaining`
- `roundedDecksRemaining`
- `trueCount`
- `isHoldRevealActive`
- `isStatsPinned`
- `lastAction`

Derived values should be recalculated from the canonical state after each transition:

- `cardsDealt = dealtCards.length = drawIndex`
- `cardsRemaining = shoe.length - cardsDealt`
- `rawDecksRemaining = cardsRemaining / 52`
- `roundedDecksRemaining = Math.round(rawDecksRemaining * 2) / 2`
- `trueCount = runningCount / roundedDecksRemaining` when rounded decks are greater than zero, otherwise `null`

## Counting Rules

The trainer uses standard Hi-Lo values:

- `2`, `3`, `4`, `5`, `6`: `+1`
- `7`, `8`, `9`: `0`
- `10`, `J`, `Q`, `K`, `A`: `-1`

Each shoe contains the exact number of standard 52-card decks requested. Cards should have stable instance IDs so state can be inspected and debugged.

Shuffling should use a Fisher-Yates shuffle over the built shoe. Randomness is acceptable for the practice experience; deterministic fixtures should be used for tests.

## Transitions

`startNewShoe(deckCount)` validates the deck count, builds a full shoe, shuffles it, resets draw state, and recomputes all count fields.

`dealCard()` no-ops if the shoe is exhausted. Otherwise it reads `shoe[drawIndex]`, sets it as `currentCard`, appends it to `dealtCards`, increments `drawIndex`, adds the card Hi-Lo value to `runningCount`, and recomputes derived count fields.

`setHoldReveal(active)` updates only hold-reveal state.

`togglePinnedStats()` updates only persistent stats visibility.

`resetCurrentShoe()` starts a new shoe with the current deck count.

## Error Handling

Invalid deck counts should fall back to 6 decks. The UI should not allow invalid deck counts.

Spacebar dealing should ignore events originating from form controls and should avoid accidental page scrolling.

When the shoe is exhausted:

- The card area shows the last dealt card plus an exhausted state label.
- The `Deal` button is disabled.
- The user can still reveal stats.
- `New Shoe` remains available.

## Testing And Validation

Because v1 is a self-contained HTML page, validation can be done with in-page assertions and manual browser checks.

Core math assertions should cover:

- Every Hi-Lo rank mapping.
- Valid deck counts produce exact shoe sizes.
- Deterministic deal sequence updates running count after every card.
- Cards dealt, draw index, and dealt-card length remain equal.
- Cards remaining equals shoe length minus cards dealt.
- Rounded decks remaining uses nearest half-deck.
- True count uses rounded decks remaining.
- Exhausted shoes store true count as `null` and display `--`.

Manual UI validation should cover:

- Page opens directly into a 6-deck ready state.
- Clicking `Deal` deals exactly one card.
- Pressing spacebar deals exactly one card.
- Stats are hidden by default.
- Press-and-hold stats reveal hides again on release.
- Persistent stats toggle works.
- Deck-count changes start a fresh shoe.
- Shoe exhaustion disables dealing and keeps reset available.

## Out Of Scope For V1

- User accounts.
- Saved sessions.
- Accuracy scoring.
- Typed answers.
- Timed drills.
- Betting recommendations.
- Basic strategy training.
- Multi-file build tooling.
- Backend services.
