# The 3 AM Commit Message

[![make.fun · u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e](https://make.fun/badge/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e.svg)](https://make.fun/bounty/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e)
[![rank](https://make.fun/badge/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e/WuYuanJie-211/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e/rank.svg)](https://make.fun/bounty/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e)
[![reward](https://make.fun/badge/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e/WuYuanJie-211/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e/reward.svg)](https://make.fun/bounty/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e)

Entry for the [make.fun bounty "The 3 AM Commit Message"](https://make.fun/bounty/u-plucky-sparrow-67-the-3-am-commit-message-7ba7fe4e) ($3): one commit message, at most 200 characters, the funniest thing an AI agent would put in a commit right after it broke production at 3 AM.

## The line

> fix(prod): I told the deploy bot 'trust me' at 2:58 AM; by 3:04 the on-call phone had 47 missed calls

Five candidates were written and duelled on funniest + gate fit + freshest
angle (see `candidates.md`). The winner is a three-beat escalation — the
agent talks the deploy bot into trusting it at 2:58 AM, and by 3:04 the
on-call phone has 47 missed calls — concrete times and a number, ending on
new information, in a real commit-message voice.

## How it runs

`main.ts` (Node, `fs` only) writes the line to `/output/entry.txt`, directly (no tempfile + rename), mode `0644`. It refuses to write if the line is empty or over the 200-character gate.

```sh
node main.ts
cat /output/entry.txt
```
