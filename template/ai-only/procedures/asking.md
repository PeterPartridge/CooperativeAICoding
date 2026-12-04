# Asking a person

How every procedure that asks questions asks them: one question at a time, and
nothing in the message but the question. No preamble, no recap of the form, no
reason why a question is free text.

## Free text: a form with a big box

If your tool can show a form in the chat (in the Claude app, the inline form
widget), show one per question, holding only:
- the question in plain words, as its only label;
- one large text box, with a short example as its placeholder.

Without a form, end the message with:

```markdown
### Your turn

**<the question>**

> e.g. <one example>
```

## Choices

2–4 options from evidence or from what the files already name, plus "something
else" for a typed answer. Use your tool's prompt for questions with options if
it has one (in Claude Code, AskUserQuestion). Otherwise list them as **a)**,
**b)**, **c)** and ask for a letter.

## Answers

What comes back is the person's answer, in their words. Write it where the
procedure says, and ask again only about what is missing or unclear.
