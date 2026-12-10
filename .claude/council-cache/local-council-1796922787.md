# Local council: systemic soulslike tactics (Elden Ring-style progression)

**Question:** Tile-based tactics with deterministic, telegraphed, soulslike combat; any-order world with region dungeons/bosses; systemic build (interacting grid rules, trait-composed enemies, modular bosses, regions as rule modifiers, templated dungeons, tagged combinatorial abilities). How good is it, and what's the smallest prototype that proves it?

> **Local council**: these perspectives all come from Claude playing different roles, not from different AI vendors. Treat agreement as a shared starting point to pressure-test, not as independent confirmation.

Roles (user-chosen): Devil's Advocate, Simplicity Champion, Performance Optimizer, Maintainability Advocate.

## 🗳️ Devil's Advocate
**Position:** The three headline pillars conflict with each other. It's a 3-5 year scope presented as a 1-year project.
- In soulslikes the challenge is execution, but deterministic turn-based play has none. A loss means you solved the puzzle wrong, so retrying a 15-minute fight just to re-solve it is tedious. "Punishing" needs a clear definition.
- The niche is crowded: Into the Breach, Divinity: Original Sin 2, Shogun Showdown, Fights in Tight Spaces, Tactical Breach Wizards. Interacting grid rules and telegraphed enemies are the baseline for the genre. The only new part is the open world, which is content-heavy.
- Getting power from options instead of stats removes Elden Ring's safety valve, where a stuck player goes off and levels up. Letting players clear regions in any order means difficulty can't scale with progress, and you'll ship a single best route or combo.
- Making it systemic adds art and UI work: every rule × terrain state needs VFX and a preview. The outcome preview is effectively the product.
- Modular bosses are the part that sells the game, and they're the part you'd tune least.

**Alternatives:** a run-based structure where you pick a region each run and its modifier is the twist, or own it as "hard tactical puzzles" with instant rewind.
**Kill-test prototype:** one hand-made 8x8 arena, 1 hero with 4 abilities, 4 rules, 1 hand-made boss with 2 phases, full previews. Test with 3-5 outside players: does a loss feel like their own mistake, do they retry straight away, do they use at least 2 element interactions to win, and is the second attempt different from the first? Then add one region modifier and check whether the boss feels new.
**Confidence:** medium.

## 🗳️ Simplicity Champion
**Position:** The core is proven. The five generators exist to avoid authoring content, but each costs more to tune than the content it replaces. Prove one fight is fun before building any systemic layer.
- Six hand-made dungeons and four bosses take less work than a generator, a module system and the bots to balance them.
- Modular bosses are over-engineering. Script each boss and reuse the enemy-trait code.
- Keep region rules local to their region with no stacking. Regions playable in any order should all be the same difficulty.
- Balance bots are premature while the rules are still changing.
- Hard-code 3-5 interactions as plain if-statements. Add a reaction matrix only past about 10 rules, and tags only past about 20 abilities.

**Prototype:** a fixed 8x8 map, 1 unit with 4 abilities, 3 rules, 2 enemy types with intents, 1 scripted boss with 2 phases, a hover preview. Test: do you still want to fight it on attempt 10?
**Risk:** full information plus low RNG turns a fight into a puzzle, and a solved puzzle is dead.
**Confidence:** high.

## 🗳️ Performance Optimizer
**Position:** Frame rate isn't the risk on a tiny grid. Everything depends on one fast, deterministic, cloneable `simulate(state, action) -> (state', events)`.
- Previews mean simulating on every hover. Use flat struct-of-arrays state and bitmasks, keep engine nodes out of it, and aim for under ~0.1 ms per clone-and-resolve.
- Chain reactions need explicit phases and a worklist with an iteration cap instead of recursive event handlers, so loops like fire and ice can't run forever.
- Determinism has to be built in: integer math, iteration in index order, a seeded RNG only for generation, and a replay-hash test written before the second rule.
- Bots should be greedy and look one move ahead, plus a few scripted archetype bots that hunt for broken combos. Full tree search blows up.

**Prototype:** a headless sim with 3 rules, 2 bodies × 3 traits, 1 modular boss, 1 region modifier, the hash test, 1,000 seeded bot fights, and an ASCII view with previews.
**Risk:** coupling the sim to the engine. The renderer should play back the sim's event log rather than work out results itself.
**Confidence:** high (architecture only).

## 🗳️ Maintainability Advocate
**Position:** This works for a systems-minded solo dev only as one pure deterministic sim with data-driven content. Otherwise it becomes a tangle of interaction bugs.
- Previews must run the real sim on a copy of the state. Never write separate "predict" code.
- Use a fixed, documented phase pipeline (move → terrain reactions → statuses → deaths) and a queue with a depth cap for chain reactions.
- Traits, modules, regions and tags are data records hooked onto shared events. A region is a set of parameter overrides, not `if swamp` branches.
- Golden ASCII tests with one fixture per pair of rules, invariants checked across bot runs, and a rules version stored in save files.

**Prototype test:** add rule #5 and trait #4. The number of existing files you have to touch should be close to zero.
**Risks:** you need one central rule for how a telegraphed intent re-targets when its target moves or dies. Systems-heavy doesn't mean less work: it shifts the work into tools such as a board editor, an event-log viewer and a bot harness.
**Confidence:** high.

## 🧭 Synthesis (angles, not consensus)

**Shared starting points (a common prior to stress-test, not corroboration):**
- The first prototype is one arena and one boss, with no overworld, generation or progression.
- Previews must come from the real deterministic sim.
- "Systemic" moves the work around rather than removing it.

All four members are the same model, and none checked the 2026 Steam market.

**Genuine tensions:**
- *Build the engine first or the fun first?* Performance and Maintainability say to start with the headless sim, hash tests and data-driven hooks. Simplicity and the Devil's Advocate say to start with one scripted boss in plain if-statements, and that bots and generators are premature. These are different first months.
- *Modular vs scripted bosses.* Simplicity and the Devil's Advocate say to script them because bosses are what sells. Maintainability says to use the module format with an occasional scripted hook. The Devil's Advocate's market point favours scripting.

**Blind spots:**
- The determinism vs replay problem: retrying a solved puzzle is boring. Only the Simplicity Champion and the Devil's Advocate raised it, and the architecture-first members' plans don't address it. A fast sim doesn't make attempt 10 interesting.
- Intent re-targeting (Maintainability) and the cost of art and VFX for every rule state (Devil's Advocate) were each raised by only one member.
- Not covered by anyone: the length of the retry loop (rewind, checkpoints between phases), and test players other than you.

**Suggested direction:** Build the Devil's Advocate's kill-test prototype: a single 8x8 arena, one hand-scripted 2-phase boss, 4 rules and full previews. Write it as a small pure `step(state, action) -> (state, events)` function. That costs nothing extra now and keeps the Performance and Maintainability path open. Skip bots, generators, modules and tags until the fight passes the outside-player test. Then add one region modifier and see whether the same boss feels like a new fight. If it does, the systemic premise holds. If it doesn't, switch to the run-based or "hard tactical puzzle" version.
