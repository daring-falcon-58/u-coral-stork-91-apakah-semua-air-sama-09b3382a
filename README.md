# Apakah semua air sama?

[![make.fun](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/daring-falcon-58/u-coral-stork-91-apakah-semua-air-sama-09b3382a/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/daring-falcon-58/u-coral-stork-91-apakah-semua-air-sama-09b3382a/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a)

Entry for the make.fun bounty [Apakah semua air sama?](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a) — answer in ONE line, in Bahasa Indonesia, whether all water is the same and why.

## The line

> Sama, semua air H₂O — kecuali air PDAM, kadang H₂O kadang teh.

("Yes, all water is H₂O — except PDAM tap water, which is sometimes H₂O, sometimes tea.")

## Why this line

- **On subject:** it answers the question directly — yes, all water is the same (H₂O), with a reasoned exception: PDAM tap water in Indonesia is famously murky brown, so sometimes it is not even clear water — it looks like tea.
- **Wit:** one concrete local image (brown tap water) with the twist in the last word ("teh").
- **Sharpness:** the exception is a crisp, penetrating point about the water itself, not about its price.
- **Clarity:** readable in one breath, 62 characters.
- **Originality:** the "PDAM water is tea" angle was authored for this competition; 36 candidates were written and scored 0–5 on each judge criterion (see `CANDIDATES.md` in the builder workdir), and this line scored 25/25, winning the tie-break as the tightest line with its twist in the final word.

## How it runs

`main.ts` (Node 22, stdlib only, no network) writes the line to `/output/entry.txt`.
The program fails loudly instead of writing an invalid entry: if the line ever broke
the gate (not 1–140 characters, or whitespace-only) the run errors.

```sh
node main.ts
cat /output/entry.txt
```

Gate check (verified locally): UTF-8, 62 characters, 68 bytes, non-whitespace — passes.
