# Install

The framework is the forms and the ten commands, and it installs from npm.
You need Node 20 or later and [Claude Code](https://claude.com/claude-code):

```bash
npm install -g coperativeai
cd my-project
coperativeai init
claude
```

It runs wherever Claude Code runs — Windows, macOS, Linux alike. Nothing in
it is platform-specific. `coperativeai init --dry-run` shows what it would
write first, and it never overwrites a file that is already there.

To bring a project up to date, run `npm update -g coperativeai`, then
`coperativeai update` in the project (add `--dry-run` to see it first):
- framework files nobody changed are replaced;
- edited ones are kept, with the new version beside them as `<file>.update`;
- your answers are never touched.

Using another agent as well as, or instead of, Claude Code? Add `--agents`, e.g.
`coperativeai init --agents claude,cursor`. The choices are `claude`, `cursor`,
`codex`, `gemini`, `copilot`, `opencode` and `kiro`.

Then fill in `Project_brief.md` in plain English, and follow
[`HOW-TO-USE.md`](HOW-TO-USE.md). `init` puts the slash commands (`/draft`,
`/translate`, `/new-item`, `/build`, `/pipeline`, `/emit-guardrails`, `/qa`, `/product`, `/verify`, `/debt`) into the
project's `.claude/commands/`, so they exist the moment Claude Code starts
there. Each one points at a plain-Markdown procedure in
`ai-only/procedures/`, which any other agent can be told to follow.

[`example/`](example/) is a worked project to read before you write your own.

### The multi-repo plugin (Claude Code)

Building an application whose solutions live in separate repositories? The
`multi-repo` plugin asks the questions that decide the split, one at a time
and answered by letter. Technical is always asked; the Product brief and QA
setup are offered. In Claude Code, in a project set up with `coperativeai init`:

```
/plugin marketplace add PeterPartridge/CooperativeAICoding
/plugin install multi-repo@coperativeai
/multi-repo:setup
```

It drafts the answers into `Project_brief.md` (and QA's into
`qa/regression.md`), creates a folder with a blank `application-spec.json` for
each solution, and never signs, sets `filled`, or creates a repository.

In the Claude desktop app you don't have to type the command: a project set up
with the framework, whose brief isn't accepted yet, shows a **Start setup**
button above the prompt box. "Not now" hides it for the session. Free-text
questions appear there too, in an 8-line answer box with Send and Skip for now.
Shift+Enter starts a new line; Enter does nothing, and only Send sends.

While it runs it doesn't ask permission to read the project, ask its questions, or
write the three kinds of file it fills in: `Project_brief.md`,
`qa/regression.md` and each `<Solution>/application-spec.json`. Anything else
still asks, and the guard hook still checks every write.

---

## Looking for the desktop app?

[**Swarm**](https://github.com/PeterPartridge/Swarm) is a desktop workspace
built with this framework — Product, Develop, Test and Admin in one window,
with the AI's declared debt filed as work. It lives in its own repository, and
its downloads, install steps and build instructions are there.

Releases up to `v0.2.52`, published here under its earlier name CoperativeAI,
stay on this repository's releases page.
