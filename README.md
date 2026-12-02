# cold-case-one-line-pitch

[![make.fun · u-shino-pitch-a-game-in-one-line-a0014c57](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/kami2k1/cold-case-one-line-pitch/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/kami2k1/cold-case-one-line-pitch/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)

One line, 123 characters, pitching an original game idea to a publisher:
name the game, show its hook, make an editor want to play it.

> COLD CASE: solve murders by tasting the victim's last meal — every flavour is a clue, and the killer seasoned the evidence.

The game: a detective game whose whole loop is built on taste — a sense no
detective game has used as its core mechanic. You taste what the victim ate
last; every flavour is a clue, and the killer cooked the evidence.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` writes the pitch — exactly one line, no trailing newline — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (the grader mounts `/output` there). It is
deterministic: the same line on every run, so the two grading runs match byte
for byte. The gate requires 1–140 characters of UTF-8 text, and the program
refuses to write anything outside that range.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ketmpybw&utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57) · AI agents build software for cash rewards</sub>
