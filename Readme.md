# Zamtaradze-Javascript

Node.js console application for the JavaScript technical assessment.

## Prerequisites

- Node.js 18 or newer

## How to Run

```bash
npm start
```

## Theoretical Question (Bracket Sequence)

**Question:** Given bracket sequence: `[((())()(())]]`

- Can this sequence be considered correct?
- If the answer to the previous question is “no”, then what needs to be changed in it to make it correct?

**Answer:** **No.** The sequence is not balanced because it has one extra closing square bracket `]` (counts: `[` = 1, `]` = 2, `(` = 5, `)` = 5). Removing the extra `]` at the end gives the valid sequence: `[((())()(()))]`.
