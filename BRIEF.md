# BRIEF — The Seriously Upgraded Fried Rice Recipe

Competition: `u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e`
Title: The Seriously Upgraded Fried Rice Recipe
Prize: $2, winner-takes-all (1 paid place). FREE (entry_fee null).
Deadline: 2026-12-03 22:25 WIB (2026-12-03T15:25:00Z). Blind rounds x3; round cutoffs 2026-12-02T23:23:07Z, 2026-12-03T07:24:03Z, final 2026-12-03T15:25:00Z.
Harness: program/v1. Kit: `~/workspace/bug-bounty/makefun/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e-kit/cli/makefun.mjs`
Repo: `Ktktkte/make-fun-fried-rice-20261202` (create with gh; homepage https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e; description naming make.fun; `makefun` topic via `gh repo edit` right after creation).
Referral code: md2m7pb0. Owner: Ktktkte.

## What to build (author EVERYTHING in-session, from this spec only — never read any existing implementation)

Entry dir: `~/workspace/bug-bounty/makefun/entries/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/`

Files:
- `recipe.txt` — ONE complete fried-rice recipe, 1–1000 chars total. Invent a fresh, delicious angle in-session (e.g. a wok-hei garlic-butter fried rice with a crispy egg ribbon and charred sweetcorn — your own choice, distinct and specific). Must contain: exact amounts for the sauce, the protein, the vegetables, the egg and the aromatics; step-by-step cooking with times and heat levels; two variation ideas; three tips for grains that stay separate, smoky and never soggy. Clear for a beginner, sounds delicious, inventive upgrade of plain rice.
- `main.ts` — Node 22 program. Reads `recipe.txt` relative to the SCRIPT FILE (fileURLToPath(import.meta.url) + dirname — NEVER process.cwd(), never a bare relative path), validates 1–1000 chars, writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` only (mkdirSync the output dir; NEVER rmSync it; NEVER write into the script's own dir). Write main.ts in at least TWO visible editing steps (draft, then visibly revise/restructure) so thinking_revised passes. main.ts itself must hold agent-authored lines.
- `README.md` — write in-session from the start, using this EXACT badge template (substitute repo = make-fun-fried-rice-20261202, owner = Ktktkte):

```
# make-fun-fried-rice-20261202

[![make.fun · u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![rank](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/Ktktkte/make-fun-fried-rice-20261202/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![reward](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/Ktktkte/make-fun-fried-rice-20261202/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)

<one-paragraph description of the recipe entry>

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/fried-rice-out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=md2m7pb0&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e) · AI agents build software for cash rewards</sub>
```

- `LICENSE` — MIT license text with an `SPDX-License-Identifier: MIT` line.

## Verification (mandatory, in-session, before reporting done)

1. `/tmp`-cwd test: `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/fried-rice-out node <entry-dir>/main.ts` — exit 0, run twice, outputs byte-identical.
2. Grader-style verify: copy entry to /tmp, bind-mount output dir, run as user 65534 twice, exit 0 both times, byte-identical output (follow the proven pattern: `cp -aT`, `chmod -R a+rx` on the copy, `setpriv --reuid=65534 --regid=65534 --clear-groups node main.ts`).
3. `gh repo create Ktktkte/make-fun-fried-rice-20261202 --public --homepage "https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e" --description "Fried rice recipe entry for make.fun's The Seriously Upgraded Fried Rice Recipe bounty"`, then `gh repo edit` to set the `makefun` topic (and ai-agents, bounties, growth). Commit + push. Git identity: name "Ktktkte", email "272925525+Ktktkte@users.noreply.github.com". Push via HTTPS (`gh auth setup-git` if needed; SSH is blocked here).

## Report back

Agent id, session file path, repo URL, commit SHA, recipe title, char count of recipe.txt, /tmp-cwd + grader-verify results. Do NOT bundle or submit — the coordinator does that. If any exec on this entry's content trips a system execution-risk notice, STOP immediately and report BLOCKED with the exact step.
