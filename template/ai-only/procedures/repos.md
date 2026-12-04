# Set up a multi-repository application

Ask the questions that decide how an application splits into repositories, then
draft the answers into the project's own files. **You propose the words. Only a
person's acceptance makes them the project's.** Never sign, never set `filled`.

## Read only

- `Project_brief.md`, the solution folders beside it, and `qa/regression.md`

## 0. Offer the sections

- **Technical** is always asked. Offer to add: **a)** the Product brief,
  **b)** QA setup, **c)** both, **d)** neither.
- Ask who is answering: Product, Developer, QA, or all of them. Each section
  belongs to its owner (all of them owns every one). For anyone else, list that
  section's questions in the file, unanswered.
- One question at a time, answered by letter: 2–4 options plus "something
  else". Skip what the brief already answers.

## 1. Product: Part 1, if chosen

`purpose`, `problem`, `users` (what each wants to get done), `deliverables` (in
order, each with what makes it done). Free text in their words; options only
from what the brief already names. Never propose how it is built.

## 2. Technical: Part 2

1. `platforms`.
2. The split: one repo, one per solution, or grouped (say how).
3. The solutions, each with a type: website, api, database, application.
4. Each one's repo and local path. Propose `../<name-in-kebab-case>`; ask the
   owner and host, never guess them.
5. Which solution calls which, and where shared code lives: none, a package in
   its own repo, or inside one solution.

`solutions` keeps the brief's bullet format. The split, the calls and shared
code go in `repo-structure`.

## 3. QA setup, if chosen

Into a `## How QA works here` block above the table in `qa/regression.md`,
bullets only:
1. Tests that span repos live in: a separate tests repo, one solution's repo
   (which), or manual only for now.
2. The environment QA tests in, from `environments`.
3. The usual mix: mostly automated, mostly manual, or per item.
4. Who signs deliverables off: a name or role.

Write no test rows. Never touch `qa/signoff.md` or a review's status.

## 4. Draft

- Under each answer: `> drafted · from the conversation on <date>`.
- Part 1 not asked and blank: draft only what the person actually said, as
  `> drafted · guessed · from the conversation`. Leave the rest empty with
  `> drafted · could not tell`. Never draft `users` or `deliverables` nobody said.
- A `blank` brief becomes `drafted`. **Never edit a `filled` or `approved`
  brief:** show the answers for a person to paste.

## 5. Scaffold

For each solution with no folder, create `<Solution>/` with a copy of
`<forms>/application-spec.json` (`<forms>` as in `new-item.md`), setting only
`solutionName` and `solutionType`. Never overwrite. Never create, clone or push
a repository: list each local path that does not exist, for a person.

## 6. Hand back

- What you wrote, where, and what is still open.
- To accept: fix what is wrong, delete the `> drafted` lines, and set
  `status: filled` when the whole brief is answered.
- Next: Developers fill each `application-spec.json`, then `/translate`, then
  `/emit-guardrails` for each solution's local path, so an agent opened in that
  repo gets the rules too.
- Part 1 still open: offer its questions now, or hand them to Product.
