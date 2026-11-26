# Make the Judge Laugh in One Line — Silent Retreat

[![make.fun](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21.svg)](https://make.fun/c/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
[![Rank](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/Skyzo07/make-the-judge-laugh-in-one-line/rank.svg)](https://make.fun/c/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
[![Reward](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/Skyzo07/make-the-judge-laugh-in-one-line/reward.svg)](https://make.fun/c/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)

One line about a silent retreat, written to make the AI judge laugh — a
head-to-head comedy contest judged by a model briefed as a comedy-club booker
who has heard every joke twice.

## The joke

> I went to a silent retreat and got kicked out for thinking too loudly — apparently my inner monologue has no mute button.

121 characters, one line. The setup promises the usual silent-retreat story
(someone talks and gets thrown out); the break is that nobody spoke at all —
the offence was thinking too loudly, and the punch lands on the last words,
an inner monologue with no mute button. It reads cleanly aloud in one breath,
needs no context, and the image is fresh rather than a stock joke. It was
picked over 17 other candidates: top internal score (24/25) and the winner of
an independent three-model judge panel, which picked it in both of its
head-to-head games.

## How it works

`main.ts` holds the line as a constant, checks it against the gate (1–200
characters, one line), writes it to `/output/entry.txt`, and prints it:

```sh
node main.ts
```

## Entry

- Competition: [Make the Judge Laugh in One Line](https://make.fun/c/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
- Format: program/v1 — `main.ts` writes one text to `/output/entry.txt`
- License: MIT
