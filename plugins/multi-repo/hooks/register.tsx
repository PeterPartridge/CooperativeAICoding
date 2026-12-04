// A button above the prompt box that starts /multi-repo:setup.
//
// Shown only where it can do something: a project set up with the framework
// (it has the procedure) whose brief nobody has accepted yet (blank or
// drafted). Pressing it, or "Not now", hides it for the rest of the session.

import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const isOffered = atom({ plugin: 'multi-repo', key: 'isOffered' } as const, false)

/** Whether a brief with this text still wants setting up. */
function isUnaccepted(brief: string): boolean {
  const status = /^status:\s*(\w+)/m.exec(brief)?.[1] ?? 'blank'
  return status === 'blank' || status === 'drafted'
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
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

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || e.props.isWorking || !(await read($, isOffered))) {
      return next(e)
    }

    const { Box, Button, Text } = $.ui.resolve(e)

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
