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

export default function GameInterface() {
  const params = useParams()
  const router = useRouter()
  const sessionId = params.sessionId as string
  
  const {
    gameState, narrative, speakerLines, choices, isStreaming, messageHistory,
    initializeSession, setGameState, setNarrative, setSpeakerLines, setChoices, setIsStreaming, pushMessage
  } = useGameStore()

  const [butterflyEvents, setButterflyEvents] = useState<ButterflyEvent[]>([])

  // Phase 1A: Initialization
  useEffect(() => {
    initializeSession(sessionId)
  }, [sessionId, initializeSession])

  // Phase 1A: Auto-save on every state change
  useEffect(() => {
    if (typeof window !== 'undefined' && gameState.turn > 0) {
      localStorage.setItem(`web-session-${sessionId}`, JSON.stringify(gameState))
    }
  }, [gameState, sessionId])

  const dismissButterfly = useCallback((id: string) => {
    setButterflyEvents(prev => prev.filter(e => e.id !== id))
  }, [])

  const handleChoice = async (choice: Choice) => {
    if (isStreaming) return
    
    // Play SFX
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
            people: gameState.people.map(p => ({ ...p, notes: [] })), // Omit large notes array
            decisionLog: gameState.decisionLog?.slice(-3) || [] // Only send last 3 decisions for context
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

            // Phase 4A: Append to decision log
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

            // Phase 2A: Detect butterfly effects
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

            // Navigate to summary on game over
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
    <div className="min-h-screen relative overflow-hidden bg-[#0c0f16] font-sans">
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

      <motion.div 
        animate={shakeAnimation}
        className="max-w-[1600px] mx-auto p-6 h-screen flex flex-col relative z-10"
      >
        <IdentityToggle activeIdentity={gameState.activeIdentity} isLocked={!gameState.identitySwitchAvailable} symbioteBonded={gameState.symbioteBonded} />

        {/* Phase 2B: Chapter Progress Bar */}
        <ChapterProgress currentChapter={gameState.chapter} />
        
        <motion.div layout className="mb-4">
          <ChapterTitle 
            title={gameState.currentSceneTitle || gameState.chapterTitle} 
            location={gameState.location} 
            date={gameState.date} 
          />
        </motion.div>
        
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
          
          {/* Left Panel - Narrative */}
          <motion.div 
            layout
            className="lg:col-span-8 flex flex-col rounded-2xl overflow-hidden shadow-2xl relative bg-[#12161f]/60 backdrop-blur-xl border border-[#1e2430]/80"
          >
            <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${!isPeter ? 'opacity-100 shadow-[inset_0_0_80px_rgba(192,39,45,0.07)]' : 'opacity-0'}`} />
            
            <NarrativeDisplay 
              narrative={narrative} 
              speakerLines={speakerLines} 
              isStreaming={isStreaming} 
              isFlickering={gameState.peterStressLevel > 75} 
            />
            
            <div className="relative p-8 border-t-2 border-[#c0272d]/40 bg-[#0c0f16]/90 backdrop-blur-md overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)]" style={{ backgroundSize: '20px 20px, 40px 40px' }} />
              
              <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 text-[#c0272d] opacity-[0.03] pointer-events-none" viewBox="0 0 100 100" fill="currentColor">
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
          
          {/* Right Panel - Stats */}
          <motion.div layout className="lg:col-span-4 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
            
            <motion.div whileHover={{ y: -2 }} className="bg-[#12161f]/60 backdrop-blur-md p-5 rounded-2xl border border-[#1e2430]/80 shadow-lg">
              <JuggleMeter commitments={gameState.juggleCommitments} />
            </motion.div>
            
            <motion.div whileHover={{ y: -2 }} className="bg-[#12161f]/60 backdrop-blur-md p-5 rounded-2xl border border-[#1e2430]/80 shadow-lg">
              <RelationshipPanel people={gameState.people} />
            </motion.div>
            
            <motion.div whileHover={{ y: -2 }} className="bg-[#12161f]/60 backdrop-blur-md p-5 rounded-2xl border border-[#1e2430]/80 shadow-lg">
              <ReputationPanel 
                queensReputation={gameState.queensReputation} 
                cityFear={gameState.cityFear} 
                bugleSpin={gameState.bugleSpin} 
              />
            </motion.div>
            
            <div className="bg-[#12161f]/60 backdrop-blur-md p-5 rounded-2xl border border-[#1e2430]/80 shadow-lg flex gap-6">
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

            {/* Phase 4A: Decision Log */}
            <DecisionLog entries={gameState.decisionLog || []} />
            
          </motion.div>
        </div>
      </motion.div>

      {/* Phase 2A: Butterfly Toast */}
      <ButterflyToast events={butterflyEvents} onDismiss={dismissButterfly} />

      <NewsTicker state={gameState} />
    </div>
  )
}
