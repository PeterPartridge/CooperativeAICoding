# The procedures

One file per thing the framework asks an AI to do. Plain Markdown, no vendor's
syntax, no tool's conventions — **any model can be pointed at one of these and
follow it.**

| When the request is | Follow |
|---|---|
| fill a brief in from an existing codebase | [`draft.md`](draft.md) |
| turn a filled-in brief into a spec | [`translate.md`](translate.md) |
| plan an idea with Product | [`product.md`](product.md) |
| add a new page, endpoint or database model | [`new-item.md`](new-item.md) |
| build the next iteration of an approved spec | [`build.md`](build.md) |
| verify a build against its spec | [`verify.md`](verify.md) |
| decide on the debt builds declared | [`debt.md`](debt.md) |
| help QA: automate tests, write scripts, run the regression suite | [`qa.md`](qa.md) |
| set up a solution's pipeline and infrastructure | [`pipeline.md`](pipeline.md) |
| set up an application that spans several repositories | [`repos.md`](repos.md) |

Shared by every procedure that asks a person questions, and run by none on its
own: [`asking.md`](asking.md).
| write the rules out for another AI tool | [`emit-guardrails.md`](emit-guardrails.md) |

## Why they live here and not in a tool's folder

Each of these used to be the body of a Claude Code skill or slash command. The
text was never Claude-specific — it is a procedure written in English — but its
location was, so an agent that was not Claude Code arrived to find the framework's
instructions filed under `.claude/` and addressed to somebody else.

They are here once. Each tool's own format holds a pointer to the file rather
than a copy of it:

| Tool | What it has |
|---|---|
| Claude Code | `.claude/skills/<name>/SKILL.md` — the trigger description, then "read this file and follow it" |
| Claude Code plugins | `plugins/<plugin>/commands/<name>.md` in the framework's own repository, installed from its marketplace — the same kind of pointer |
| Any agent reading `AGENTS.md` | the table above, in `AGENTS.md` at the repo root |
| Cursor, Kiro, Copilot | the same table in their native format, written by `emit-guardrails.md` |

A pointer, never a copy, because a procedure duplicated into five tools' formats
is a procedure that is correct in one of them within a month.

## What a procedure can and cannot do

A procedure tells an AI *how* to do something. It cannot make it happen.

Claude Code invokes these as skills and slash commands, so asking for a build
runs the build procedure. With another agent, the procedure is a document you
point at — the agent has to be told to read it, and nothing checks that it did.
That is the honest difference, and it is why **a person still approves every
plan before code is written**: the approval gate is the one part that does not
depend on which model turned up.

## Changing one

Edit the procedure here. Do not edit a tool's pointer to add behaviour — a rule
that exists in `.claude/` and nowhere else is a rule only one model follows,
which is the thing this folder exists to stop.

**Keep them lean.** A procedure is read by the AI every time it runs, so each
holds the rules and a few words of reason. The longer *why* lives below, where
people read it and the AI does not pay for it. `tools/commands.test.mjs` holds a
token budget per procedure; it may only come down.

---

## Why the rules are the way they are

### the guard (Claude Code hooks)

- **Enforced, not asked.** A procedure is a document an agent is pointed at.
  `tools/hooks/guard.mjs` runs before and after every write in Claude Code, and a
  refusal from it is a refusal. It holds the rules whose breaking cannot be
  undone afterwards: a sign-off is a person saying so, so the AI never writes
  one; and a committed secret is a rotated secret.
- **Only what a write adds.** A secret pattern already in a file (a fixture, a
  scanner's own tests) does not block editing that file.
- **It fails open.** A guard that locks an agent up over its own bug gets
  switched off, and then guards nothing.

### translate

- **A drafted brief is refused.** `/draft` writes answers from the code and marks
  them as the AI's. Translating one would promote an AI guess to a requirement,
  silently. They become the project's answers only when a person sets `filled`.
- **Every line cites its source.** People no longer read specs line by line, so
  the read-back that used to catch invented scope is done by
  `tools/spec-lint.mjs`: a line with no source, or a source nobody answered, is
  the invented line.
- **`UNKNOWN`, never a guess.** A guess in a spec becomes a requirement the next
  build honours. An unknown is the most useful line the AI can write, and the
  build stops on it until a person answers or defers it with a named owner.
- **The digest is its own file.** Every item translate and every build reads it,
  so it holds only what binds every item. A rule left out of it is a rule no
  build sees. The full project spec is read only when the digest is not enough.
- **The solution spec carries its preset.** Copying the one named preset and
  baseline into `_solution.md` at translate time means no build reads the whole
  of `boilerplates.json`, which was a third of what a build read.
- **A change says what it affects.** Because every line cites its answer, and
  git holds that answer as it read when the spec was written, `spec-lint` can
  tell which lines a brief change made stale. `--impact` lists them across the
  project; `--ready` refuses to build from them. A change to a question no spec
  cites affects nothing, and is not reported.
- **No plan at translate time.** `/build` plans with the approval card, and two
  plans for one change disagree.

### build

- **Tests name the check they prove** (`<item>#C<n>`), so the claim that an item is
  done is traceable to a test, and a test is traceable to something somebody
  asked for. `spec-lint` checks both directions.
- **The approval card.** People approve from ten plain-English lines, not from
  the AI's plan. "Unknowns: 0" is on it because a plan with an open unknown is
  built on a guess.
- **Smallest change; existing code is production.** Large changes at AI speed
  overwhelm reviewers and destabilise production, and code that looks broken is
  usually doing something somebody relies on.
- **The code map.** A method already built is reused rather than rebuilt; the
  map is read before code is written and fixed in the same build that changes a
  method, because a stale row sends the next build looking in the wrong place.
- **Stop at the end of a deliverable.** It is a point for people to evaluate
  direction, which is worth nothing if the AI builds straight past it.
- **Debt, not retries.** Thrashing on something it cannot do burns tokens and
  produces worse code than a clear "I could not do this, here is why".

### product

- **Two sign-offs, because two kinds of person decide.** Product knows the
  customers and the commercial reason; Developers know how it can be built.
  Product signs the idea and its use case first; then Developers ask how, what
  can go wrong and whether there is a better way, and when both are happy they
  sign together, with QA's review done. A build nobody agreed to is the thing
  both sign-offs exist to stop.
- **Sign-offs name a round.** A brief changes by gaining change rounds, so a
  sign-off says which round it covers. A new round shows its missing sign-offs
  instead of carrying an old approval forward silently.
- **Three changes reopen sign-off 2:** the project's roles, its testing floor, and
  the solution's security. Those are what Dev and Product agreed against; a
  change to anything else is a re-translation, not a new agreement. git tells
  them apart: each answer as of the sign-off's day, against now.
- **The AI plans with Product, but never signs.** Its words stay `drafted`
  until Product accepts them. A sign-off is a person saying so, the same as
  QA's.
- **No architecture from Product.** How it is built is the Developers' part.
  An idea brief that prescribes a mechanism makes a design nobody chose.

### qa

- **QA is a separate track, not part of building.** QA checks the work from
  outside and signs it off. If the AI that builds an item can see QA's tests, it
  builds to pass them, and a passing run stops telling anyone anything. So
  `translate` and `build` never read `qa/`, and `qa` tests what the brief
  promised, not what the spec or the code says.
- **Only when QA asks.** The AI helps QA. It does not decide what QA tests.
- **Never fix a failure.** A failing regression test is news for people. Changing
  the test hides it, and changing the app is a development round nobody planned.
- **Never sign off.** A sign-off is a person saying the work is done. The AI
  stops at a built deliverable; QA's sign-off is what finishes it.

### debt

- **Debt that is not decided on goes nowhere.** A round record is written and
  then nobody reads it. So each debt gets an ID (`D<n>`), and `spec-lint` keeps
  the books: open (nobody has decided), scheduled (a change round names it),
  accepted (the brief says why it is fine for now), or paid (a round says so).
- **Decisions live in the brief, as people's words.** Paying down debt is a change
  round like any other, so it needs the two sign-offs. Accepting it is a line with
  a reason. The AI drafts either; a person accepts it.
- **Never decides, never signs, and opens an issue only when asked.** Writing to
  a tracker is outward-facing, so it needs the person's yes to the title and the
  text.

### verify

- **A check marked by its own author is the weakest kind.** The agent that
  built an item wrote its tests and believes its code; `/verify` is a second
  reader, ideally a fresh session or another model, before people review.
- **Two questions, two tools.** `spec-lint` proves a test *names* each check
  (`<item>#C<n>`), and fails a built item where one does not. `/verify` asks
  whether that test would actually fail if the check broke. The first is
  mechanical and always true; the second is judgement, so every verdict cites
  a file and line.
- **Report, never fix.** A verifier that edits code is a second builder nobody
  approved.

### pipeline

- **Infrastructure is its own plan.** Created as a side effect of a feature,
  nobody approved it.
- **A committed secret is a rotated secret.** It is the one failure that editing a
  file afterwards does not undo, so values are never written or asked for.

### draft

- **The blank form is why people stop.** Twenty questions is a fair price for a
  new project and an unreasonable one for code that already answers most of them.
- **Read for intent.** Code shows mechanism; a brief drafted from it describes
  how the thing is built and misses what it is for.
- **"Could not tell" stays empty.** A plausible invented sentence reads exactly
  like somebody's answer.
- **Never draft deliverables, users, cost or models.** What a team works towards
  next cannot be read out of code that exists, and a wrong guess corrupts the one
  field that decides when a build stops.
- **Five questions, multiple choice.** People do not read long question lists. A
  person picking `b` has answered; a person facing a blank box has a task.

### asking

- **One way to ask, shared.** `/product`, `/draft` and the multi-repo setup all
  ask people questions. Three copies of how to ask is the point where the house
  rule moves it into one place, and people see the same thing every time.
- **Only the question.** A question buried after a paragraph of reasons reads
  as more explanation, and people miss that it is their turn.
- **Clickable choices where the tool has them.** Picking an option is an answer
  already; the letter list is the fallback for tools without a question prompt.
- **A big box for free text, from the plugin.** Sending people to a file to
  write was more work than the question; a form the AI drew in the chat fed the
  prompt bar instead of answering; the question panel's own box is small. The
  multi-repo plugin's `answer_box` is tested code: 8 lines above the prompt box,
  and Send arrives as the person's next message. Without it, the question panel.
- **No made-up options.** A free-text question's options are only ways not to
  answer yet. An invented purpose offered as an option is a guess a click turns
  into the brief.

### repos

- **A plugin, pointing here.** It ships as the `multi-repo` Claude Code plugin
  (`/multi-repo:setup`), but the procedure lives in this folder like every
  other, so `init` and `update` deliver it and any agent can be pointed at it.
- **Technical always; Product and QA offered.** The repo split is why it runs.
  Product's and QA's sections are each person's to answer, so it asks who is
  answering and leaves another owner's questions listed, never answered for them.
  "All of them" is an answer: on a small team one person owns every section.
- **Product first, then technical, then QA.** How the code splits follows from
  who uses it, and where QA's tests live follows from the split.
- **Only the existing questions.** The split, the calls between solutions and
  shared code go in `repo-structure`, which is free text, rather than new brief
  questions every project would receive.
- **Technical only still drafts a brief,** but Part 1 holds only what the person
  said. Users and deliverables nobody named stay empty: the first deliverable
  decides where every build stops, and a guess there is the most expensive kind.
- **Tests that span repos are QA's call, written down early.** Tests in a
  solution's own repo are visible to the agent building in it; a separate tests
  repo keeps them out of sight.
- **No repositories created.** Creating, cloning or pushing a repository is
  outward-facing; it lists what is missing for a person instead.
- **Guardrails per repo.** An agent opened in a solution's repo reads that
  repo's `AGENTS.md`, not the planning project's, so it ends by pointing at
  `/emit-guardrails` for each local path.

### emit-guardrails

- **`AGENTS.md` first.** Kiro always includes it and Cursor accepts it, so one
  file reaches several tools; native files earn their place only for file-scoped
  rules, which a single root file can't express.
- **Definitions, not names.** "DRY" alone tells an agent nothing; "code repeated
  three times moves to a shared library" is a rule.
- **A pointer table, not the procedures.** Guardrail files are loaded on every
  turn; inlining six procedures would spend most of a context window on five
  things the agent is not doing.
- **Overwrite only generated files.** A file without the header was written by a
  person, and losing it is discovered only in a diff nobody reads.
- **"Nothing here can make you follow them".** The procedures do travel to every
  tool; enforcement does not. Saying less than that, or more, gets the whole
  file ignored once somebody finds out.
