// Last Cookie Excuse, second attempt.
//
// The first version (a brother charging five dollars) scored 40.54%
// in round 1: a flat excuse with no surprising turn. For this rebuild
// I re-swept the whole visible field (6,478 artifact texts) instead of
// reusing the old shortlist. Santa (~1,597), evidence/witness (~901),
// crumbs, quality control, lonely-cookie and eleven-cookies lines are
// saturated, and several tempting angles turned out to be taken
// already: freezing it for next year, wrapping it as next year's
// present, an uncle dipping it in gravy, a sister naming it as a pet.
//
// The empty corner was the person the cookie was saved for. Nobody in
// the field saved it for the mailman, and nobody's saved-for person
// had quietly retired months ago. That gives the line its turn: a
// kind, specific setup (our mailman of 30 years) undercut at the very
// end by one concrete detail (he retired in March).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I ate the last Christmas cookie Mom saved for our mailman of 30 years; he retired in March.";

// The gate only judges 1-120 characters; fail loudly here rather than
// silently shipping an invalid entry if the line is ever edited longer.
if (excuse.length < 1 || excuse.length > 120) {
  throw new Error(`excuse must be 1-120 characters, got ${excuse.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
