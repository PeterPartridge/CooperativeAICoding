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
  on('tool.register', () => ({ value: {} }))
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

// ---------------------------------------------------------------------------
// The answer box: a free-text question the AI asks through `answer_box`.

const ASK = { tool: 'mcp__multi-repo__answer_box', question: 'What is this software for?', example: 'An app for dog walkers.' }

/** A session where the AI has just asked a question, and what got sent back. */
async function asked($: Parameters<Parameters<typeof test>[1]>[0], on: Parameters<Parameters<typeof test>[1]>[1]) {
  project(on, READY)
  const sent: string[] = []
  on('prompt.submit', (_, e) => {
    sent.push(e.text)
    return { text: e.text }
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const result = await $.tool.call(ASK as never)
  return { sent, result }
}

test('the question shows with a big box, and Send hands the answer back as the person', async ($, on) => {
  const { sent, result } = await asked($, on)
  expect(JSON.stringify(result)).toContain('End your turn')

  for (const surface of SURFACES) {
    const ui = await $.ui.mount({ ...BAND, props: { ...BAND.props, isWorking: true }, surface })
    expect((await ui.find({ type: 'Text', text: /software for/ }))?.text).toBe(ASK.question)
    const box = await ui.find({ key: 'answer' })
    expect((box as { props?: { rows?: number } })?.props?.rows ?? (box as { rows?: number })?.rows).toBe(8)
    // Send and Skip sit centred, well apart, under the box.
    const row = await ui.find({ key: 'actions' })
    expect(row?.props?.justifyContent).toBe('center')
    expect(row?.props?.columnGap).toBe('xl')
    // The "Start setup" button gives way to the question.
    expect(await ui.find({ type: 'Text', text: /New multi-repo/ })).toBeUndefined()
    await ui.unmount()
  }

  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.input({ key: 'answer', text: 'Lets dog walkers\ntake bookings.', kind: 'change' })
  await ui.press({ key: 'send' })
  expect(sent).toEqual(['Lets dog walkers\ntake bookings.'])
  expect(await ui.find({ type: 'Text', text: /software for/ })).toBeUndefined()
  await ui.unmount()
})

test('Enter neither sends nor changes the text; Send sends it', async ($, on) => {
  const { sent } = await asked($, on)
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  // The new-line key is named under the box.
  expect((await ui.find({ type: 'Text', text: /Shift\+Enter/ }))?.text).toBe('Shift+Enter for a new line')

  await ui.input({ key: 'answer', text: 'First line', kind: 'submit' })
  expect(sent).toEqual([])
  await ui.press({ key: 'send' })
  expect(sent).toEqual(['First line'])
  await ui.unmount()
})

test('typing does not redraw the box: the field keeps the text, not the drawing', async ($, on) => {
  const { sent } = await asked($, on)
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  // A drawing that hands the field its text reads the draft, so every
  // keystroke would redraw the box and it shakes.
  expect((await ui.find({ key: 'answer' }))?.props.value).toBeUndefined()
  await ui.input({ key: 'answer', text: 'First line\nSecond line', kind: 'change' })
  expect((await ui.find({ key: 'answer' }))?.props.value).toBeUndefined()
  await ui.press({ key: 'send' })
  expect(sent).toEqual(['First line\nSecond line'])
  await ui.unmount()
})

test('Send with nothing typed says so and sends nothing', async ($, on) => {
  const { sent } = await asked($, on)
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'send' })
  expect(sent).toEqual([])
  expect((await ui.find({ type: 'Text', text: /Type an answer first/ }))?.text).toBe('Type an answer first, or skip it.')
  await ui.unmount()
})

test('Skip for now sends exactly that', async ($, on) => {
  const { sent } = await asked($, on)
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'skip' })
  expect(sent).toEqual(['Skip for now'])
  await ui.unmount()
})

test('a call with no question is refused', async ($, on) => {
  project(on, READY)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const result = await $.tool.call({ tool: 'mcp__multi-repo__answer_box', question: '  ' } as never)
  expect(JSON.stringify(result)).toContain('needs a question')
})
