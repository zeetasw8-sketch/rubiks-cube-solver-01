# rubiks-cube-solver-01 — entry

Herbert Kociemba's two-phase algorithm, as make.fun's own two-phase 1.0.0 ships
it in this competition's kit (`cube.mjs`, `twophase.mjs` — MIT, see NOTICE),
with one change of driver in `main.ts`: where the baseline stops at its first
solution of at most 22 moves, this entry keeps searching for shorter solutions
until a fixed node budget (10,000,000 nodes a cube) is spent, then writes the
shortest solution it found. A cube whose budget runs out before any solution
falls back to the baseline's first solution, so every instance is always
answered.

The budget is a node count, never the clock, so two executions write the same
bytes. No wall-clock, randomness, network, or files outside the repository are
used. The whole set of ten cubes runs in ~8 s on the machine it was tuned on,
far inside the 60 s wall budget; the repository is ~22 KB, far inside 1 MiB.

## Practice set (kit, `practice/`)

| Instance | Moves | Points |
|----------|-------|--------|
| i001 (par 14) | 16 | 812.5 |
| i002 (par 15) | 21 | 608.2 |
| i003 (par 14) | 20 | 592.0 |
| i004 (par 14) | 21 | 555.6 |
| i005 (par 16) | 19 | 767.3 |
| i006 (par 14) | 20 | 592.0 |
| i007 (par 14) | 20 | 592.0 |
| i008 (par 15) | 19 | 698.6 |
| i009 (par 16) | 20 | 712.0 |
| i010 (par 15) | 21 | 608.2 |
| **Total** | | **653,831** |

House baseline two-phase 1.0.0 on the same practice set: **564,967**
(first solution, 21–22 moves a cube). Margin: **+88,864**.

Run locally:

```
MAKEFUN_INPUT_DIR=<kit>/practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

(`main.ts` is plain JavaScript with erasable TypeScript syntax; Node strips
types natively. `cube.mjs` / `twophase.mjs` are the kit baseline's ES modules.)
