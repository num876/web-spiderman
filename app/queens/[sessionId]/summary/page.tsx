'use client'
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { GameState, DecisionLogEntry } from '@/types/game'
import { Shield, Skull, Award, Users, BookOpen, RefreshCw } from 'lucide-react'

const OUTCOME_META: Record<string, { title: string; subtitle: string; color: string; glow: string }> = {
  'the-man-who-stopped': {
    title: 'THE MAN WHO STOPPED',
    subtitle: 'Toomes surrendered on his own terms. You treated the real problem as the real problem.',
    color: 'text-[#d4a017]',
    glow: 'shadow-[0_0_60px_rgba(212,160,23,0.3)]',
  },
  'the-system-wins': {
    title: 'THE SYSTEM WINS',
    subtitle: 'Toomes is incarcerated. Justice was served. It feels like a loss.',
    color: 'text-[#1a4a8c]',
    glow: 'shadow-[0_0_60px_rgba(26,74,140,0.3)]',
  },
  'quiet-defeat': {
    title: 'QUIET DEFEAT',
    subtitle: 'The city is safer. Nobody will write about what it cost.',
    color: 'text-[#5c6478]',
    glow: '',
  },
  'what-oscorp-owes': {
    title: 'WHAT OSCORP OWES',
    subtitle: 'Toomes got his measure of justice. Spider-Man chose not to intervene.',
    color: 'text-[#c0272d]',
    glow: 'shadow-[0_0_60px_rgba(192,39,45,0.3)]',
  },
  'the-web-snapped': {
    title: 'THE WEB SNAPPED',
    subtitle: 'You pushed too far. The web broke. This is how the story ends when Peter Parker runs out of chances.',
    color: 'text-red-500',
    glow: 'shadow-[0_0_60px_rgba(255,0,0,0.3)]',
  },
}

const STATUS_COLOR: Record<string, string> = {
  close: 'text-[#d4a017]',
  good: 'text-[#4ade80]',
  strained: 'text-[#c0272d]',
  broken: 'text-[#9b1c1c]',
  distant: 'text-[#5c6478]',
  unaware: 'text-[#5c6478]',
}

const RISK_COLOR: Record<string, string> = {
  safe: 'text-[#8b94a8]',
  bold: 'text-[#d4a017]',
  reckless: 'text-[#c0272d]',
  'the-web-snaps': 'text-red-500',
}

export default function SummaryPage() {
  const params = useParams()
  const router = useRouter()
  const sessionId = params.sessionId as string

  const [state, setState] = useState<GameState | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem(`web-session-${sessionId}`)
    if (saved) {
      try { setState(JSON.parse(saved)) } catch {}
    }
  }, [sessionId])

  const handlePlayAgain = () => {
    const savedRuns = JSON.parse(localStorage.getItem('web-past-runs') || '[]')
    if (state) {
      savedRuns.push({
        sessionId,
        outcome: state.outcome,
        runNumber: state.runNumber,
        date: new Date().toISOString(),
      })
      localStorage.setItem('web-past-runs', JSON.stringify(savedRuns.slice(-10)))
    }
    router.push('/')
  }

  if (!state) {
    return (
      <div className="min-h-screen bg-[#0c0f16] flex items-center justify-center">
        <p className="text-[#5c6478] font-mono">Loading case file...</p>
      </div>
    )
  }

  const outcome = state.outcome || 'quiet-defeat'
  const meta = OUTCOME_META[outcome] || OUTCOME_META['quiet-defeat']
  const keyDecisions = (state.decisionLog || []).filter(d => d.risk !== 'safe').slice(-8)

  return (
    <div className="min-h-screen bg-[#0c0f16] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(192,39,45,0.05)_0%,transparent_60%)] pointer-events-none" />

      <div className="w-full max-w-lg mx-auto px-4 py-10 space-y-6 relative z-10">

        {/* Outcome Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-3"
        >
          <p className="font-mono text-[#5c6478] text-xs uppercase tracking-widest">Run #{state.runNumber} Complete</p>
          <div className={`inline-block w-full px-5 py-5 bg-[#12161f]/80 border border-[#1e2430] rounded-2xl ${meta.glow}`}>
            <p className={`font-bebas text-4xl tracking-widest ${meta.color}`}>{meta.title}</p>
          </div>
          <p className="text-[#8b94a8] text-sm italic leading-relaxed">{meta.subtitle}</p>
        </motion.div>

        {/* Key Stats — 2x2 grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 gap-3"
        >
          {[
            { label: "Ben's Fate", value: state.bensFate?.replace(/-/g, ' ') || '—' },
            { label: 'NYPD', value: state.nypdTrust || '—' },
            { label: 'Finances', value: state.financialStability || '—' },
            { label: 'Vulture', value: state.vultureArc || '—' },
          ].map(stat => (
            <div key={stat.label} className="bg-[#12161f]/60 border border-[#1e2430] rounded-xl p-3 text-center">
              <p className="text-[10px] font-mono text-[#5c6478] uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-sm text-[#eef1f8] font-medium capitalize leading-snug">{stat.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Relationship Web */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-[#12161f]/60 border border-[#1e2430] rounded-2xl p-4 space-y-3"
        >
          <div className="flex items-center gap-2 border-b border-[#1e2430] pb-2">
            <Users className="w-4 h-4 text-[#d4a017]" />
            <h2 className="font-bebas text-lg tracking-wider text-[#eef1f8] uppercase">Final Relationships</h2>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {state.people.map(person => (
              <div key={person.id} className="flex items-center gap-2">
                <img
                  src={`/avatars/${person.id}.png`}
                  alt={person.name}
                  className="w-8 h-8 rounded-full object-cover border border-[#1e2430] shrink-0"
                  onError={e => { (e.target as HTMLImageElement).src = '' }}
                />
                <div className="min-w-0">
                  <p className="text-xs text-[#eef1f8] font-medium truncate">{person.name}</p>
                  <p className={`text-[10px] font-mono uppercase ${STATUS_COLOR[person.status] || 'text-[#5c6478]'}`}>
                    {person.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Decision Log */}
        {keyDecisions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-[#12161f]/60 border border-[#1e2430] rounded-2xl p-4 space-y-3"
          >
            <div className="flex items-center gap-2 border-b border-[#1e2430] pb-2">
              <BookOpen className="w-4 h-4 text-[#d4a017]" />
              <h2 className="font-bebas text-lg tracking-wider text-[#eef1f8] uppercase">Pivotal Decisions</h2>
            </div>
            <div className="space-y-3">
              {keyDecisions.map((entry, i) => (
                <div key={i} className={`border-l-2 pl-3 ${entry.risk === 'the-web-snaps' ? 'border-l-red-500' : entry.risk === 'reckless' ? 'border-l-[#c0272d]' : 'border-l-[#d4a017]'}`}>
                  <p className={`text-[10px] font-mono uppercase tracking-widest ${RISK_COLOR[entry.risk]}`}>
                    {entry.chapter.replace('ch', 'Chapter ').replace(/-/g, ' ')} · Turn {entry.turn}
                  </p>
                  <p className="text-sm text-[#eef1f8] leading-snug">{entry.choiceLabel}</p>
                  <p className="text-[10px] text-[#5c6478] italic">{entry.sceneTitle}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Play Again */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="pb-6"
        >
          <button
            onClick={handlePlayAgain}
            className="group relative w-full flex items-center justify-center gap-3 px-6 py-5 bg-[#0c0f16]/90 border border-[#c0272d]/50 rounded font-bebas text-2xl tracking-widest uppercase text-[#eef1f8] active:scale-[0.98] transition-transform"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-[#c0272d] via-[#eef1f8] to-[#1a4a8c] rounded blur-lg opacity-0 group-hover:opacity-40 transition duration-500" />
            <RefreshCw className="w-5 h-5 relative z-10 group-hover:rotate-180 transition-transform duration-500" />
            <span className="relative z-10">Play Again — Different Path</span>
          </button>
        </motion.div>

      </div>
    </div>
  )
}
