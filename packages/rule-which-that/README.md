# textlint-rule-strunk-which-that

Heuristic Strunk-style check for **which/that** usage.

## What it flags (heuristics)
- **"which" without a preceding comma** → suggests **"that"**
- **", that"** → suggests **"which"**

## Options
- `flagWhichWithoutComma` (default: true)
- `flagThatWithComma` (default: true)

## Limitations
Relative clause choice is complex; this rule intentionally uses lightweight heuristics.
