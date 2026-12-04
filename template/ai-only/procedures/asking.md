# Asking a person

How every procedure that asks questions asks them, so they all look the same.

## Each question is a card

Nothing before it: no explaining why a question is free text, no recap of the
form. End the message with the card, so the person can see it is their turn:

```markdown
### Your turn: <section>, <n> of <total>

**<the question, in one line>**
<why it matters, in one line, only if that is not obvious>

> e.g. <one example>

<how to answer: the options, or where to write>
```

## Choices

2–4 options from evidence or from what the files already name, plus "something
else" for a typed answer. If your tool has a prompt for questions with options
(in Claude Code, AskUserQuestion), use it, one question per prompt. Otherwise
list them as **a)**, **b)**, **c)** and ask for a letter.

## Free text, in an editor

A chat box is the wrong place for paragraphs.

1. Check the file has each question's heading with nothing under it but
   guidance. Add a missing one in the form's wording.
2. Ask the whole section in one card: list the headings, link the file by its
   path from the project root, and say: write under each heading, save, then
   say "done". A short answer can come in chat instead.
3. On "done", read the file. What they wrote is theirs: leave it unmarked. Ask
   again only about what is missing or unclear.
