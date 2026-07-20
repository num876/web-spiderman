'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DecisionLogEntry } from '@/types/game'
import { BookOpen, Shield, Zap, AlertCircle, Skull, ChevronDown, ChevronUp } from 'lucide-react'

const CHAPTER_LABELS: Record<string, string> = {
  'ch1-the-bite':         'Ch1 — The Bite',
  'ch2-with-great-power': 'Ch2 — With Great Power',
  'ch3-the-long-fall':    'Ch3 — The Long Fall',
  'ch4-the-fallout':      'Ch4 — The Fallout',
  'ch5-the-reckoning':    'Ch5 — The Reckoning',
}

const riskIcon = (risk: string) => {
  switch (risk) {
    case 'safe':          return <Shield className="w-3 h-3 text-[#8b94a8]" />
    case 'bold':          return <Zap className="w-3 h-3 text-[#d4a017]" />
    case 'reckless':      return <AlertCircle className="w-3 h-3 text-[#c0272d]" />
    case 'the-web-snaps': return <Skull className="w-3 h-3 text-red-500" />
    default: return null
  }
}

const riskColor = (risk: string) => {
  switch (risk) {
    case 'bold':          return 'border-l-[#d4a017]'
    case 'reckless':      return 'border-l-[#c0272d]'
    case 'the-web-snaps': return 'border-l-red-500'
    default:              return 'border-l-[#2a3241]'
  }
}

interface DecisionLogProps {
  entries: DecisionLogEntry[]
}

export function DecisionLog({ entries }: DecisionLogProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-[#12161f]/60 backdrop-blur-md rounded-2xl border border-[#1e2430]/80 shadow-lg overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between p-4 hover:bg-[#1e2430]/30 transition-colors"
      >
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#d4a017]" />
          <span className="font-bebas text-lg tracking-wider text-[#eef1f8] uppercase">Decision Journal</span>
          <span className="text-xs font-mono text-[#5c6478] ml-1">({entries.length})</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-[#5c6478]" /> : <ChevronDown className="w-4 h-4 text-[#5c6478]" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
              {entries.length === 0 && (
                <p className="text-xs text-[#5c6478] italic text-center py-4">No decisions recorded yet.</p>
              )}
              {[...entries].reverse().map((entry, i) => (
                <div
                  key={i}
                  className={`border-l-2 pl-3 py-1 ${riskColor(entry.risk)}`}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    {riskIcon(entry.risk)}
                    <span className="text-[10px] font-mono text-[#5c6478] uppercase tracking-widest">
                      {CHAPTER_LABELS[entry.chapter] || entry.chapter} · Turn {entry.turn}
                    </span>
                  </div>
                  <p className="text-xs text-[#eef1f8]">{entry.choiceLabel}</p>
                  <p className="text-[10px] text-[#5c6478]">{entry.sceneTitle}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
