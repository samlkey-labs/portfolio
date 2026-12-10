# Local council: Brotato-style wave battler with an MMORPG twist

**Question:** Brotato-esque wave battler with an MMORPG twist (classes, gear, specs, talents). Realistically, how good is this idea?

> **Local council**: these perspectives all come from Claude playing different roles, not from different AI vendors. Treat agreement as a shared starting point to pressure-test, not as independent confirmation.

Roles: Devil's Advocate, Simplicity Champion, Security Auditor, Scalability Architect (the plugin's default four; the last two are code-review lenses, so they mostly covered the "real online" reading).

## 🗳️ Devil's Advocate

**Position:** As pitched, this is Brotato with MMO labels, which isn't a real genre merge, and the market already has plenty of those. Real online play makes it a different project. Keep the MMO *encounter* (raid-boss mechanics) and drop the MMO *progression*.

- The single-player version already exists: Soulstone Survivors, Halls of Torment, Death Must Die and Brotato's 60+ characters. ARPG progression is the most common addition to survivors-likes.
- Gear and talents that persist between runs fight the core loop. Brotato works because each build is thrown away at the end of the run.
- Specs don't fit auto-attack. There is no rotation and no one for a healer to heal, so specs collapse into stat multipliers.
- Classes × specs × talents × gear slots multiplies the balance and art work.
- Online play needs netcode for hundreds of enemies, servers, enough players to fill matchmaking, and anti-cheat.

**Alternative:** make every wave a raid encounter, with telegraphed AoEs, boss phases, stack/spread mechanics and enrage timers. Auto-attack makes positioning the whole game, and positioning is exactly what raid mechanics test. "Has talents" doesn't make a trailer.
**Risks:** "Genre merges work" is survivorship bias. Slay the Spire, Vampire Survivors and Balatro merged *loops*, while this merges a loop with *menus*. The MMORPG tag attracts the wrong audience, who will review-bomb it. Scope creep: bags, trading, guilds.
**Confidence:** medium.

## 🗳️ Simplicity Champion

**Position:** The core loop is sound and cheap to build, but this stacks four progression systems on a genre whose appeal is one decision type per run. Drop real online play, keep one system and make it great.

- Brotato already has classes, gear and specs: characters, items and stat builds. Only talents and the class/spec split are new, so check that they add a decision the shop doesn't already offer.
- Four systems means four balance surfaces multiplied together. Pick a single axis, for example "class = character, talents replace the shop's stat items".
- Gear that carries over makes runs trivial. Meta-unlocks that add to the item pool are simpler.
- **Smallest prototype:** 3 classes with a tank/healer/DPS fantasy, one small talent pick every few waves, and the normal shop. If that isn't fun within two weeks, more systems won't save it.

**Risks:** Players read the MMO *fantasy* from class identity alone, while the MMO *systems* are where the cost is. In solo play, a healer or tank class forces you to add pets or summons, which is an extra AI system nobody planned. Downtime grows from about 15 seconds of shop to three menus between waves.
**Confidence:** medium.

## 🗳️ Security Auditor

**Position:** With single-player MMO progression, security barely matters. A real online game with persistent characters is the most dangerous reading, because the gear economy becomes the reason people attack it.

- Offline: let players edit saves and use Cheat Engine. Don't build anti-tamper. Skip online leaderboards, or label them unverified.
- Online: everything has to be server-authoritative, with hundreds of entities simulated on the server per second.
- Persistent, visible gear brings duping, botting and real-money trading. An auto-attack wave game is unusually easy to bot.
- A live service means accounts, a backend, DDoS exposure, GDPR obligations and moderation.
- Middle ground: 2-4 player co-op with one player hosting, non-tradeable progress, and MMO party roles without a hostile economy.

**Risks:** Write down offline vs online now. If you add trading or a shared hub later, every existing save is untrusted.
**Confidence:** high.

## 🗳️ Scalability Architect

**Position:** Single-player MMO-style progression has no infrastructure cost. A persistent online MMO is the wrong project for a solo dev selling a one-time purchase.

- Offline: local saves plus Steam Cloud, and costs stay flat whether you sell 10 or 10,000 copies. What doesn't scale is content, so define classes, talents and gear as data tables.
- Online: costs grow with how many people are playing at once, against one-time sales. That combination is how small online games die.
- If you add online play, use session co-op (the Risk of Rain 2 / Deep Rock model), not a shared world.
- Cheap way to feel like an MMO: per-class leaderboards and shared builds through Steam UGC.
- Profile chains of proc effects early ("on hit, spawn X, which on hit...").

**Risks:** Adding an authoritative server later is close to a rewrite, so decide before you write combat code.
**Confidence:** high.

## 🧭 Synthesis (angles, not consensus)

**Shared starting points (a common prior to stress-test, not corroboration):**
- Don't build real online play. Single-player plus optional session co-op is the ceiling.
- Four stacked progression systems is too many. The survivors-like market is crowded.
- Gear that persists between runs works against the roguelite reset.

All four members are the same model working from the same training data, which ends before 2026. None of them checked current Steam data, so "crowded" and "already done" are unverified.

**Genuine tensions:**
- *Where the MMO flavour should live.* Simplicity says class identity (the tank/healer/DPS fantasy). Devil's Advocate says the encounters (raid mechanics), and argues specs don't work with auto-attack. These lead to different games.
- *How good the idea is.* Simplicity: sound loop, cut it down. Devil's Advocate: not new as pitched.

**Blind spots:**
- Healer and tank classes have nothing to do in solo play. Simplicity raised this, and the others' plans would run into it. Raid-style encounters or co-op would solve it.
- Not covered by anyone: art direction and game feel, which sell survivors-likes more than systems do. Also how you would find players and test the hook cheaply, for example with a Steam page and capsule art before writing code.

**Suggested direction:** Keep it single-player. Prototype raid encounters with three role-flavoured classes: a positioning-heavy wave battler where each class reads as tank, healer or DPS through its mechanics. Healer could mean sustain zones, tank could mean taunting elites away from objectives. Add one small talent pick per few waves and keep the existing shop. Skip gear slots and persistent loot. That combines the Devil's Advocate's hook with the Simplicity cut, and stays clear of the problems the Security and Scalability members raised. The real uncertainty is whether "raid mechanics in a survivors-like" already exists on Steam, so check that before building.
