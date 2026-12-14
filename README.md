# Lock the Look Formula

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/reksi77/lock-the-look-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/reksi77/lock-the-look-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A reusable formula for short AI animated stories that keeps one character
(Zola: copper bob, teal cheek star, mustard coat) recognisable in every shot,
with one locked voice, lip-sync and sound cueing rules, a concrete
upscale/interpolation/export finish, and a pass/fail gate for rejecting
drifted shots. The whole formula fits the bounty's 1000-character gate.

## Run

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```

Requires Node 22+. The program writes the formula to `/output/entry.txt`
and fails loudly if it ever falls outside the 1–1000 character gate.
