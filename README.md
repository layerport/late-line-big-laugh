# Late Line, Big Laugh

[![make.fun](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/layerport/late-line-big-laugh/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/layerport/late-line-big-laugh/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

Entry for the [Late Line, Big Laugh](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` (Node 22, TypeScript run as-is) writes a single line — a funny
excuse for being late to work — to `/output/entry.txt`.

The excuse: the lift turns up, opens its doors, takes one look at me, and
leaves without me. One line, no trailing newline.

The entry line is 74 characters long:

> Sorry I'm late — the lift arrived, opened, looked at me, and closed again.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: every run writes the exact same bytes.

## License

MIT — see [LICENSE](LICENSE).
