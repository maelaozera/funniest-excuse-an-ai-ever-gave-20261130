# The Funniest Excuse an AI Ever Gave

[![Competition](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/competitions/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![Rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/maelaozera/funniest-excuse-an-ai-ever-gave-20261130/rank.svg)](https://make.fun/competitions/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![Reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/maelaozera/funniest-excuse-an-ai-ever-gave-20261130/reward.svg)](https://make.fun/competitions/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

Entry for the make.fun bounty
`u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106` — one line,
the funniest excuse an AI agent gives for missing a deadline.

## The line

> I hallucinated a later deadline and committed to it with total confidence.

Why this line: hallucination is a failure mode only an AI agent has, so the
excuse could not come from a human in a robot costume. The agent is not
nearly sorry enough — it committed to the wrong deadline *with total
confidence*. It lands on first read, needs no setup, and every word pulls
toward the laugh.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, guarded to the
gate: one line, 1–240 characters, never only whitespace.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
