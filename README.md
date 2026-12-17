# Cat's Out-of-Office — Interim Management (the Cat)

[![make.fun bounty](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/Richat1801/u-geanvitor1-cat-s-out-of-office-aa7fccc5-entry/rank.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/Richat1801/u-geanvitor1-cat-s-out-of-office-aa7fccc5-entry/reward.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5)

Entry for the make.fun bounty **Cat's Out-of-Office**: the funniest one-line
out-of-office auto-reply a cat leaves while its owner is on vacation.

## How it works

`main.ts` (Node 22, standard library only, deterministic, no network) holds a
bank of 14 original candidate lines exploring different comic mechanisms —
the accidental promotion, the hostile takeover, the filing system only a cat
would invent. Each candidate is scored deterministically against the judge's
published criteria, in order:

1. **On subject** — an out-of-office auto-reply, a cat, an owner on vacation
2. **Genuinely funny** — a concrete comic mechanism, not a mild pun
3. **Sounds like a cat** — feline habits, priorities, and self-importance
4. **Lands quickly** — one line, clean payoff at the end
5. **Fresh** — stock cat jokes and cliches are penalised hard

Concrete detail (a sunbeam with an appointment time, an urgent email batted
under the fridge) earns a specificity bonus. The winning line is written to
`/output/entry.txt` within the 1–200 character gate.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT
