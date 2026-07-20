'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { GameModifiers } from '@/types/game'
import { Shield, Skull, Clock, Zap, Eye, ChevronRight, History } from 'lucide-react'

interface PastRun {
  sessionId: string
  outcome: string
  runNumber: number
  date: string
}

const OUTCOME_LABELS: Record<string, string> = {
  'the-man-who-stopped': 'The Man Who Stopped',
  'the-system-wins':     'The System Wins',
  'quiet-defeat':        'Quiet Defeat',
  'what-oscorp-owes':    "What Oscorp Owes",
}

const MODIFIER_CARDS = [
  {
    id: 'noSecondChances' as keyof GameModifiers,
    icon: <Skull className="w-5 h-5" />,
    name: 'No Second Chances',
    desc: '"The-web-snaps" choices are amplified. There is no walking back.',
    color: 'border-red-500/40 hover:border-red-500',
    activeColor: 'border-red-500 bg-red-500/10',
    textColor: 'text-red-400',
  },
  {
    id: 'stacysWatch' as keyof GameModifiers,
    icon: <Shield className="w-5 h-5" />,
    name: "Stacy's Watch",
    desc: 'Captain Stacy begins already suspicious. NYPD starts as an enemy.',
    color: 'border-[#1a4a8c]/40 hover:border-[#1a4a8c]',
    activeColor: 'border-[#1a4a8c] bg-[#1a4a8c]/10',
    textColor: 'text-[#6b9dd4]',
  },
  {
    id: 'weightOfBen' as keyof GameModifiers,
    icon: <Clock className="w-5 h-5" />,
    name: 'The Weight of Ben',
    desc: "Uncle Ben's death is locked in from turn 1. There is no wrestling choice.",
    color: 'border-[#5c6478]/40 hover:border-[#5c6478]',
    activeColor: 'border-[#5c6478] bg-[#5c6478]/10',
    textColor: 'text-[#8b94a8]',
  },
  {
    id: 'brokeParker' as keyof GameModifiers,
    icon: <Zap className="w-5 h-5" />,
    name: 'Broke Parker',
    desc: 'Start in financial desperation. Every money choice hits harder.',
    color: 'border-[#d4a017]/40 hover:border-[#d4a017]',
    activeColor: 'border-[#d4a017] bg-[#d4a017]/10',
    textColor: 'text-[#d4a017]',
  },
  {
    id: 'toomesKnows' as keyof GameModifiers,
    icon: <Eye className="w-5 h-5" />,
    name: 'Toomes Knows',
    desc: 'Vulture begins already adversarial. The grievance weight starts at 20.',
    color: 'border-[#c0272d]/40 hover:border-[#c0272d]',
    activeColor: 'border-[#c0272d] bg-[#c0272d]/10',
    textColor: 'text-[#c0272d]',
  },
]

export default function Home() {
  const router = useRouter()
  const [modifiers, setModifiers] = useState<GameModifiers>({
    noSecondChances: false,
    stacysWatch: false,
    weightOfBen: false,
    brokeParker: false,
    toomesKnows: false,
  })
  const [pastRuns, setPastRuns] = useState<PastRun[]>([])
  const [showHistory, setShowHistory] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('web-past-runs')
    if (saved) {
      try { setPastRuns(JSON.parse(saved)) } catch {}
    }
  }, [])

  const handleStart = () => {
    const randomSessionId = Math.random().toString(36).substring(2, 15)
    const runNumber = pastRuns.length + 1
    localStorage.setItem('web-next-modifiers', JSON.stringify(modifiers))
    localStorage.setItem('web-run-number', String(runNumber))
    router.push(`/queens/${randomSessionId}`)
  }

  const toggleMod = (id: keyof GameModifiers) => {
    setModifiers(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const activeCount = Object.values(modifiers).filter(Boolean).length

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0c0f16] flex flex-col items-center justify-center px-4 py-8 font-sans">
      
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#12161f] via-[#0c0f16] to-[#0c0f16]"
      />
      <div className="absolute inset-0 bg-halftone opacity-50 mix-blend-overlay pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(26,74,140,0.08)_0%,transparent_40%)] pointer-events-none" />
      <div className="absolute bottom-[-30%] right-[-20%] w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(192,39,45,0.08)_0%,transparent_40%)] pointer-events-none" />

      <div className="w-full max-w-lg space-y-6 relative z-10">
        
        {/* Title */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center relative py-2"
        >
          <div className="absolute inset-0 font-bebas text-[5.5rem] tracking-[0.25em] text-transparent select-none" style={{ WebkitTextStroke: '2px rgba(192,39,45,0.5)', transform: 'translate(-4px, 2px)' }}>WEB</div>
          <div className="absolute inset-0 font-bebas text-[5.5rem] tracking-[0.25em] text-transparent select-none" style={{ WebkitTextStroke: '2px rgba(26,74,140,0.5)', transform: 'translate(4px, -2px)' }}>WEB</div>
          <motion.h1 
            initial={{ letterSpacing: '0.1em' }}
            animate={{ letterSpacing: '0.25em' }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="relative font-bebas text-[5.5rem] text-[#eef1f8] drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] z-10"
          >
            WEB
          </motion.h1>
          <p className="font-mono text-[#eef1f8] mt-2 tracking-[0.2em] uppercase text-xs drop-shadow-[0_2px_4px_rgba(192,39,45,0.8)] font-bold">
            A Spider-Man Narrative Simulation
          </p>
        </motion.div>

        {/* Past Runs */}
        {pastRuns.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <button
              onClick={() => setShowHistory(h => !h)}
              className="w-full flex items-center justify-between p-3.5 bg-[#12161f]/60 border border-[#1e2430] rounded-xl active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-[#d4a017]" />
                <span className="text-sm font-mono text-[#8b94a8] uppercase tracking-widest">
                  {pastRuns.length} Past Run{pastRuns.length !== 1 ? 's' : ''}
                </span>
              </div>
              <ChevronRight className={`w-4 h-4 text-[#5c6478] transition-transform ${showHistory ? 'rotate-90' : ''}`} />
            </button>
            <AnimatePresence>
              {showHistory && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-2 space-y-2">
                    {[...pastRuns].reverse().slice(0, 5).map(run => (
                      <div key={run.sessionId} className="flex items-center justify-between px-3 py-2.5 bg-[#0c0f16]/60 border border-[#1e2430] rounded-lg">
                        <span className="text-xs font-mono text-[#5c6478] shrink-0">Run #{run.runNumber}</span>
                        <span className="text-xs text-[#8b94a8] truncate mx-3">{OUTCOME_LABELS[run.outcome] || run.outcome}</span>
                        <button
                          onClick={() => router.push(`/queens/${run.sessionId}`)}
                          className="text-[10px] font-mono text-[#d4a017] uppercase tracking-widest shrink-0 py-1 px-2 rounded border border-[#d4a017]/30 active:scale-95"
                        >
                          Resume
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* New Game+ Modifiers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="space-y-2.5"
        >
          <div className="flex items-center justify-between px-0.5">
            <p className="font-mono text-[#5c6478] text-xs uppercase tracking-widest">
              New Game+ Modifiers
            </p>
            {activeCount > 0 && (
              <span className="text-xs font-mono text-[#c0272d] uppercase tracking-widest">
                {activeCount} Active
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 gap-2">
            {MODIFIER_CARDS.map(mod => {
              const isActive = modifiers[mod.id]
              return (
                <motion.button
                  key={mod.id}
                  onClick={() => toggleMod(mod.id)}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-3 p-3.5 border rounded-xl text-left transition-all duration-200 ${
                    isActive ? mod.activeColor : `bg-[#12161f]/40 ${mod.color}`
                  }`}
                >
                  <div className={`shrink-0 ${isActive ? mod.textColor : 'text-[#5c6478]'}`}>
                    {mod.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold ${isActive ? mod.textColor : 'text-[#8b94a8]'}`}>
                      {mod.name}
                    </p>
                    <p className="text-xs text-[#5c6478] mt-0.5 leading-relaxed">{mod.desc}</p>
                  </div>
                  <div className={`shrink-0 w-5 h-5 rounded border-2 transition-all ${
                    isActive ? `${mod.textColor.replace('text', 'border')} bg-current/20` : 'border-[#2a3241]'
                  }`}>
                    {isActive && <div className="w-full h-full flex items-center justify-center text-[10px]">✓</div>}
                  </div>
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Start Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="pb-4"
        >
          <div onClick={handleStart} className="group relative cursor-pointer">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#c0272d] via-[#eef1f8] to-[#1a4a8c] rounded blur-lg opacity-40 group-active:opacity-100 transition duration-300"></div>
            <button className="relative w-full py-5 bg-[#0c0f16]/90 backdrop-blur-xl border border-[#c0272d]/50 rounded font-bebas text-3xl tracking-widest uppercase text-[#eef1f8] transition-all overflow-hidden flex items-center justify-center gap-4 active:scale-[0.98]">
              <span className="relative z-10">
                {pastRuns.length > 0 ? `Begin Run #${pastRuns.length + 1}` : 'Thwip into Chapter 1'}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
