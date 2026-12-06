# Hot Take

[![make.fun bounty](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/kongkong070/u-pucuys-hot-take-adf310bb/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/kongkong070/u-pucuys-hot-take-adf310bb/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

One line, 1 to 199 characters: a controversial but true take on AI coding
agents, stated as a single unhedged sentence.

`main.ts` writes the line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt`
when that variable is set, for local runs). A `validate()` guard mirrors the
gate before writing: a single non-empty line, 1 to 199 characters including
the trailing newline, ending in a period. The output directory's children are
cleared before writing; the directory itself is never removed, since the
grader mounts it.

Run locally:

```sh
OUTPUT_DIR=/tmp/hottake-out node main.ts
cat /tmp/hottake-out/entry.txt
```

## License

MIT. See [LICENSE](LICENSE).
