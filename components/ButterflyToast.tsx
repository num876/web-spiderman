'use client'
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap } from 'lucide-react'

export interface ButterflyEvent {
  id: string
  message: string
}

interface ButterflyToastProps {
  events: ButterflyEvent[]
  onDismiss: (id: string) => void
}

export function ButterflyToast({ events, onDismiss }: ButterflyToastProps) {
  // Auto-dismiss after 5 seconds
  useEffect(() => {
    if (events.length === 0) return
    const latest = events[events.length - 1]
    const timer = setTimeout(() => onDismiss(latest.id), 5000)
    return () => clearTimeout(timer)
  }, [events, onDismiss])

  return (
    <div className="fixed bottom-24 left-3 z-50 space-y-2 max-w-[calc(100vw-1.5rem)] pointer-events-none">
      <AnimatePresence>
        {events.map(event => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ duration: 0.4, type: 'spring' }}
            className="pointer-events-auto flex items-start gap-3 bg-[#12161f]/90 backdrop-blur-xl border border-[#d4a017]/30 rounded-xl p-4 shadow-2xl shadow-[#d4a017]/10"
          >
            <div className="shrink-0 w-7 h-7 rounded-full bg-[#d4a017]/10 border border-[#d4a017]/40 flex items-center justify-center mt-0.5">
              <Zap className="w-3.5 h-3.5 text-[#d4a017]" />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#d4a017] mb-1">Consequence</p>
              <p className="text-sm text-[#eef1f8] leading-relaxed italic">{event.message}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

// Helper: diff two GameStates and return butterfly messages
export function detectButterflyEffects(prev: Record<string, unknown>, next: Record<string, unknown>): string[] {
  const messages: string[] = []

  const vgw = (next.vultureGrievanceWeight as number) - (prev.vultureGrievanceWeight as number)
  if (vgw >= 8)  messages.push("Toomes noticed that. His view of you just shifted.")
  if (vgw <= -5) messages.push("That choice hardens Toomes. He's less reachable now.")

  const cl = (next.crewLoyalty as number) - (prev.crewLoyalty as number)
  if (cl <= -10) messages.push("Word spreads through Toomes's crew. Trust is fracturing.")
  if (cl >= 5)   messages.push("Toomes's crew heard what you did. It complicates things for him.")

  if (prev.nypdTrust !== next.nypdTrust) {
    if (next.nypdTrust === 'allies') messages.push("Stacy doesn't forget. The NYPD just became a variable, not an obstacle.")
    if (next.nypdTrust === 'hunted') messages.push("That decision put you on Stacy's list. The finale just got harder.")
  }

  if (prev.bensFate !== next.bensFate && next.bensFate === 'died') {
    messages.push("Ben is gone. Everything Peter does from here carries that weight.")
  }

  if (prev.flashDynamic !== next.flashDynamic) {
    if (next.flashDynamic === 'terrified') messages.push("Flash won't forget what you did. That could go either way.")
    if (next.flashDynamic === 'respectful') messages.push("Something changed in the way Flash sees you.")
  }

  if (!prev.toomesFamilyConnectionKnown && next.toomesFamilyConnectionKnown) {
    messages.push("Liz is now a live wire. Every move near Toomes carries a new cost.")
  }

  if (!prev.oscorpConnectionRevealed && next.oscorpConnectionRevealed) {
    messages.push("Oscorp's hand is visible now. The moral calculus of Ch5 just changed.")
  }

  if (prev.financialStability !== next.financialStability) {
    if (next.financialStability === 'desperate') messages.push("The Parkers are desperate now. That kind of pressure warps decisions.")
    if (next.financialStability === 'stable')    messages.push("The financial pressure eases — but at what cost?")
  }

  const niPrev = (prev.normansInterest as number) || 0
  const niNext = (next.normansInterest as number) || 0
  if (niNext > niPrev && niNext >= 10) {
    messages.push("Norman Osborn is paying attention to you. That is rarely a good thing.")
  }

  const ssPrev = (prev.secrecyScore as number) || 0
  const ssNext = (next.secrecyScore as number) || 0
  if (ssNext > ssPrev) {
    messages.push("Your secret is slightly safer. But the lie is getting heavier.")
  }

  const stressPrev = (prev.peterStressLevel as number) || 0
  const stressNext = (next.peterStressLevel as number) || 0
  if (stressNext - stressPrev >= 15) {
    messages.push("The pressure is mounting. You can't keep this pace up forever.")
  }

  if (prev.publicPerception !== next.publicPerception) {
    if (next.publicPerception === 'hero') messages.push("The city is starting to believe in Spider-Man.")
    if (next.publicPerception === 'menace') messages.push("Jameson's narrative is winning. The city fears you.")
  }

  return messages
}
