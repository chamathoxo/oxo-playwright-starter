# Day 3 · Human in the loop (slide 16)

Three changes "proposed by the Healer". For each one write **Approve / Reject / Rework** and *why*.
Don't apply them to your branch: they are for review only.

| File | Change |
|---|---|
| `diff-1.patch` | Page object: search button test id renamed |
| `diff-2.patch` | Test: cart badge assertion changed |
| `diff-3.patch` | Test: how the product is opened |

APPROVE: the UI changed on purpose and the new locator matches the user's intent.
REJECT: the heal hides a real bug, such as an assertion loosened until it passes.
REWORK: right idea, wrong style (a CSS locator, a sleep, logic outside the page objects).
