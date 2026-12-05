### What I did
- **The app left this repository.** `app/`, `application/`, `rust-toolchain.toml`,
  the release workflow and its two version scripts are gone; the app, its
  briefs and its history are in [Swarm](https://github.com/PeterPartridge/Swarm),
  renamed there from CoperativeAI. CI keeps only the `documents` job, which
  checks the framework itself. This record starts fresh — the old one, which
  mixed app and framework rounds, went to Swarm with the app.
- **The site is the framework's.** It no longer publishes the app's briefs,
  offers app downloads or shows app screenshots; one section says Swarm is
  built with the framework and links to it.
- **`INSTALL.md` covers only the framework.** The app's download, install and
  build guide became Swarm's README (Swarm PR #10).
- **The guardrails describe this repository.** `AGENTS.md` and `GEMINI.md`
  were generated from the app's brief and described the app; both are now
  hand-written for working on the framework, since the framework has no brief
  of its own to generate them from.
- **Every example that pointed at the app points at `example/`** — the
  command hints, `HOW-TO-USE.md`, the template procedures and `template/README.md`.
  Where the framework names the app in text it is emitted into projects with
  (`emit-guardrails`, `AGENTS.template.md`, `ai-only/README.md`), it now says
  Swarm.
- **Tidied after the move.** `.gitignore` loses its Rust and Cargo rules;
  `lint.test.mjs` uses a neutral `app/Shop/` fixture path instead of the old
  app's name. The repository has a description, the Pages site as its
  website, and the five topics from `package.json`. Locally: the merged
  branches and the leftover `app/` build output are gone, and the loose
  objects from the deletion were packed. This answers the debt item below
  about the `app/` folder surviving on disk.
- **`commands.test.mjs` keeps `application` in its list of real top-level
  folders, on purpose.** A command that still cited `application/…` would now
  fail that test, which is right; dropping it from the list would let the
  dead reference through unchecked.
- **Ready to publish to npm as `coperativeai`.** The docs, the site, the CLI's
  own help, the skills and `tools/QA.md` now say `npm install -g coperativeai`
  then `coperativeai init`, instead of `npx github:…`. `package.json` publishes
  exactly what `init` copies, plus the CLI and its four docs: it used to name
  the whole `.claude/` folder, which would have shipped a working copy's
  `settings.local.json`. A new test asks npm what it would publish and fails on
  anything else. Verified by packing, installing the tarball globally into a
  temporary prefix and running `coperativeai init` in an empty folder.

### What I could not do (and what you would need to tell me)
- **I did not publish.** `npm publish` runs under the owner's npm account, so
  it is theirs to run; until it has, every install instruction here points at
  a package the registry does not have.
- **The framework has no Project brief of its own,** so `AGENTS.md` and
  `GEMINI.md` are hand-written rather than generated. If you want them
  generated, the framework needs a brief first.
- **Old links break.** Anyone holding a link to an `app/` or `application/`
  file on this repository, or to a site page for one of the app's briefs, now
  gets a 404. GitHub does not redirect a moved path across repositories.

### Debt I left behind
- **`round-record-lint` only watches `app/`.** It decides a round happened when
  solution code under `app/` changed, and the framework has none, so CI here
  never asks for a record. The copy in `tools/` is the one every project
  receives from `init`, so changing what it watches is a change to every
  project, and needs deciding rather than patching. Its comment still names
  `app/CoperativeAI` as the example layout.

- **`tools/lint.test.mjs` still uses `app/CoperativeAI/...` as a fixture
  path.** The tests write those files into a temporary folder, so they still
  test the right thing; only the name is from the old layout.

- **The local `app/` folder survives on disk.** Its `node_modules` and Rust
  build cache are ignored by git, so removing the folder from the repository
  left them behind. Deleting them is a person's call.

- **Every framework change now needs a publish to reach anybody.** Before,
  `npx github:` read whatever was on `main`; now people get what was last
  published, so a merged fix does nothing until `npm version` and
  `npm publish` are run. Nothing automates that yet, and nothing notices when
  `main` and the registry have drifted apart.

- **`package.json`'s file list and `init`'s copy list are two lists.** The new
  test keeps them in step, but adding a folder to `init` means adding it in
  both places.

## 2026-10-27 — Procedure paths and quick fixes

### What I did
- **The procedures no longer send a project to paths it does not have.**
  `translate.md` linked `../../../template/ai-only/…` for the bridge and the
  spec shape, `build.md` said to create the code map from
  `template/ai-only/3-code-map.template.md`, and `pipeline.md` said framework
  assets "always live at the repo's `template/`". In a project made by
  `coperativeai init` none of those exist — the same breakage as the earlier
  `template/_forms/` one, one layer further in. They now name the project's own
  `ai-only/` and `_forms/`, with the repository's `template/` given only as
  "inside this repository".
- **A test that reads what a project receives.** `commands.test.mjs` now runs
  `init` and checks every Markdown link in the project's `ai-only/` lands inside
  the project on a real file, and that no `template/<file>` path is named except
  as this repository's layout. It failed on the six faults above before the fix.
- **Docs that had drifted.** "four commands" → six in `README.md`,
  `INSTALL.md` and the site; `INSTALL.md` now lists all six and says `init`
  installs them and that each points at a procedure; `HOW-TO-USE.md` says the
  forms come from the project's `_forms/`; `ai-only/README.md` points at
  `procedures/build.md` rather than the command file for the code-map rule.
- **The example caught up with the form.** `example/ClothingWebsite/userLogin.md`
  still asked the old `in-memory` and `tests` questions. Both headings now match
  `page.md`, and the `in-memory` answer is restated as the constraint the
  ClothingWebsite spec already carries "from the userLogin page brief": the
  typed password is never saved.

### What I could not do  (and what you would need to tell me)
- **The code-map surfaces and the `app/`-only round-record rule are not quick
  fixes.** Both ship Swarm's layout to every project, and changing what they
  watch changes every project, so they need deciding rather than patching.

### Debt I left behind
- **The new test checks backticked `template/<file>` paths by the words on the
  same line** ("inside this repository"). A sentence that wraps the qualifier
  onto the next line would be reported wrongly. That is a false alarm, not a
  missed fault, which is the safer way to be wrong, but it may still need a
  rewording one day.

- **Projects created before this fix keep the broken procedures.** `init` never
  overwrites, so the fix only reaches projects that run `init` afterwards. This
  is gap 7 (updates never reach existing projects).

## 2026-10-27 — Lean AI layer, step 2: the baseline

### What I did
- **Translated the example with today's procedures**, so there is something
  real to measure. `example/ai-only/Project_system.md` comes from the Project
  Brief, and `example/ai-only/ClothingWebsite/userLogin.md` from the login page.
  This also gives `example/` the translated spec it never had.
- **Measured what each step reads**, at four characters per token: always
  loaded ~1,340; translate project ~4,460; translate item ~4,050; build up to
  the plan ~11,100. The whole chain is **~21,000 tokens**. The read lists and
  the script are in the PR description.
- **The translation found four real gaps in the example**, now listed as Open
  Questions:
  - the MVP needs customers to register, but `CreateUser` is Admin-only;
  - nothing covers "see their account";
  - the Manager role is never used;
  - a logged-out customer is offered a password reset that needs a login.

### What I could not do  (and what you would need to tell me)
- **These are estimates, not tokenizer counts.** Exact counts need the API's
  token-counting endpoint and a key. The same estimator is used before and
  after, so the comparison holds.
- **The target is yours to set** now that the baseline exists.

### Debt I left behind
- **My earlier guess aimed at the wrong place.** The procedures are only about
  15% of the chain (~3,150 tokens). The biggest single read is
  `_forms/boilerplates.json` (~3,590 tokens, a third of the build step), read
  whole to resolve one preset and one baseline. Build also re-reads the Project
  Brief (~1,260) for deliverables the Digest already carries. Trimming the
  procedures alone cannot reach a large cut.

- **The example's four open questions are real gaps in a worked example
  people copy.** Answering them is Product's job, not mine, so they stay open.

## 2026-10-27 — Lean AI layer, steps 3–8 (Deliverable 1)

### What I did
- **A spec format for the AI, checked instead of read.**
  `ai-only/2-ai-system.template.md` is now the format: front matter, then one
  `key: value [source]` line per fact, from a fixed set of keys. Every line cites
  the brief answer it came from. A gap is `UNKNOWN: <question> [source]`, never a
  guess. Only a person turns it into `DEFERRED: … — owner: <name>`.
- **`tools/spec-lint.mjs`, the fourth check**, does the read-back people no
  longer do. It fails on:
  - a line with no source;
  - a source naming a question the brief doesn't have;
  - a fact citing an answer nobody gave;
  - a key the format doesn't list (read from the format's own table, so the two
    cannot drift);
  - prose where a line should be;
  - a preset that doesn't exist;
  - a deferral with no owner.

  `--ready <spec>` also fails on any open `UNKNOWN`, and `/build` runs it before
  planning. There are 15 tests, LF and CRLF. It is wired into `init`, the
  package, `npm run check`, CI and the starter `AGENTS.md`.
- **Items 1–3, as agreed:**
  - `/translate` writes `ai-only/<solution>/_solution.md` with only the named
    preset and baseline copied in, so builds never read `boilerplates.json`.
  - `/build` no longer re-reads the Project Brief.
  - The digest is its own file, `Project_digest.md`.
- **Lean procedures.**
  - Rewritten: `translate`, `build`, `pipeline`, `draft`, `emit-guardrails`, the
    starter `AGENTS.md` and `1-translate-for-ai.md`.
  - Every rule kept, each with a few words of reason. The longer *why* moved to
    `procedures/README.md`, which only people read.
  - A token budget per procedure in `commands.test.mjs`; it may only come down,
    and was mutation-checked to fail.
- **The approval card.** `/build`'s plan opens with ten plain-English lines for
  a person, ending `Unknowns: 0`. `/translate` no longer writes a plan, so there
  is one plan, not two.
- **The promise changed, in the docs:** people can read anything in `ai-only/`
  and nobody has to; the checks do the routine reading. Updated: README
  (workflow, and the reasoning under *Decisions taken deliberately*),
  `HOW-TO-USE.md`, `ai-only/README.md`, `template/README.md`, `tools/QA.md`
  scenarios 3–4, the CLI's next steps, and the translate skill's description.
- **Re-translated the example** in the new format: digest, system,
  ClothingWebsite's `_solution.md`, and the login page. All pass `spec-lint`.
  The login page is correctly not ready, with three open unknowns.
- **Measured** (characters ÷ 4), the same chain as the baseline plus the new
  solution translation:

  | Step | Before | After |
  |---|---|---|
  | always loaded | 1,340 | 890 |
  | translate project | 4,460 | 2,770 |
  | translate solution | — | 3,000 |
  | translate item | 4,050 | 2,640 |
  | build to plan | 11,100 | 3,570 |
  | **total** | **20,950** | **12,860** |

  That is **39% less** across the chain, and 68% less on the build step.

### What I could not do  (and what you would need to tell me)
- **The target was 40%; this measures 39%.** The estimate is characters ÷ 4,
  not a tokenizer, so one point is inside its error, but I won't call it met.
  The remaining cut would come from trimming the format's worked example, which
  helps a model follow it. I'd rather keep it. Whether 39% is done is your call.
- **QA scenarios 1–4 have not been run by a person against a real agent.** I
  followed the new translate procedure myself to produce the example, and
  `--ready` refuses the login page as scenario 4 expects. An agent judging its
  own output is a weak check, though.
- **One commit, not one per step.** The steps touched the same files
  (`commands.test.mjs`, the procedures), so they could not be split cleanly
  without interactive staging.

### Debt I left behind
- **Existing projects keep the old format.** `init` never overwrites. A project
  created earlier has `Project_system.md` with a digest inside, and the new
  `build.md` will not reach it, because it never receives the new `build.md`
  either. This is gap 7, and it is now sharper: the format changed underneath.

- **Only the example's login page and one solution are translated.**
  ClothingAPI, ClothingDatabase and their items have no specs yet. Translating
  them was not needed to measure, and doing it would be scope I wasn't asked for.

- **Build still reads a whole JSON brief to learn a dependency's status.** That
  is about 560 tokens for `Login.json`. A status flag on `brief-lint` would
  remove it.

- **`translate.md` carries a `node -e` one-liner to read two preset entries.**
  It works with any agent that can run Node, but it is a command inside a
  procedure. A small script would be cleaner, at the cost of a fifth file in the
  copy lists.

- **The copy lists grew again.** `spec-lint.mjs` had to be added to
  `bin/coperativeai.mjs`, `package.json`, `commands.test.mjs`, the starter
  `AGENTS.md` and CI: five places for one file.

## 2026-10-27 — Lean AI layer, A–C: the push to 50%

### What I did
- **A: builds stop reading whole briefs.**
  - Item specs now copy the brief's `deliverable` and `depends-on` into their
    front matter, and `spec-lint` fails if either drifts from the brief.
  - `node tools/brief-lint.mjs --status <brief…>` prints one line per brief, so
    `/build` learns a dependency's status without reading the file.
  - Tests for both were written first and failed first: three for `--status`
    and four for the drift check.
- **B: one place for each rule.**
  - `translate.md` and the format document repeated the same rules and were read
    together on every translate, three times per item.
  - Each rule now lives once: the format holds the line grammar, the keys and
    the example; the procedure holds routing and steps.
- **C: `build.md` trimmed**, and the starter `AGENTS.md` lost two lines that
  repeated what the procedures say.
- **Kept two copies of one paragraph in step.** The emit procedure now writes the
  same "What this file cannot give you" paragraph as the starter `AGENTS.md`;
  they had drifted.
- **Lowered the token budgets** in `commands.test.mjs` to lock the gains in.
- **Measured** (characters ÷ 4):

  | Step | Before | After |
  |---|---|---|
  | always loaded | 1,340 | 825 |
  | translate project | 4,460 | 2,440 |
  | translate solution | — | 2,660 |
  | translate item | 4,050 | 2,300 |
  | build to plan | 11,100 | 2,330 |
  | **total** | **20,950** | **10,550** |

  That is **50% less**. Counting what `spec-lint --ready` and
  `brief-lint --status` print adds about 60 tokens, which makes it about 49.5%.

### What I could not do  (and what you would need to tell me)
- **The estimate cannot separate 49.5% from 50%.** Exact counts need the API's
  token-counting endpoint and your key.
- **QA scenarios 1–4 are still not run by a person** against a real agent.

### Debt I left behind
- **I broke spec-lint and caught it myself.** Renaming the format's heading to
  `## Keys: only these` left `spec-lint` with no keys. It failed loudly ("no key
  table"), which is the right failure, and now matches the word rather than the
  whole heading. No test pinned the heading's exact wording; one could.

- **`/build` still edits the brief to set `status: built`**, so the full round
  (not just the plan) still opens the brief once. The measurement stops at the
  plan, as the baseline did.

- **`brief-lint` now has two jobs:** checking deliverables, and reporting status.
  Both read the same front matter, but if it grows a third, it should be split.

## 2026-10-27 — Deliverable 2: QA sign-off

### What I did
- **QA has a track of its own, owned by a person.**
  - `_forms/qa-review.md` holds the six questions QA answers before work starts,
    one review per item, at `qa/<solution>/<item>.md`, with `status: happy` when
    QA is.
  - `qa/regression.md` is QA's suite: ID, what it proves, the item, manual or
    automated, steps, expected result, and where the automation lives.
  - `qa/signoff.md` is where QA signs a deliverable off.
  - `init` gives every new project the last two.
- **`/qa`, the AI's only way in, and only when QA asks.** It writes the
  automation (in the solution's repo, named after the test's ID, testing from
  the outside) and the manual scripts QA asked for, and runs the suite. Rules:
  - It plans first with the approval card.
  - Any app change a test needs is listed separately.
  - It never fixes a failure, in the test or the app.
  - It never writes in `signoff.md`.
  - It does not read the AI's item specs or the code map: it tests what the
    brief promised, not what was built.
- **Kept apart from the build.** `translate`, `build`, the starter `AGENTS.md`
  and emitted guardrails all say not to read `qa/`. `/build` now stops at the
  end of a deliverable *and waits for QA's sign-off*. `/pipeline` runs a
  solution's `regression` command on every PR, and the solution form gained that
  command.
- **Checked, in `brief-lint`.** It reads people's documents against the Project
  Brief, which these are, and putting the checks there avoided a fifth set of
  copy-list edits. It fails on:
  - two tests sharing an ID;
  - a kind that is neither manual nor automated;
  - a test of an item that does not exist;
  - automation that does not exist;
  - a review of a missing item;
  - a sign-off for a deliverable the brief does not list, or that nobody signed.

  It notes automated tests not automated yet, and says which deliverables are
  built and waiting on QA, or signed off and when. It leaves a project with no
  `qa/` alone. There are 12 tests, written first.
- **Docs:** a QA sign-off section in the README and `HOW-TO-USE.md`, `/qa` in
  every command list, seven commands where it said six, the layout in
  `template/README.md`, the reasoning in `procedures/README.md`, and scenario 7
  in `tools/QA.md`.
- **The token budgets held.** The new table rows pushed the starter `AGENTS.md`
  and `emit-guardrails.md` over. I trimmed them and moved two reasons to the
  README rather than raising the ceilings.

### What I could not do  (and what you would need to tell me)
- **I used my defaults on two open questions:**
  - QA signs off Product's deliverables rather than having deliverables of its
    own;
  - regression automation lives in each solution's repo, under
    `tests/regression/`.

  Either is a small change if you decide otherwise.
- **QA scenarios 1–7 have not been run by a person** against a real agent.
- **The example project has no QA review or regression rows.** Writing QA's
  answers for it would be me answering as QA. A person should write them, or
  tell me to draft them marked as drafted.

### Debt I left behind
- **The separation rule is written, not enforced.** Nothing stops an agent
  reading `qa/`. Real enforcement is not giving the builder access to the
  folder, which belongs in Swarm's per-agent permissions (already an open design
  item there).

- **`brief-lint` now does three jobs:** deliverables, status, and QA's documents.
  I said it should be split at a third. It still reads one set of documents
  against one brief, but the file is getting long. Splitting it would bring back
  the five-place copy-list problem, which is worth fixing first.

- **Regression tests are linked to items, not to the brief's acceptance checks.**
  A suite can't yet show that every check QA cares about has a test. That is gap
  6 (traceability) from the review.

- **Swarm's Test area should read `qa/`**, not keep a second copy of the suite.
  That work belongs in the Swarm repository.

## 2026-10-27 — One copy list

### What I did
- **`init` copies what `package.json` publishes, and nothing else.**
  `bin/layout.mjs` derives the copy list from `files`:
  - `template/<path>` lands at `<path>`;
  - `template/<name>.template.md` lands at `<name>.md`;
  - `.claude/` and `tools/` land where they are;
  - the CLI and docs are published but not copied.

  The two lists that had to be kept in step are now one. The derived list
  matched the old one exactly, plus the new runner.
- **`tools/check.mjs` runs every `*-lint.mjs` beside it.** All of them, always:
  a failure does not stop the rest. `package.json` publishes `tools/*-lint.mjs`.
  `npm run check`, CI, the starter `AGENTS.md`, the CLI's next steps and the
  docs name that one command. Two tests, written first, give it a check no list
  names and a failing check followed by a passing one.
- **Adding a check is now adding a file.** It used to mean five edits. The
  fresh-project test finds the checks by file name rather than from a list, and
  a mutation check confirmed it fails ("tools/brief-lint.mjs is missing from a
  fresh project") when `package.json` stops publishing them.

### What I could not do  (and what you would need to tell me)
- **CI still runs `round-record-lint` a second time**, with `--since`, because
  only it can ask "did this change bring a record?", and that needs the pull
  request's base. One special case, said so in the workflow.

### Debt I left behind
- **Splitting `brief-lint` is now cheap**, but not done: it wasn't asked for. A
  new `qa-lint.mjs` would run everywhere with no other edits.

- **The `*-lint.mjs` naming is now load-bearing.** A check named anything else
  silently doesn't run. This is written in `check.mjs` and `AGENTS.md`, not
  enforced. A test that every `.mjs` in `tools/` is either a check, a test,
  `check.mjs` or listed as a helper would close it.

## 2026-10-27 — Gap 7: `coperativeai update`

### What I did
- **`coperativeai update [folder] [--dry-run]`** brings framework fixes into a
  project that already ran `init`, without losing anybody's work:
  - a missing file is added;
  - a framework file nobody changed is replaced;
  - an edited one is kept, with the new version beside it as `<file>.update`;
  - a file people fill in (the Project Brief, `AGENTS.md`, QA's suite and
    sign-off) is never touched once it differs from the blank form;
  - a file the framework dropped is reported, never deleted;
  - specs in the old format get the `/translate` steps that bring them up to
    date.
- **Ownership comes from where a file comes from in the template** (`ownerOf`
  in `bin/layout.mjs`), so there is no list to keep.
- **`.coperativeai.json`**, written by `init` and `update`, records a
  fingerprint of every file as installed. Fingerprints normalise line endings,
  so a Windows checkout is not mistaken for an edit.
- **Projects from before the record are recognised too.**
  `bin/known-versions.json` holds a fingerprint of every committed version of
  every file a project receives (167 versions of 38 files). It is generated by
  `tools/known-versions.mjs` from git history in under four seconds, and
  regenerated on every publish (`prepublishOnly`). A test checks the committed
  list against the history.
- **The starter `AGENTS.md` is replaced when its own header says it may be.**
  One written from the project's spec is left alone, with a pointer to
  `/emit-guardrails`.
- **Tests first:** 14 for `update` and the install record, each from the side
  of the person who owns the file. Checked for real against a project made by
  the CLI as it was this morning (commit `444f2f5`): 7 added, 12 updated, the one
  procedure I edited kept with a `.update`, the answered brief untouched, the
  old-format specs spotted; a second run changed nothing.
- **Docs:** README, INSTALL, HOW-TO-USE, the repo's `AGENTS.md`, and QA
  scenario 8.

### What I could not do  (and what you would need to tell me)
- **Old-format specs are reported, not converted.** Re-translating needs an AI,
  so `update` prints the steps.
- **Untested against Swarm**, the one real project built with the framework.
  Running `coperativeai update --dry-run` there would show what it would do,
  but that is another repository.

### Debt I left behind
- **`.update` files are left for a person to resolve.** Nothing lists the ones
  still lying around. A note from `check.mjs` would.

- **An edited file is reported as "kept yours" on every run**, and its `.update`
  is rewritten each time. That is a fair reminder, but noisy if a team keeps a
  procedure edited for good. A way to say "this one is ours now" would quiet it.

- **The version list is generated from this repository's history.** Copies of
  the framework that never went through it (a fork, or a hand-copied
  `template/`) are treated as edited. That is safe, but noisy for them.

## 2026-10-29 — Release 0.2.0, prepared

### What I did
- **Bumped `package.json` to 0.2.0.** The published 0.1.0 went out at 20:04 UTC
  on 27 October, before #19 merged at 20:52, so npm does not yet have #19–#23:
  - the procedure path fixes;
  - the Lean AI layer;
  - QA sign-off;
  - one copy list;
  - `coperativeai update`.
- **Regenerated `bin/known-versions.json`**: unchanged, already current.
- `npm test`: 112 pass. `node tools/check.mjs`: 4 checks pass.

### What I could not do  (and what you would need to tell me)
- **I did not publish.** `npm publish` runs under the owner's npm account. After
  this merges: `git pull`, then `npm publish` (which regenerates the version list
  first, through `prepublishOnly`).

### Debt I left behind
- **Nothing tells anyone when `main` and npm drift apart again.** This release
  exists because they did, unnoticed, for two days. A CI step comparing
  `package.json`'s version with `npm view coperativeai version` after a merge
  would say so.

## 2026-10-29 — Deliverable 3: two sign-offs

### What I did
- **Product and Developers each have their part, and each signs.**
  - `page.md` gains Product's `value` question ("What does this do for
    customers, and for the business?").
  - It also gains the Developers' questions: how can we do this, is there a
    better way, errors and scenarios, technical challenges, the tests the AI
    should create, and questions for Product.
  - Two front-matter fields hold the sign-offs: `product-signoff` (sign-off 1,
    the idea and use case) and `build-signoff` (sign-off 2, Dev and Product
    together).
  - The endpoint and model forms gain the same Developer questions and
    `buildSignoff`. They have no Product part, so Dev signs alone (the default I
    proposed).
- **A sign-off names its round:** `Sam 2026-10-30 round 1`. A brief changes by
  gaining change rounds, so a new round shows its missing sign-offs instead of
  carrying an old approval forward. People can read and write that by hand; no
  tooling is needed to sign.
- **`brief-lint --ready <brief>`, the gate `/build` asks before planning:** both
  sign-offs for the current round and QA's review `happy`. The builder gets
  QA's verdict, never QA's tests.
  - `brief-lint` also fails on a sign-off that is not a name, a date and a round,
    and on one for a round the brief does not have yet.
  - It notes what each item is waiting on, or that it is ready to build. A
    project with no `qa/` folder predates the track and is not nagged; the gate
    still holds there.
  - There are 11 tests, written first.
- **`/product`, the AI planning with Product.** At most five questions, multiple
  choice from the project's own users, roles and deliverables, and never about
  architecture. It drafts Parts 1–2 in Product's words, marked as drafted. Only
  Product accepts it and signs; the AI never signs. `/draft` now refuses to
  draft a sign-off too.
- **Docs:**
  - README: the item layout, the commands, and the reasons in
    `procedures/README.md`.
  - `HOW-TO-USE.md`: the item steps now go plan, sign, agree, sign, translate.
  - INSTALL, the site and the counts: eight commands.
  - `tools/QA.md`: scenario 9.
- **The token budgets held** by trimming `build.md`, `emit-guardrails.md` and
  `new-item.md` rather than raising them.

### What I could not do  (and what you would need to tell me)
- **The example briefs don't have the new questions or sign-offs.** Answering
  them would be me speaking as Product and as Developers. The example still
  passes every check, because it has no `qa/` folder.
- **No person has run QA scenario 9** (or 1–8) against a real agent.
- **This sits on the release branch (#24),** so #24 merges first. Deliverable 3
  is not in 0.2.0 unless #24 waits for it.

### Debt I left behind
- **A brief edited without adding a round keeps its sign-offs.** The round is
  the signal, and an edit that skips the change-round convention is invisible to
  it. A fingerprint of the signed parts would catch it, at the cost of a
  sign-off people cannot write by hand.

- **`brief-lint` now has four jobs:** deliverables, status, QA's documents and
  sign-offs. With one copy list, splitting it is cheap: a `signoff-lint.mjs`
  would run everywhere with no other edits. The pieces share item parsing,
  which would need a shared module first.

- **"Dev and Product" is not checked to be two people.** `build-signoff` needs
  only a name, a date and a round. That two names are there, and that one of
  them is Product, is trusted.

## 2026-10-29 — Gaps 5 and 6: trace and verify

### What I did
- **Every acceptance check has an ID**, `check: C1 …`, and **every test names the
  check it proves**, `userLogin#C2`. `/translate` numbers the checks from the
  brief's `tests` and the Developers' `ai-tests`, and keeps the IDs when it
  re-translates. `/build` names each test after its check.
- **`spec-lint` traces both directions** (gap 6). It searches the solution's
  code, found through the digest's `solution:` line, for `<item>#C<n>`:
  - a **built** item with a check no test names fails;
  - an item not built yet is noted;
  - a test naming a check the spec doesn't have fails, as a test of something
    nobody asked for, or of a check since removed;
  - a check with no ID, or an ID used twice, fails;
  - code that isn't checked out is said, not failed.

  It skips `ai-only/`, `qa/` and Markdown, so a round report quoting a tag
  doesn't count as a test. There are 7 tests, written first. The new check
  caught the example's three un-numbered checks, now `C1`–`C3`.
- **`/verify`, a second opinion** (gap 5). Ideally run in a fresh session or
  with another model. It runs the tests and gives each check a verdict
  (*proves*, *weak*, *missing* or *failing*), each citing a file and line. It
  looks for spec lines no check covers, reports under `## Verify <date>`, and
  never fixes anything.
- **Docs:** the README and `HOW-TO-USE.md` (command lists and the build steps),
  the reasons in `procedures/README.md`, nine commands where it said eight, and
  QA scenario 10.
- **The token budgets held**, by trimming `build.md`, `emit-guardrails.md` and
  the format document. I briefly raised `translate.md`'s budget, against my own
  rule, then put it back: the file fitted all along.

### What I could not do  (and what you would need to tell me)
- **The example's code isn't here** (`../clothing-website`), so its trace is
  "cannot trace", not a real result. Nothing in this repository exercises
  tracing against real code except the tests' fixtures.
- **Whether a test really proves its check is judgement.** `spec-lint` proves a
  test *names* a check. `/verify` and a person decide whether it would catch a
  break.
- **No person has run QA scenarios 1–10** against a real agent.

### Debt I left behind
- **The `solution:` line is parsed by its ` — ` separators.** The format document
  now fixes its shape, but a digest written another way gives "cannot trace",
  not an error. A dedicated `path:` key would be sturdier.

- **Tags are matched by item name alone.** Two solutions with an item of the same
  name are searched only within their own code, so they don't collide. A tag
  inside a string that happens to look like one would still count.

- **QA's regression tests are not traced to checks.** They link to an item, not a
  `C<n>`. That keeps QA independent of the AI's spec, which may be right; it
  means a suite can't yet show which checks QA covers.

## 2026-10-29 — Gap 8: commands for every agent

### What I did
- **The framework's commands in seven agents' own formats.** `bin/agents.mjs`
  holds one table of agents and where each reads its commands:
  - Claude Code: `.claude/`
  - Cursor: `.cursor/skills/<name>/SKILL.md`
  - Codex CLI: `.agents/skills/<name>/SKILL.md`
  - Gemini CLI: `.gemini/commands/<name>.toml`, with `{{args}}`
  - GitHub Copilot: `.github/prompts/<name>.prompt.md`
  - opencode: `.opencode/commands/<name>.md`, with `$ARGUMENTS`
  - Kiro CLI: `.kiro/prompts/<name>.md`

  The formats come from each agent's integration as GitHub's Spec Kit documents
  it, checked on 29 October. Copilot's and Gemini's fields were cross-checked
  against community guides, because Spec Kit's pages don't spell them out.
- **One source.** `tools/agent-commands.mjs` writes all 54 files (9 commands × 6
  agents) from `.claude/commands/`. Each is a pointer to the same procedure,
  with a "generated, don't edit" header. Where an agent passes no arguments
  (Cursor, Codex, Copilot, Kiro), the pointer takes them from the conversation.
  Descriptions are quoted, so a colon cannot break the front matter.
- **A project gets only the agents it asks for.** `coperativeai init --agents
  cursor,gemini` installs those, with `claude` as the default. The procedures,
  forms and checks arrive for every agent. The choice is recorded in
  `.coperativeai.json`, and `update` keeps it (or changes it with
  `--agents`). An unknown agent is refused, with the list of known ones.
- **Tests:**
  - the generated files match their source;
  - every one points at a procedure that exists;
  - `init` copies only the chosen agents;
  - an unknown agent is refused;
  - `update` remembers the choice.

  The last three were written first and failed first. A real run with
  `--agents cursor,gemini` gave a project with `.cursor/` and `.gemini/` and no
  `.claude/`, and a no-op `update`.
- **Docs:** a table of agents in the README (and the comparison row, now
  "seven, generated per tool from one source"), `HOW-TO-USE.md`, INSTALL,
  `ai-only/README.md`, the repo's `AGENTS.md` and `GEMINI.md`, and QA
  scenario 11.

### What I could not do  (and what you would need to tell me)
- **I couldn't run any of the six agents.** The files follow documented
  formats, but whether each agent picks them up as expected is QA scenario 11,
  for a person with that agent.
- **Copilot's mode key is unsettled.** Sources disagree on `mode:` versus the
  newer `agent:`, so the prompt files carry only `description`. They run in
  whatever mode the chat is in.
- **Spec Kit supports about 40 agents; this covers seven.** Adding one is a row
  in `bin/agents.mjs`, and a renderer if its format is new.

### Debt I left behind
- **The generated files must be regenerated by hand** after a command changes.
  The test fails until they are, which is loud, but it is a step people will
  hit.

- **Switching agents with `update --agents` reports the old agent's files** as
  "no longer part of the framework", and leaves them in place. That is safe, but
  the wording is for files the framework dropped, not for an agent the project
  dropped.

- **Kiro CLI gets prompts; Kiro the IDE still gets steering** (through
  `/emit-guardrails`), not commands. The two Kiros read different things.

## 2026-10-29 — Gap 9: debt flows back

### What I did
- **Every debt a build declares has an ID.** `/build` writes them as
  `- D<n>: …` under "Debt I left behind", numbering on from earlier rounds, and
  writes `Paid D<n>` when a round pays one.
- **People decide in the brief, in their words:**
  - a change round that names a debt schedules it, and needs the two sign-offs
    like any other round;
  - a new Part 5, accepted debt (`acceptedDebt` in JSON), says why a debt is
    fine for now. It is not a change round, so it needs no new sign-offs.
- **`spec-lint` keeps the books.** It notes each item's debt as open (nobody has
  decided), scheduled, accepted or paid. It fails on:
  - a brief naming a debt no build declared;
  - two debts with one ID;
  - debt written with no ID.

  "None" is still a fine answer. `spec-lint --debt` lists only the open debt,
  across the project. There are 9 tests, written first, two of them shapes that
  must keep passing.
- **`/debt` walks a person through it.** For each open debt it explains what it
  costs to leave, then offers: pay it down next, accept it, leave it, or
  something else. It drafts the round or the accepted line into the brief,
  marked as drafted, and never decides or signs. It opens a GitHub issue only
  when asked, with their yes to the title and text. Its agent command files
  were regenerated for all six agents.
- **One copy fewer.** `emit-guardrails.md` carried a verbatim copy of the
  procedures table, the third, so every new command meant three edits. It now
  points at the table in `procedures/README.md`. A test checks that the
  starter `AGENTS.md` and that README each list every procedure. This also
  freed about 150 tokens, and the budget is lowered to keep them.
- **Docs:** the README and `HOW-TO-USE.md` (declaring debt, the command
  lists), ten commands where it said nine, the reasons in
  `procedures/README.md`, and QA scenario 12.

### What I could not do  (and what you would need to tell me)
- **The framework's own `ROUND-RECORD.md` debt stays prose.** It is project-level
  debt, not an item's, so nothing schedules it yet. Turning those paragraphs into
  work items is still a person's job (or Swarm's).
- **No person has run QA scenarios 1–12** against a real agent.

### Debt I left behind
- **Debt IDs are per item.** `D2` means "D2 of this item". `spec-lint --debt`
  shows the item beside each, but a brief cannot schedule another item's debt.
  A cross-cutting debt would need declaring on each item it touches.

- **"Paid" is the build's own word.** `spec-lint` takes `Paid D<n>` on trust, as
  it takes a check's test on trust. `/verify` is where someone could ask whether
  the debt is really gone.

- **Opening a GitHub issue is the only tracker.** Jira, Linear and the rest would
  each need their own route. Swarm already maps to Jira.

## 2026-10-29 — Gap 13: what a brief change affects

### What I did
- **A spec is stale when an answer it cites now reads differently from when the
  spec was written.** Every spec line already names its source answer, and git
  holds that answer as of the spec's last commit. So `spec-lint` compares the
  two, ignoring spacing, for each line.
  - **Each run** notes each stale line: "line 5 cites [roles], which changed
    since this spec was written — re-translate".
  - **`--impact`** lists every stale spec across the project, with the answers
    that changed.
  - **`--ready`**, the gate `/build` runs, refuses a stale spec. Nothing is
    built from an old reading of the brief.
- **What counts as current:**
  - a spec changed since its last commit (just re-translated);
  - a spec never committed;
  - a project not in git, which cannot tell and says nothing.

  A change to a question no spec cites affects nothing, and is not reported.
  Edits not yet committed are seen.
- **Tests:** 6, written first. Two were shapes that must keep passing: a spec
  re-translated after the change, and a change to an uncited question. On this
  repository, `--impact` finds the example current, because git shows each spec
  was rewritten after the brief changes it cites.
- **Procedures:** `/translate` points at `--impact` after a brief change.
  `/build`'s `--ready` step now says "name what it reports", since it covers
  more than unknowns. Both stay within budget by merging lines, not adding them.
- **Docs:** the README (Iterations), `HOW-TO-USE.md` (Iterating), the reasons in
  `procedures/README.md`, and QA scenario 13.

### What I could not do  (and what you would need to tell me)
- **Impact is per answer, not per meaning.** Rewording an answer without
  changing what it says still flags the lines citing it. That is a false alarm
  people clear by re-translating, which is cheap; I chose noise over a miss.
- **Sign-offs are not reopened by a Project Brief change.** An item whose spec
  went stale needs re-translating before `/build`, but its sign-offs still
  stand. Whether a project-wide change should reopen them is a person's call.

### Debt I left behind
- **In a shallow clone, impact can see too little.** If a spec's last commit is
  outside the clone's history, the spec counts as never committed, and so as
  current. CI here fetches full history; projects' CI may not.

- **Every spec runs a few git commands.** That is fine at tens of specs. At
  hundreds it would want one `git log` for the whole project rather than one
  per spec.

- **Stale lines are found; missing ones are not.** A new answer that ought to
  add a line to a spec (a new role, say) is invisible to a check that starts
  from what the spec cites. `--impact` flags the digest when `roles` changes,
  but cannot say which item should now mention the new role.

## 2026-10-29 — Which changes reopen a sign-off (option c)

### What I did
- **Option c, as chosen.** A change after an item's build sign-off to any of
  these reopens that sign-off (sign-off 2, Dev and Product together):
  - the Project Brief's `roles`;
  - the Project Brief's `testing`;
  - the item's solution's `security`.

  `brief-lint --ready`, the gate `/build` asks, then waits on "Dev and
  Product's sign-off again — Project_brief.md#roles changed after <date>".
  Any other change means re-translating, not re-signing. Product's sign-off
  (the idea) is not reopened.
- **Told apart with git.** Each watched answer as of the end of the sign-off's
  day, against now. No git means no reopening.
- **One reading of a brief.** Reading an answer, now or at a commit, moved out of
  `spec-lint` into `tools/lib/answers.mjs`, which both checks import, rather than
  a second copy in `brief-lint`. `package.json` publishes `tools/lib`, so it
  travels into projects with the checks; the fresh-project test proves it.
- **Tests:** 5, written first. Two are shapes that must keep passing: an
  unrelated change reopens nothing, and a sign-off made after the change
  stands. Commit dates are set in the fixture, so "after" is a day, not a race.
- **Docs:** `page.md`'s sign-off guidance, the README, `HOW-TO-USE.md` and the
  reasons in `procedures/README.md`.

### What I could not do  (and what you would need to tell me)
- **A change made on the sign-off's own day, after the signing, is not caught.**
  A sign-off records a day, not a time, so the whole day counts as before it.

### Debt I left behind
- **A heredoc swallowed the shared module's regex backslashes**, and every
  spec-lint test failed until I fixed it by hand. The tests caught it at once.
  It is the same shell-escaping trap as before, now hit five times this
  session; writing code through the file tools instead of heredocs avoids it.

- **The three watched answers are fixed in code.** A project that keeps security
  rules somewhere else, or wants more answers watched, cannot say so yet.

## 2026-10-29 — Gap 12: enforcement without Swarm

### What I did
- **`tools/hooks/guard.mjs`, a Claude Code hook** run before and after every
  `Write` and `Edit` through `.claude/settings.json`. It holds the rules whose
  breaking cannot be undone by editing a file afterwards. It refuses:
  - **an AI-written sign-off:** any change to `product-signoff`,
    `build-signoff` or `buildSignoff`, in Markdown or JSON, whether by edit or
    by whole-file write;
  - **QA's verdict:** any change to a QA review's `status`, and any write to
    `qa/signoff.md`;
  - **a secret value:** a private key, or an AWS, GitHub, Slack, Anthropic,
    OpenAI, Stripe live or Google key. Only what the write *adds* counts, so a
    file already holding one (a fixture) can still be edited.

  After a spec in `ai-only/` is written, it runs `spec-lint` and hands back any
  errors in that spec.
- **The hook format came from Claude Code's own documentation:**
  - exec form `node` plus `args`;
  - `${CLAUDE_PROJECT_DIR}` expanded inside `args`;
  - no shell, so it works the same in Git Bash, PowerShell and on Unix;
  - exit 2 refuses a write, with the reason shown to the model.
- **It fails open.** Input it cannot read lets the action through.
- **Tests:** 11 in `tools/guard.test.mjs`, written first. Each rule is tested
  both ways: the write it stops, and the nearby write it must allow. Fake keys
  are assembled at run time, so the test file holds none. A further test shows
  a fresh project's guard refuses an AI sign-off, proving the hook travels and
  works where it lands. `npm test` and CI now run every `tools/*.test.mjs`
  rather than a list.
- **The honest paragraph changed.** The starter `AGENTS.md` and the emitted
  guardrails now say what the hooks enforce, and that the rest rests on the
  agent. A test keeps the two paragraphs identical. The starter also stopped
  saying "never author" briefs, which `/product` and `/debt` contradicted; it
  now says draft only when a procedure says, and never sign.
- **This repository runs the guard on itself** (`.claude/settings.json` is
  committed).
- **Docs:** README, `HOW-TO-USE.md` (the promises), the repo's `AGENTS.md`, the
  reasons in `procedures/README.md`, and QA scenario 14.

### What I could not do  (and what you would need to tell me)
- **Only Claude Code is enforced.** Cursor, Gemini CLI and Kiro have hook
  systems of their own; I didn't verify their formats, so they get none.
- **Plan approval is still not enforced.** A hook cannot tell a build that has
  been approved from one that hasn't, without an approval written somewhere a
  hook can read. That would need a new artefact, and it's a decision for you.
- **Reading `qa/` while building is still on trust.** A read hook cannot tell
  which procedure is running.

### Debt I left behind
- **A project that already has `.claude/settings.json` does not get the hooks.**
  `init` never overwrites, and `update` puts the new version beside it as
  `.update` for a person to merge. Many projects have one already (for
  permissions), so they may never notice the guard exists. A merge of the
  `hooks` key would fix it, at the cost of `update` editing a file people edit.

- **Secret detection is a list of known formats.** A password in a plain
  `password = "…"` line is not caught, on purpose: that pattern also matches test
  fixtures and examples, and a guard that blocks ordinary work gets switched off.

- **The guard runs `spec-lint` on the whole project after each spec write.** That
  is fine at tens of specs. With hundreds, it should lint just the one file.

## 2026-12-04 — The multi-repo plugin

### What I did
- **Reviewed the framework for multi-repo work.** It already records each
  solution's repo and local path, carries them into the digest, refuses a build
  whose repo is not checked out, and orders items across solutions with
  `depends-on`. Nothing helped anyone answer those questions, and nothing asked
  Product's project-level questions in conversation.
- **A procedure, `template/ai-only/procedures/repos.md`,** within a token budget
  of 825. It offers the sections first: technical always, with the Product brief,
  QA setup, both or neither. It asks who is answering and only asks each section
  of its owner. Questions go one at a time, answered by letter, in the order
  Product, technical, QA. It drafts into `platforms`, `repo-structure`,
  `solutions` and (if asked) Part 1, writes QA's choices above the table in
  `qa/regression.md`, and creates each missing solution folder with a blank
  `application-spec.json`. Technical only, with a blank brief, it still drafts
  one: Part 1 holds only what the person said, and the Product questions are
  offered at the end. It never edits a `filled` brief, signs, or creates a repo.
- **A Claude Code plugin, `plugins/multi-repo/`,** with one command,
  `/multi-repo:setup`, which points at the procedure, and a marketplace at
  `.claude-plugin/marketplace.json`.
- **`emit-guardrails.md` can write into a solution's repo,** with paths written
  from that repo, so the procedure's closing pointer is true.
- **Tests:** plugin commands now count as pointers everywhere commands and
  skills do (front matter, procedure exists, paths exist, no orphan procedure,
  pointer size), and a new test fails when a plugin folder is missing from the
  marketplace, a listing has no folder, or a manifest's name disagrees. Each was
  broken by hand and seen to fail. `npm test`: 172 pass. `npm run check`: 4
  passed.
- **Docs:** `INSTALL.md` (installing the plugin), `HOW-TO-USE.md` (setup step 1),
  `AGENTS.md`'s folder table, and the procedures README's table and reasons. The
  starter `AGENTS.md` lists the procedure; its header comment was shortened to
  stay within its budget.

### What I could not do  (and what you would need to tell me)
- **The plugin is not tested in a real Claude Code install.** The tests prove
  the wiring and the manifest fields; whether `/plugin install` accepts it needs
  someone to run the three commands in `INSTALL.md`.
- **The procedure is not tested with a real conversation,** as with every
  procedure (`tools/QA.md` says how by hand).
- **Other agents get no `/setup` command.** You chose a Claude Code plugin; the
  procedure is in the starter `AGENTS.md` table, so any agent can still be
  pointed at it.

### Debt I left behind
- **QA's automated tests live in each solution's own repo, where the building
  agent can read them.** That is how `/qa` works today, not only this plugin. The
  procedure offers a separate tests repo first, but `/qa` and `/pipeline` don't
  know about one yet, so its tests would not run in any pipeline automatically.

- **A separate tests repo is not a solution type.** It is recorded in
  `repo-structure` and in QA's block, not in `solutions`, because the brief was
  not to change. Making it a real solution (with its own pipeline) is a template
  change.

- **The guard hook does not run in a solution's own repo.** `/emit-guardrails`
  can now put the written rules there; the enforcement stays in the planning
  project's `.claude/settings.json`.

- **The procedure overlaps `/product` and `/draft`.** Users, the commercial
  reason and the drafted markers are asked or written in three places. If a
  fourth appears, those parts should move into one shared step.

- **The procedure is at 812 of its 825-token budget.** Another question means
  splitting the Product or QA section into its own procedure.

## 2026-12-04 — The multi-repo plugin: "all of them" can answer

### What I did
- `repos.md` now offers "all of them" when it asks who is answering, alongside
  Product, Developer and QA. That person owns every section, so every question
  is asked of them rather than listed for somebody else. The reason is in the
  procedures README. The procedure is at 823 of its 825-token budget.

### What I could not do  (and what you would need to tell me)
- Nothing outstanding. The change is a procedure's wording, so no test can show
  an agent honouring it; `npm test` proves the budget and the wiring.

### Debt I left behind
- **The procedure has 2 tokens of budget left.** The next question added to it
  means moving the Product or QA section into its own procedure first.

## 2026-12-04 — Questions that look like questions

### What I did
- **A shared `ai-only/procedures/asking.md`** says how every procedure asks a
  person something. Each question is a "Your turn" card, last in the message,
  with no preamble. Choices use the tool's own question prompt where there is one
  (AskUserQuestion in Claude Code), or a lettered list. Free-text answers go in
  an editor: the AI links the file, the person writes under each heading, saves
  and says "done", and what they wrote stays unmarked because it is theirs.
- **`repos.md`, `product.md` and `draft.md` point at it** instead of each
  describing its own question format. `draft.md`'s worked example moved into a
  sentence.
- **Tests:** a procedure is reachable if a pointer names it or a reachable
  procedure links it, so a shared part used only by orphaned procedures still
  fails. The starter `AGENTS.md` lists only entry points; the procedures README
  lists everything. `asking.md` has a budget of 350; `draft.md`'s came down to
  700 and `repos.md`'s to 820.
- **Docs:** the reasons in the procedures README, and `HOW-TO-USE.md`.

### What I could not do  (and what you would need to tell me)
- **I can't show it in a live run.** The card and the editor hand-off are
  instructions; whether an agent follows them is checked by running
  `/multi-repo:setup` (`tools/QA.md` says how by hand).
- **No editor is opened for the person.** A procedure can only link the file;
  how a click on it behaves depends on the app (the Claude desktop app opens it
  in its file pane, a terminal shows the path).

### Debt I left behind
- **Following a questioning procedure now reads one more file.** `asking.md` is
  about 337 tokens, so `/product` reads about 740 instead of 411 and `/draft`
  about 1,016 instead of 740. That buys one shared format; if it matters, the
  card could move into the AGENTS.md starter, which is read anyway.

- **The person's own answers are unmarked, so nothing shows which answers were
  typed in the editor and which came from chat.** That is deliberate (both are
  the person's), but `/translate` cannot tell the editor answers were never
  reviewed by a second person either.

## 2026-12-04 — A big box in the chat, not a trip to a file

### What I did
- **`asking.md` is simpler.** One question at a time, and nothing in the message
  but the question. A free-text question is a form in the chat (the Claude app's
  inline form) holding only the question and one large text box, with a short
  example as its placeholder. Tools without forms get a three-line "Your turn"
  card. Choices are unchanged: the tool's question prompt, or a lettered list.
- **The editor hand-off is gone.** Asking people to open the brief, write under
  headings and say "done" was more work than the question it replaced. `repos.md`
  and `product.md` no longer mention it, and answers are `> drafted` as before,
  because the AI writes them into the file.
- **Budgets came down:** `asking.md` 350 → 275 (it is ~260), `repos.md` 820 → 800.
- **Docs:** the reasons in the procedures README, and `HOW-TO-USE.md`.

### What I could not do  (and what you would need to tell me)
- **Only the Claude desktop app has the inline form.** The Claude Code CLI and
  other agents fall back to the card in chat, where the box is the normal
  message box.
- **Not seen in a live `/multi-repo:setup` run yet.** I showed a preview of the
  form in this session; whether a fresh session uses it is for a real run.

### Debt I left behind
- **The procedure names one app's widget in prose ("the inline form widget").**
  If the app renames it, the agent falls back to the card, which still works but
  loses the big box. Nothing tests for it, because nothing can without the app.

- **The previous round's debt about unmarked editor answers no longer applies:**
  every answer is written by the AI and marked `> drafted`.

## 2026-12-04 — Ask once, then move on

### What I did
- **In a real run the question appeared twice,** in the form and again in the
  chat text around it. `asking.md` now says each question is asked once, the
  form is the whole message with no text before or after it, and the next
  question follows an answer straight away with no acknowledgement. Trimmed to
  stay within its 275-token budget (~274).

### What I could not do  (and what you would need to tell me)
- **This is an instruction, so only a fresh run shows whether the agent keeps
  to it.** The app's own guidance tells agents to put explanation in text beside
  a form, which is likely why it wrote the question twice; the procedure now says
  otherwise in plain words.

### Debt I left behind
- **`asking.md` is at 274 of 275 tokens.** Any further rule about asking means
  cutting a word elsewhere in it first.

## 2026-12-04 — Fewer permission prompts during setup

### What I did
- **`/multi-repo:setup` pre-approves what it needs, for as long as it runs**
  (`allowed-tools` in the command's front matter): reading the project, the chat
  form tools, and writes to the three files its procedure fills in,
  `Project_brief.md`, `qa/regression.md` and `*/application-spec.json`. Nothing
  else is pre-approved: no shell, no other files. The guard hook still runs on
  every write, so an AI sign-off or a secret is refused as before.
- **A test keeps it that narrow.** It fails on a bare `Edit`/`Write`/`Bash`, on
  any shell command, and on a pre-approved write to a file the procedure never
  names. Each was tried by hand and failed. `npm test` passes.
- **`INSTALL.md`** says what it pre-approves.

### What I could not do  (and what you would need to tell me)
- **The setup session's transcript doesn't record which tools prompted,** so
  the list comes from what the procedure does, not from the prompts you saw. If
  something still asks, tell me which tool and I'll add it, if the procedure
  names it.
- **Not confirmed in a live run yet.**

### Debt I left behind
- **The rules use Claude Code's path patterns,** relative to the folder the
  session opened in. Opened anywhere but the project root, the writes would ask
  again (safe, but the prompts return).

- **Only the plugin's command has this.** `/product` and `/draft` in
  `.claude/commands/` still ask for each write.

## 2026-12-04 — A button to start the setup

### What I did
- **A "Start setup" button above the prompt box,** part of the `multi-repo`
  plugin itself (`hooks/register.tsx`), so everyone who installs the plugin gets
  it. It shows only in a project that has `ai-only/procedures/repos.md` and a
  brief that is `blank` or `drafted`, and not while a turn runs. Pressing it
  runs `/multi-repo:setup`; "Not now" hides it for the session.
- **Five tests in `hooks/register.test.tsx`,** run by `claude plugin test`:
  shown and runs the command, "Not now" runs nothing, and no button for a filled
  brief, a project without the framework, or a running turn. Making it ignore the
  brief's status failed the filled-brief test. `claude plugin validate` passes.
- **`INSTALL.md`** mentions the button.

### What I could not do  (and what you would need to tell me)
- **These tests don't run in `npm test` or CI.** They need Claude Code 2.1.321
  (the version inside the desktop app); the `claude` on this machine's PATH is
  2.1.261 and wrongly fails the plugin's checks, including on Claude Code's own
  example. CI has no Claude Code at all.
- **Not seen in the app yet.** The tests draw the button on the terminal and
  desktop surfaces; how it looks there is for a real session.

### Debt I left behind
- **The plugin's tests sit outside the repository's checks.** A change to the
  button can break it with `npm test` still green. Running `claude plugin test`
  in CI needs Claude Code installed there, at a version that supports mods.

- **The button only appears in Claude Code builds that load mods** (the desktop
  app's 2.1.321 does). Older builds ignore it and the command works as before.

- **The plugin has no version.** Claude Code uses the commit, which is what
  `claude plugin update` already relies on; a published release would want one.

## 2026-12-04 — Back to Claude Code's own question panel

### What I did
- **The chat form didn't work in use:** typing in its box filled the prompt bar
  instead of answering. `asking.md` now asks every question in the tool's own
  question prompt (AskUserQuestion in Claude Code), one per prompt, with no text
  beside it. A free-text question carries a short example and offers only "Skip
  for now" and "Not decided yet"; the answer is typed in the prompt's own box. A
  made-up answer is never an option. A skipped answer stays empty.
- **The plugin pre-approves `AskUserQuestion`** in place of the form tools, which
  it no longer uses.
- **Budget:** `asking.md` 275 → 255 (it is ~252).
- **Docs:** the reasons in the procedures README, `HOW-TO-USE.md`, `INSTALL.md`.

### What I could not do  (and what you would need to tell me)
- **The panel's typed-answer box can't be made larger from a plugin.** Its size
  is the app's. A plugin could catch free-text questions and draw its own larger
  box instead; that is a separate piece of work, not done here.

### Debt I left behind
- **A paragraph-length answer goes in a small box.** The panel suits short
  answers; purpose, users and deliverables can be longer than it shows at once.

## 2026-12-04 — An 8-line answer box for free-text questions

### What I did
- **The question panel's own text box can't be resized from a plugin,** so the
  `multi-repo` plugin now has its own. It registers an `answer_box` tool. When
  the AI calls it with a question and an example, the question shows above the
  prompt box with an 8-line text box (the example greyed in it), **Send** and
  **Skip for now**. Send hands the typed text back as the person's next message,
  so nothing waits on a person inside a hook; the AI ends its turn after asking.
  An empty Send says "Type an answer first, or skip it." and sends nothing. The
  Start setup button gives way while a question is showing.
- **`asking.md`:** free-text questions use an answer box tool when there is one,
  the question panel otherwise. Choices stay in the panel. ~253 of 255 tokens.
- **The plugin pre-approves `mcp__multi-repo__answer_box`.**
- **Four more plugin tests (nine in all):** the question and an 8-line box show
  on both surfaces, Send sends exactly what was typed (newlines kept), an empty
  Send sends nothing, Skip sends "Skip for now", and a call with no question is
  refused. Shrinking the box to one line failed the size test.
- **Docs:** the reasons in the procedures README, `HOW-TO-USE.md`, `INSTALL.md`.

### What I could not do  (and what you would need to tell me)
- **Not seen in the app yet.** The tests drive the box as the engine draws it;
  whether typing in it feels right in the desktop app is for a real session.
- **I couldn't make the question panel itself bigger.** A plugin can redraw it,
  but a test cannot see the app's own dialog, so I could not prove a change.

### Debt I left behind
- **A typed answer is held in session state as it is typed.** It survives a
  plugin reload, and is cleared on Send or Skip; a session that ends with a
  question open leaves nothing behind, but nor does it keep the draft.

- **The AI has to end its turn after asking.** The tool's result says so; if a
  model keeps talking instead, the box still works, but the conversation reads
  oddly until the answer arrives.

- **The plugin's tests still sit outside `npm test` and CI** (see the earlier
  round).

## 2026-12-04 — Send and Skip centred and spaced out

### What I did
- The answer box's **Send** and **Skip for now** now sit centred under the box,
  with the widest gap the app offers (`xl`) between them and a little space
  above. A plugin test checks the row is centred with that gap; left-aligning it
  failed the test.

### What I could not do  (and what you would need to tell me)
- **How wide `xl` looks is the app's to decide.** If it still reads as too close,
  the next step is fixed-width buttons or a spacer, which is a guess until seen.

### Debt I left behind
- None new. The plugin's tests still sit outside `npm test` and CI.

## 2026-12-04 — Enter starts a new line in the answer box

### What I did
- In the answer box, **Enter now adds a new line** and keeps the text; only the
  **Send** button sends. The hint beside the box reads "new line" instead of
  "submit". A plugin test types a line, presses Enter, and checks nothing was
  sent and the box holds the line plus a new one; Send then sends both lines.
  Making Enter send again failed that test. Ten plugin tests pass.
- **Docs:** `INSTALL.md` and `HOW-TO-USE.md` say so.

### What I could not do  (and what you would need to tell me)
- **The app makes Enter the box's submit key, and that can't be switched off.**
  The plugin answers it with a new line **at the end** of the text. Pressing
  Enter in the middle of a paragraph still adds the line at the end; the prompt
  box's own new-line key (usually Shift+Enter) puts one where the cursor is.

### Debt I left behind
- **Enter mid-text adds its line at the end, not at the cursor.** The plugin is
  told the text, not where the cursor is, so it cannot do better.

## 2026-12-04 — Shift+Enter for a new line; Enter does nothing

### What I did
- **Undid Enter-adds-a-new-line.** In use, the line was added but the cursor
  stayed where it was, and the "new line" label beside the box read as a button.
  Now Enter neither sends nor changes the text, the label beside the box is
  empty, and a dim line under the box says "Shift+Enter for a new line": the
  box's own new-line key, which moves the cursor with it. Only Send sends.
- **Test:** Enter leaves the text exactly as typed and sends nothing; the label
  is empty; the Shift+Enter hint shows. Making Enter change the text failed it.
  Ten plugin tests pass.
- **Docs:** `INSTALL.md` and `HOW-TO-USE.md`.

### What I could not do  (and what you would need to tell me)
- **Whether an empty label hides the Enter hint in the app.** The test proves
  the label is empty; if the app still draws something beside the box, tell me
  what it shows.
- **That Shift+Enter is the new-line key in every app.** It is in the Claude
  desktop app's prompt box, which the box follows; a terminal may use another.

### Debt I left behind
- The previous round's debt (Enter adds its line at the end) no longer applies:
  Enter adds nothing.

## 2026-12-05 — The answer box stops shaking; the Enter label stays

### What I did
- **The box no longer shakes while typing.** Every keystroke saved the text, and
  the drawing read that text back into the field, so each key redrew the whole
  box. The field now keeps what is typed itself; the saved text is read only
  when Send is pressed, and the "type an answer first" warning is cleared only
  when it is showing.
- **Removed `submitLabel=""`.** It did nothing: the app draws its own default
  label beside a focused field when the label is empty.
- **Test:** the field is never handed its text, before or after typing, and Send
  still sends what was typed. Handing the field its text again failed it.
  Eleven plugin tests pass; `npm test` passes 173.

### What I could not do  (and what you would need to tell me)
- **Remove the button beside the box.** Claude Code always draws a label for
  Enter beside a focused text field (`submit` unless the plugin names another),
  and has no setting to hide it. What it says is the choice left: tell me
  whether Enter should send (the label then says "send"), or keep doing
  nothing with the label as it is.

### Debt I left behind
- **The plugin's test file has type warnings under Claude Code 2.1.337.**
  `claude plugin validate` reports 16 TypeScript complaints in
  `register.test.tsx` (mock return types, mount props); the tests run and pass,
  and the module itself is clean. 15 were there before this round.
