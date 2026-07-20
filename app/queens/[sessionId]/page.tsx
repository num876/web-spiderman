'use client'

import React, { useRef, useEffect, useCallback, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Choice, DecisionLogEntry, GameState } from '@/types/game'
import { useGameStore } from '@/lib/store'
import { audio } from '@/lib/audio'

import { IdentityToggle } from '@/components/IdentityToggle'
import { JuggleMeter } from '@/components/JuggleMeter'
import { RelationshipPanel } from '@/components/RelationshipPanel'
import { ReputationPanel } from '@/components/ReputationPanel'
import { DecisionPanel } from '@/components/DecisionPanel'
import { NarrativeDisplay } from '@/components/NarrativeDisplay'
import { ChapterTitle } from '@/components/ChapterTitle'
import { ChapterProgress } from '@/components/ChapterProgress'
import { ButterflyToast, ButterflyEvent, detectButterflyEffects } from '@/components/ButterflyToast'
import { DecisionLog } from '@/components/DecisionLog'
import { NewsTicker } from '@/components/NewsTicker'
import { BookOpen, Users, BarChart3, ScrollText } from 'lucide-react'

type TabId = 'story' | 'relations' | 'stats' | 'log'

const TABS: { id: TabId; label: string; Icon: React.FC<{ className?: string }> }[] = [
  { id: 'story',     label: 'Story',   Icon: ({ className }) => <ScrollText className={className} /> },
  { id: 'relations', label: 'People',  Icon: ({ className }) => <Users className={className} /> },
  { id: 'stats',     label: 'Stats',   Icon: ({ className }) => <BarChart3 className={className} /> },
  { id: 'log',       label: 'Journal', Icon: ({ className }) => <BookOpen className={className} /> },
]

export default function GameInterface() {
  const params = useParams()
  const router = useRouter()
  const sessionId = params.sessionId as string
  const [activeTab, setActiveTab] = useState<TabId>('story')
  
  const {
    gameState, narrative, speakerLines, choices, isStreaming, messageHistory,
    initializeSession, setGameState, setNarrative, setSpeakerLines, setChoices, setIsStreaming, pushMessage
  } = useGameStore()

  const [butterflyEvents, setButterflyEvents] = useState<ButterflyEvent[]>([])

  useEffect(() => {
    initializeSession(sessionId)
  }, [sessionId, initializeSession])

  useEffect(() => {
    if (typeof window !== 'undefined' && gameState.turn > 0) {
      localStorage.setItem(`web-session-${sessionId}`, JSON.stringify(gameState))
    }
  }, [gameState, sessionId])

  // Auto-switch to story tab when new content arrives
  useEffect(() => {
    if (narrative || choices.length > 0) {
      setActiveTab('story')
    }
  }, [narrative, choices.length])

  const dismissButterfly = useCallback((id: string) => {
    setButterflyEvents(prev => prev.filter(e => e.id !== id))
  }, [])

  const handleChoice = async (choice: Choice) => {
    if (isStreaming) return
    
    if (choice.identity === 'spiderman') {
      audio.playThwip()
    } else if (choice.identity === 'symbiote') {
      audio.playSymbioteBass()
    } else {
      audio.playClick()
    }

    setIsStreaming(true)
    setChoices([])
    
    const prevState = { ...gameState }
    setGameState({ activeIdentity: choice.identity })
    pushMessage({ role: 'user', content: choice.label })
    setNarrative('')
    setSpeakerLines([])

    try {
      const response = await fetch('/api/narrative', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          state: {
            ...gameState,
            people: gameState.people.map(p => ({ ...p, notes: [] })),
            decisionLog: gameState.decisionLog?.slice(-3) || []
          },
          playerChoice: choice.label,
          messageHistory: messageHistory.concat([{ role: 'user', content: choice.label }])
        })
      })

      if (!response.ok) throw new Error('API request failed')
      
      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      
      let done = false
      let streamedResponse = ''
      
      while (!done && reader) {
        const { value, done: readerDone } = await reader.read()
        done = readerDone
        if (value) {
          const chunk = decoder.decode(value, { stream: true })
          streamedResponse += chunk
          
          const narrativeMatch = streamedResponse.match(/"narrative"\s*:\s*"([^]*?)(?:",\s*"speakerLines|$)/)
          if (narrativeMatch) {
            let partialText = narrativeMatch[1]
            if (partialText.endsWith('"') && !partialText.endsWith('\\"')) {
               partialText = partialText.slice(0, -1)
            }
            setNarrative(partialText.replace(/\\n/g, '\n').replace(/\\"/g, '"'))
          }
        }
      }
      
      if (streamedResponse) {
        try {
          const data = JSON.parse(streamedResponse)
          setNarrative(data.narrative || '')
          setSpeakerLines(data.speakerLines || [])
          const newChoices = data.choices || []
          if (newChoices.length === 0) {
            newChoices.push({ id: 'continue-fallback', label: 'Continue...', identity: gameState.activeIdentity, risk: 'safe' })
          }
          setChoices(newChoices)
          
          if (data.updatedState) {
            const next: GameState = { 
              ...data.updatedState, 
              sessionId,
              identitySwitchAvailable: data.identitySwitchAvailable ?? true
            }

            const logEntry: DecisionLogEntry = {
              turn: gameState.turn,
              sceneTitle: gameState.currentSceneTitle || gameState.chapterTitle,
              choiceLabel: choice.label,
              identity: choice.identity,
              risk: choice.risk,
              chapter: gameState.chapter,
            }
            next.decisionLog = [...(gameState.decisionLog || []), logEntry]
            next.modifiers = gameState.modifiers

            const butterflies = detectButterflyEffects(
              prevState as unknown as Record<string, unknown>,
              next as unknown as Record<string, unknown>
            )
            if (butterflies.length > 0) {
              const newEvents: ButterflyEvent[] = butterflies.map(msg => ({
                id: `${Date.now()}-${Math.random()}`,
                message: msg,
              }))
              setButterflyEvents(prev => [...prev, ...newEvents].slice(-3))
            }

            setGameState(next)

            if (next.gameOver || (data.choices && data.choices.length === 0 && next.outcome)) {
              if (next.gameOver && !next.outcome) {
                next.outcome = 'the-web-snapped'
              }
              const currentRun = parseInt(localStorage.getItem('web-run-number') || '1', 10)
              localStorage.setItem('web-run-number', (currentRun + 1).toString())
              setTimeout(() => router.push(`/queens/${sessionId}/summary`), 3500)
            }
          }
          
          pushMessage({ role: 'assistant', content: streamedResponse })
        } catch (parseError) {
          console.error("Failed to parse JSON response:", parseError, "\nRaw:", streamedResponse)
          setNarrative('The timeline fractured. Please try again.')
          setChoices([{ id: 'error-recover', label: 'Try Again', identity: gameState.activeIdentity, risk: 'safe' }])
        }
      }
      
    } catch (err) {
      console.error(err)
      setNarrative('An error occurred. The timeline fractured. Please try again.')
      setChoices([{ id: 'error-recover', label: 'Try Again', identity: gameState.activeIdentity, risk: 'safe' }])
    } finally {
      setIsStreaming(false)
    }
  }

  const isPeter = gameState.activeIdentity === 'peter'
  const isSymbiote = gameState.activeIdentity === 'symbiote'
  const isHighStress = gameState.peterStressLevel > 80

  const shakeAnimation = isHighStress ? {
    x: [0, -2, 2, -3, 3, 0],
    y: [0, 1, -1, 2, -2, 0],
    transition: {
      duration: 0.4,
      repeat: Infinity,
      repeatType: "mirror" as const
    }
  } : {}

  return (
    <div className="h-screen max-h-screen relative overflow-hidden bg-[#0c0f16] font-sans flex flex-col">
      {/* Dynamic Background */}
      <AnimatePresence mode="wait">
        {isPeter ? (
          <motion.div 
            key="peter-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#d4a017]/10 via-[#0c0f16] to-[#0c0f16]"
          >
            <div className="absolute inset-0 bg-halftone opacity-10 mix-blend-overlay pointer-events-none" />
          </motion.div>
        ) : isSymbiote ? (
          <motion.div 
            key="symbiote-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-[#0c0f16] to-[#000000]"
          >
            <div className="absolute inset-0 bg-halftone opacity-20 mix-blend-overlay pointer-events-none grayscale" />
          </motion.div>
        ) : (
          <motion.div 
            key="spidey-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#c0272d]/30 via-[#1a4a8c]/20 to-[#0c0f16]"
          >
            <div className="absolute inset-0 bg-hexagon opacity-50 mix-blend-overlay pointer-events-none" />
            <div className="absolute inset-0 bg-halftone opacity-40 mix-blend-overlay pointer-events-none" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header — fixed at top */}
      <motion.div
        animate={shakeAnimation}
        className="relative z-10 flex-shrink-0 px-3 pt-3 pb-0"
      >
        <IdentityToggle
          activeIdentity={gameState.activeIdentity}
          isLocked={!gameState.identitySwitchAvailable}
          symbioteBonded={gameState.symbioteBonded}
        />
        <ChapterProgress currentChapter={gameState.chapter} />
        <ChapterTitle
          title={gameState.currentSceneTitle || gameState.chapterTitle}
          location={gameState.location}
          date={gameState.date}
        />
      </motion.div>

      {/* Tab Content — scrollable middle */}
      <div className="relative z-10 flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'story' && (
            <motion.div
              key="story"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.2 }}
              className="h-full flex flex-col"
            >
              {/* Narrative area */}
              <div className="flex-1 overflow-hidden bg-[#12161f]/60 backdrop-blur-xl border-x border-t border-[#1e2430]/80 mx-3 rounded-t-2xl relative">
                <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${!isPeter ? 'opacity-100 shadow-[inset_0_0_60px_rgba(192,39,45,0.07)]' : 'opacity-0'}`} />
                <NarrativeDisplay
                  narrative={narrative}
                  speakerLines={speakerLines}
                  isStreaming={isStreaming}
                  isFlickering={gameState.peterStressLevel > 75}
                />
              </div>

              {/* Decision Panel — pinned above tab bar */}
              <div className="relative bg-[#0c0f16]/95 backdrop-blur-md border border-t-2 border-[#c0272d]/40 border-[#1e2430]/80 mx-3 rounded-b-2xl p-4 overflow-hidden">
                <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 text-[#c0272d] opacity-[0.03] pointer-events-none" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M49 32.5c5 0 9 6 9 14s-4 14-9 14-9-6-9-14 4-14 9-14z"/>
                  <circle cx="49" cy="22" r="6"/>
                  <path d="M43 38 Q25 20 15 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M43 45 Q20 40 10 55" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M43 52 Q25 70 20 85" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M55 38 Q73 20 83 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M55 45 Q78 40 88 55" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M55 52 Q73 70 78 85" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
                <div className="relative z-10">
                  <DecisionPanel
                    choices={choices}
                    onSelect={handleChoice}
                    disabled={isStreaming}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'relations' && (
            <motion.div
              key="relations"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="h-full overflow-y-auto px-3 py-2 space-y-3 pb-4"
            >
              <div className="bg-[#12161f]/60 backdrop-blur-md p-4 rounded-2xl border border-[#1e2430]/80">
                <RelationshipPanel people={gameState.people} />
              </div>
            </motion.div>
          )}

          {activeTab === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="h-full overflow-y-auto px-3 py-2 space-y-3 pb-4"
            >
              <div className="bg-[#12161f]/60 backdrop-blur-md p-4 rounded-2xl border border-[#1e2430]/80">
                <JuggleMeter commitments={gameState.juggleCommitments} />
              </div>

              <div className="bg-[#12161f]/60 backdrop-blur-md p-4 rounded-2xl border border-[#1e2430]/80">
                <ReputationPanel
                  queensReputation={gameState.queensReputation}
                  cityFear={gameState.cityFear}
                  bugleSpin={gameState.bugleSpin}
                />
              </div>

              <div className="bg-[#12161f]/60 backdrop-blur-md p-4 rounded-2xl border border-[#1e2430]/80 flex gap-6">
                <div className="flex-1 space-y-1">
                  <div className="text-xs text-[#5c6478] uppercase tracking-widest font-bold">Academic</div>
                  <div className="font-mono text-2xl text-[#d4a017]">{gameState.gradesStanding}%</div>
                </div>
                <div className="w-px bg-[#1e2430]" />
                <div className="flex-1 space-y-1">
                  <div className="text-xs text-[#5c6478] uppercase tracking-widest font-bold">Stress</div>
                  <div className={`font-mono text-2xl ${gameState.peterStressLevel > 75 ? 'text-[#9b1c1c] animate-pulse' : 'text-[#eef1f8]'}`}>
                    {gameState.peterStressLevel}%
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'log' && (
            <motion.div
              key="log"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="h-full overflow-y-auto px-3 py-2 pb-4"
            >
              <DecisionLog entries={gameState.decisionLog || []} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Tab Bar */}
      <div className="relative z-20 flex-shrink-0 bg-[#0c0f16]/95 backdrop-blur-xl border-t border-[#1e2430] pb-safe">
        {/* News ticker strip */}
        <NewsTicker state={gameState} inline />

        <div className="flex items-stretch">
          {TABS.map(tab => {
            const isActive = activeTab === tab.id
            const hasAlert = tab.id === 'story' && choices.length > 0 && activeTab !== 'story'
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-colors relative ${
                  isActive ? 'text-[#eef1f8]' : 'text-[#5c6478]'
                }`}
              >
                {hasAlert && (
                  <span className="absolute top-2 right-1/2 translate-x-3 w-2 h-2 rounded-full bg-[#c0272d] animate-pulse" />
                )}
                <tab.Icon className="w-5 h-5" />
                <span className="text-[9px] font-mono uppercase tracking-widest">{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute top-0 left-2 right-2 h-0.5 bg-[#c0272d] rounded-full"
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Butterfly Toast — moved up to avoid overlap with tab bar */}
      <ButterflyToast events={butterflyEvents} onDismiss={dismissButterfly} />
    </div>
  )
}
