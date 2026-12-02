// rubiks-cube-solver-01 entry: Herbert Kociemba's two-phase algorithm as make.fun's
// own two-phase 1.0.0 ships it in this competition's kit (twophase.mjs, cube.mjs;
// MIT, see NOTICE), with one change of driver: where the baseline stops at its
// first solution of at most 22 moves, this entry keeps searching for shorter
// solutions until a fixed node budget is spent, then writes the shortest it found.
// The budget is a node count, never the clock, so two executions write the same
// bytes; a cube whose budget runs out before any solution falls back to the
// baseline's first solution, so every instance is always answered.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Nodes per cube, fixed: ~0.6 s a cube on the machine it was tuned on, the whole
// set of ten in ~8 s including the tables, far inside the 60 s wall budget.
const NODES_PER_CUBE = 10_000_000;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let { moves } = solve(cube, { maxLength: 22, first: false, nodes: NODES_PER_CUBE });
  if (moves === null) moves = solve(cube, { maxLength: 22, first: true }).moves ?? [];
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
