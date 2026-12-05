// The multi-repo plugin's two pieces of interface, both above the prompt box.
//
// - **A "Start setup" button,** shown only where it can do something: a project
//   set up with the framework (it has the procedure) whose brief nobody has
//   accepted yet (blank or drafted). Pressing it, or "Not now", hides it for the
//   rest of the session.
// - **An answer box for free-text questions.** The AI calls the `answer_box`
//   tool with a question; the plugin shows it with an 8-line text box, and Send
//   hands what was typed back as the person's next message. Nothing waits on the
//   person inside a hook: the AI ends its turn, and the answer starts the next.

import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Asking } from '../types'

const isOffered = atom({ plugin: 'multi-repo', key: 'isOffered' } as const, false)
const asking = atom({ plugin: 'multi-repo', key: 'asking' } as const, null as Asking | null)
const draft = atom({ plugin: 'multi-repo', key: 'draft' } as const, '')
const isEmpty = atom({ plugin: 'multi-repo', key: 'isEmpty' } as const, false)

const ROWS = 8

/** Whether a brief with this text still wants setting up. */
function isUnaccepted(brief: string): boolean {
  const status = /^status:\s*(\w+)/m.exec(brief)?.[1] ?? 'blank'
  return status === 'blank' || status === 'drafted'
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
    await $.tool.register({
      name: 'answer_box',
      description:
        'Ask the person one free-text question in a large text box above the prompt box. ' +
        'Write no text of your own in the same message, and end your turn after calling it: ' +
        'the answer arrives as the person\'s next message, or "Skip for now".',
      inputSchema: {
        type: 'object',
        properties: {
          question: { type: 'string', description: 'The question, in plain words, one line.' },
          example: { type: 'string', description: 'A short example answer, shown greyed in the empty box.' },
        },
        required: ['question'],
      },
      isDeferred: false,
    })
    let offer = false
    try {
      offer =
        (await $.fs.exists('ai-only/procedures/repos.md')) &&
        isUnaccepted(String(await $.fs.read('Project_brief.md')))
    } catch {
      offer = false
    }
    await update($, isOffered, () => offer)
    return result
  })

  on('tool.call', { tool: 'mcp__multi-repo__answer_box' }, async ($, e) => {
    const input = e as unknown as { question?: unknown; example?: unknown }
    const question = String(input.question ?? '').trim()
    if (!question) return { deny: 'answer_box needs a question.' }
    await update($, asking, () => ({ question, example: String(input.example ?? '') }))
    await update($, draft, () => '')
    await update($, isEmpty, () => false)
    await update($, isOffered, () => false)
    return {
      result: 'The question is showing in the answer box. End your turn now; the answer arrives as the person\'s next message.',
    }
  }).catch(() => ({ deny: 'The answer box failed; ask the question in the question prompt instead.' }))

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const { Box, Button, Input, Text } = $.ui.resolve(e)
    const question = await read($, asking)

    if (question !== null) {
      const send = async (text: string) => {
        await update($, asking, () => null)
        await update($, draft, () => '')
        await $.prompt.submit({ text, asUser: true })
      }
      const sendDraft = async () => {
        const text = (await read($, draft)).trim()
        if (!text) {
          await update($, isEmpty, () => true)
          return
        }
        await send(text)
      }

      return (
        <Box flexDirection="column">
          <Text bold>{question.question}</Text>
          {/* The field keeps what is typed. The drawing never reads the draft,
              so a keystroke saves it without redrawing (and shaking) the box. */}
          <Input
            key="answer"
            rows={ROWS}
            placeholder={question.example ? `e.g. ${question.example}` : 'Type your answer'}
            onInput={async value => {
              await update($, draft, () => value)
              if (await read($, isEmpty)) await update($, isEmpty, () => false)
            }}
            // Enter is the field's submit. It sends nothing and adds nothing:
            // the text stays as typed, and only the Send button sends.
            onSubmit={value => update($, draft, () => value)}
          />
          <Text dimColor>Shift+Enter for a new line</Text>
          {(await read($, isEmpty)) ? <Text color="red">Type an answer first, or skip it.</Text> : null}
          <Box key="actions" justifyContent="center" columnGap="xl" marginTop="sm">
            <Button key="send" label="Send" onPress={() => sendDraft()} />
            <Button key="skip" label="Skip for now" onPress={() => send('Skip for now')} />
          </Box>
        </Box>
      )
    }

    if (e.props.isWorking || !(await read($, isOffered))) return next(e)

    return (
      <Box>
        <Text>New multi-repo application? </Text>
        <Button
          key="start"
          label="Start setup"
          onPress={async () => {
            await update($, isOffered, () => false)
            const ours = (await $.command.list()).find(
              c => c.plugin === 'multi-repo' && /(^|:)setup$/.test(c.name),
            )
            await $.command.run({ command: ours?.name ?? 'multi-repo:setup' })
          }}
        />
        <Button
          key="dismiss"
          label="Not now"
          onPress={() => update($, isOffered, () => false)}
        />
      </Box>
    )
  })
}
