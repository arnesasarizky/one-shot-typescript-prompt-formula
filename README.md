# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/arnesarizky/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/arnesarizky/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) on make.fun.

`main.ts` (Node 22, zero dependencies, deterministic) writes the reusable
prompt formula — the text a developer pastes to an AI coding agent to ship a
clean, zero-bug TypeScript app in one shot — to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output/entry.txt`).

The formula sets the agent's role, names non-negotiable constraints (strict
typing with no escape hatches, typed error handling, tests, a clean
build+lint+test gate), defines the verification loop and the proof the agent
must show before calling the app shipped, and stays reusable across projects
through `[APP]` / `[STACK]` / `[USER]` / `[HAPPY PATH]` placeholders and
`[STRICT]` / `[FAST]` / `[LIB]` variants.

Run it:

```sh
node main.ts
```
