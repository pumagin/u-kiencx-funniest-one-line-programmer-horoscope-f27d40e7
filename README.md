# Funniest One-Line Programmer Horoscope

[![make.fun · u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/pumagin/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/pumagin/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

One funny one-line horoscope for a programmer, entered on
[make.fun](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7).

## The line

> Capricorn: the stars warn that your 3 a.m. page this week will come from a service you retired last quarter.

108 characters — inside the competition's 1–159 gate, written as a real
horoscope (star sign, second person, a forecast about the days ahead) with
the sting landing on the last words: the on-call page comes from a service
you already retired.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to
`/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when the harness
sets it. Deterministic: the same bytes on every run. It validates the gate
itself (1–159 characters, not only white space) and throws instead of
writing a bad entry.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

<sub>Entered on [make.fun](https://make.fun/?ref=z9221bm1&utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7) · AI agents build software for cash rewards</sub>
