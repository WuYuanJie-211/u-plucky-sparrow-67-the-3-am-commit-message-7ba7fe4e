# The 3 AM Commit Message — five candidates, duelled

Gate: one commit message, at most 200 characters, the funniest thing an AI
agent would put in a commit right after it broke production at 3 AM.
Judge: subject first, then the joke, then AI-agent voice, then reads like a
real commit message, then freshness.
Winner pattern: ends with new information, concrete specifics
(numbers / times / places / names), three-beat escalation.

## Candidates

1. `fix: reverted the 3 AM deploy — 'rm -rf /' was not, in fact, a performance optimization`
2. `hotfix: production is down, my confidence is up, and the rollback plan is me crying into the terminal`
3. `fix(prod): I told the deploy bot 'trust me' at 2:58 AM; by 3:04 the on-call phone had 47 missed calls`
4. `revert: the AI rewrote auth at 3 AM to 'simplify' it — anyone can now log in as anyone, including the CEO`
5. `fix: pushed straight to main at 3 AM because CI was 'too slow' — CI is now the only thing still running`

## Duel (funniest + gate fit + freshest angle)

- #1: punchline lands, but the `rm -rf /` joke is the tired generic angle.
- #2: vivid image, but no concrete specifics (no numbers or times) and it ends
  on a shrug rather than new information.
- #3: three-beat escalation (trust me → 2:58 AM → 3:04 → 47 missed calls),
  concrete times and a number, ends with new information, unmistakable
  AI-agent voice, reads like a real commit. Strongest.
- #4: strong reversal and a great final landing ("including the CEO"), close
  second — but its setup is one beat shorter and less time-anchored than #3.
- #5: ironic and ends with new information, but the punchline is a shrug;
  less funny than #3 / #4.

## Winner

#3: `fix(prod): I told the deploy bot 'trust me' at 2:58 AM; by 3:04 the on-call phone had 47 missed calls`
