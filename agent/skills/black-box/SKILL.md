---
name: black-box
description: Replay a payment incident minute by minute, recognise repeats of past incidents (antibodies) with what they cost, and flag single responders.
---

# Black Box

Use this skill when someone asks what happened during an incident, whether an issue has happened before, how much an incident cost, or who is the only person able to fix a kind of failure.

## Steps

1. Get the Jira issue key of the incident (for example `PAY-7`).
2. Call `explain-incident` for a short narrative, or `replay-incident` when the user wants the full timeline.
3. Call `match-fingerprint` with the same key to check for a past incident it resembles. Report the best match first: its key, the money it lost, its root cause step and its first checks.
4. When the user asks about risk to the team, call `single-responders` and name each component that only one person has ever fixed.

## Rules

- Amounts are in minor units (`amountMinor`, `totalMinor`, `perHourMinor`, two decimals) with an ISO currency code. Convert to major units when you speak, and keep the currency.
- Give the incident's Jira status (`status.name`) and its money lost per hour; leave severity labels to the Black Box page.
- Seeded demo incidents are replayed on their scripted timeline; report their times as returned.
- Never print avatar URLs or account IDs.
- Never invent people, times or amounts. If a tool returns nothing, say so and suggest the Black Box page's Setup tab to seed or stage an incident.
- Read only. Writing postmortems or changing issues happens in the Black Box page, after the user confirms.
