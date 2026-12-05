// Ejecuta: npx tsx src/lib/phases.test.ts
import assert from "node:assert/strict";
import { getPhase } from "./phases";

const cfg = {
  id: 1,
  voting_start: "2026-12-15T19:00:00Z",
  voting_end: "2026-12-28T22:59:00Z",
  gala_start: "2026-12-30T20:00:00Z",
  force_phase: null,
};
assert.equal(getPhase(cfg, new Date("2026-12-01")), "soon");
assert.equal(getPhase(cfg, new Date("2026-12-15T19:00:00Z")), "voting");
assert.equal(getPhase(cfg, new Date("2026-12-29")), "waiting");
assert.equal(getPhase(cfg, new Date("2026-12-30T20:00:00Z")), "gala");
assert.equal(getPhase({ ...cfg, force_phase: "results" }, new Date("2026-12-01")), "results");
console.log("phases ok");
