export type Asking = { question: string; example: string }

declare module 'claude-code' {
  interface PluginState {
    'multi-repo': { isOffered: boolean; asking: Asking | null; draft: string; isEmpty: boolean }
  }
}
