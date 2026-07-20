import { create } from 'zustand'
import { GameState, Choice } from '@/types/game'
import { CH1_INITIAL_STATE } from '@/lib/game-state'

interface GameStore {
  gameState: GameState
  narrative: string
  speakerLines: { character: string, line: string }[]
  choices: Choice[]
  isStreaming: boolean
  messageHistory: { role: 'user' | 'assistant'; content: string }[]
  
  // Actions
  initializeSession: (sessionId: string) => void
  setGameState: (state: Partial<GameState>) => void
  setNarrative: (text: string) => void
  setSpeakerLines: (lines: { character: string, line: string }[]) => void
  setChoices: (choices: Choice[]) => void
  setIsStreaming: (isStreaming: boolean) => void
  pushMessage: (msg: { role: 'user' | 'assistant'; content: string }) => void
  clearMessageHistory: () => void
}

export const useGameStore = create<GameStore>((set) => ({
  gameState: { ...CH1_INITIAL_STATE, sessionId: 'default' },
  narrative: 'Welcome to Web. Peter is on a midtown science field trip...',
  speakerLines: [],
  choices: [{ id: 'start', label: 'Begin', identity: 'peter', risk: 'safe' }],
  isStreaming: false,
  messageHistory: [],

  initializeSession: (sessionId) => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`web-session-${sessionId}`)
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as GameState
          set({ gameState: parsed })
          return
        } catch {}
      }
    }
    set((state) => ({ gameState: { ...state.gameState, sessionId } }))
  },
  
  setGameState: (partial) => set((state) => ({ gameState: { ...state.gameState, ...partial } })),
  setNarrative: (narrative) => set({ narrative }),
  setSpeakerLines: (speakerLines) => set({ speakerLines }),
  setChoices: (choices) => set({ choices }),
  setIsStreaming: (isStreaming) => set({ isStreaming }),
  pushMessage: (msg) => set((state) => ({ messageHistory: [...state.messageHistory, msg] })),
  clearMessageHistory: () => set({ messageHistory: [] })
}))

export function applyModifiers(state: GameState, mods: GameState['modifiers']): GameState {
  const s = { ...state, modifiers: mods }
  if (mods?.stacysWatch)  s.nypdTrust = 'hunted'
  if (mods?.weightOfBen)  s.bensFate = 'died'
  if (mods?.brokeParker)  s.financialStability = 'desperate'
  if (mods?.toomesKnows)  s.vultureGrievanceWeight = 20
  return s
}
