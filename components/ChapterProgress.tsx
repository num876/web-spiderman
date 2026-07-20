'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Chapter } from '@/types/game'

const CHAPTERS: { id: Chapter; label: string; short: string }[] = [
  { id: 'ch1-the-bite',         label: 'The Bite',         short: 'CH1' },
  { id: 'ch2-with-great-power', label: 'With Great Power', short: 'CH2' },
  { id: 'ch3-the-long-fall',    label: 'The Long Fall',    short: 'CH3' },
  { id: 'ch4-the-fallout',      label: 'The Fallout',      short: 'CH4' },
  { id: 'ch5-the-reckoning',    label: 'The Reckoning',    short: 'CH5' },
]

interface ChapterProgressProps {
  currentChapter: Chapter
}

export function ChapterProgress({ currentChapter }: ChapterProgressProps) {
  const currentIndex = CHAPTERS.findIndex(c => c.id === currentChapter)

  return (
    <div className="flex items-center justify-center gap-0 my-3">
      {CHAPTERS.map((ch, idx) => {
        const isPast    = idx < currentIndex
        const isCurrent = idx === currentIndex
        const isFuture  = idx > currentIndex

        return (
          <React.Fragment key={ch.id}>
            {/* Node */}
            <div className="relative group flex flex-col items-center">
              <motion.div
                className={`w-2.5 h-2.5 rounded-full border-2 transition-all duration-500 ${
                  isCurrent
                    ? 'bg-[#c0272d] border-[#c0272d] shadow-[0_0_10px_rgba(192,39,45,0.8)] scale-125'
                    : isPast
                    ? 'bg-[#d4a017] border-[#d4a017]'
                    : 'bg-transparent border-[#2a3241]'
                }`}
                animate={isCurrent ? { scale: [1.25, 1.4, 1.25] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              />
              {/* Tooltip */}
              <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center pointer-events-none z-50">
                <div className="bg-[#0c0f16] border border-[#1e2430] rounded px-2 py-1 whitespace-nowrap shadow-xl">
                  <p className={`text-[10px] font-mono uppercase tracking-widest ${
                    isCurrent ? 'text-[#c0272d]' : isPast ? 'text-[#d4a017]' : 'text-[#5c6478]'
                  }`}>{ch.short}</p>
                  <p className="text-[11px] text-[#eef1f8]">{ch.label}</p>
                </div>
                <div className="w-2 h-2 bg-[#0c0f16] border-r border-b border-[#1e2430] rotate-45 -mt-1" />
              </div>
            </div>

            {/* Connector line */}
            {idx < CHAPTERS.length - 1 && (
              <div className="w-10 h-px relative overflow-hidden mx-0.5">
                <div className="absolute inset-0 bg-[#2a3241]" />
                {isPast && (
                  <motion.div
                    className="absolute inset-0 bg-[#d4a017]"
                    initial={{ scaleX: 0, originX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6 }}
                  />
                )}
              </div>
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}
