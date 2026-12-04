import { expect, test } from 'claude-code/testing'

const BAND = {
  plugin: 'multi-repo',
  component: 'AbovePrompt',
  props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 20, scroll: { offset: 0, bodyRows: 20 } },
} as const

const SURFACES = ['terminal', 'desktop'] as const

/** A project as the engine's files would answer for it. */
function project(on: Parameters<Parameters<typeof test>[1]>[1], files: Record<string, string>) {
  // The engine may hand paths over resolved against the working directory.
  const find = (p: string) => Object.keys(files).find(f => p.replace(/\\/g, '/').endsWith(f))
  on('fs.exists', (_, e) => ({ value: find(e.path) !== undefined }))
  on('fs.read', (_, e) => {
    const f = find(e.path)
    if (f === undefined) throw new Error(`ENOENT: ${e.path}`)
    return { value: files[f as keyof typeof files] }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('command.list', () => ({ value: [{ name: 'multi-repo:setup', description: '', source: 'plugin', plugin: 'multi-repo' }] }))
}

const READY = {
  'ai-only/procedures/repos.md': '# Set up a multi-repository application\n',
  'Project_brief.md': '---\nform: project-brief\nstatus: blank            # blank | drafted\n---\n',
}

test('a framework project with a blank brief shows the button, and pressing it runs the setup', async ($, on) => {
  project(on, READY)
  const ran: string[] = []
  on('command.run', (_, e) => {
    ran.push(e.command)
    return { text: '' }
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  for (const surface of SURFACES) {
    const ui = await $.ui.mount({ ...BAND, surface })
    expect((await ui.find({ type: 'Text', text: /multi-repo/ }))?.text).toBe('New multi-repo application? ')
    await ui.unmount()
  }

  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'start' })
  expect(ran).toEqual(['multi-repo:setup'])
  expect(await ui.find({ type: 'Text', text: /multi-repo/ })).toBeUndefined()
  await ui.unmount()
})

test('"Not now" hides it without running anything', async ($, on) => {
  project(on, READY)
  const ran: string[] = []
  on('command.run', (_, e) => {
    ran.push(e.command)
    return { text: '' }
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'dismiss' })
  expect(ran).toEqual([])
  expect(await ui.find({ type: 'Text', text: /multi-repo/ })).toBeUndefined()
  await ui.unmount()
})

for (const [why, files] of [
  ['the brief is filled', { ...READY, 'Project_brief.md': '---\nstatus: filled\n---\n' }],
  ['the project was not set up with the framework', { 'Project_brief.md': READY['Project_brief.md'] }],
] as const) {
  test(`no button when ${why}`, async ($, on) => {
    project(on, files)
    await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
    const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
    expect(await ui.find({ type: 'Text', text: /multi-repo/ })).toBeUndefined()
    await ui.unmount()
  })
}

test('no button while a turn is running', async ($, on) => {
  project(on, READY)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount({ ...BAND, props: { ...BAND.props, isWorking: true }, surface: 'desktop' })
  expect(await ui.find({ type: 'Text', text: /multi-repo/ })).toBeUndefined()
  await ui.unmount()
})
