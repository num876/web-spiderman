import React from 'react'
import { motion } from 'framer-motion'
import { GameState } from '@/types/game'

export function NewsTicker({ state, inline = false }: { state: GameState; inline?: boolean }) {
  if (state.turn === 0) return null

  const getHeadlines = () => {
    const lines = []
    
    // Core Bugle Headline
    if (state.publicPerception === 'hero') {
      lines.push("DAILY BUGLE: MASKED VIGILANTE CONTINUES TO EVADE LAW - MENACE OR MISUNDERSTOOD?")
    } else if (state.publicPerception === 'menace') {
      lines.push("DAILY BUGLE EXCLUSIVE: SPIDER-MAN LEADS CITY INTO CHAOS!")
    } else {
      lines.push("DAILY BUGLE: NYPD REFUSES TO COMMENT ON RECENT SPIDER-MAN SIGHTINGS")
    }

    // Fear Level
    if (state.cityFear > 70) {
      lines.push("MAYOR CALLS FOR CALM AS 'VULTURE' ATTACKS ESCALATE")
    } else if (state.cityFear < 30) {
      lines.push("CRIME RATES STABILIZE IN QUEENS AMIDST VIGILANTE RUMORS")
    }

    // Story Arc Specifics
    if (state.oscorpConnectionRevealed) {
      lines.push("OSCORP SHARES TUMBLE AS DOJ INVESTIGATES ILLEGAL WEAPONS RUMORS")
    }
    
    if (state.oscorpEnforcer) {
      lines.push("OP-ED: IS SPIDER-MAN ON NORMAN OSBORN'S PAYROLL?")
    }

    if (state.symbioteBonded) {
      lines.push("EYEWITNESS: 'IT WASN'T A SUIT. IT MOVED LIKE LIQUID SHADOW.'")
    }

    return lines
  }

  const headlines = getHeadlines()
  const tickerText = headlines.join(" ••• ") + " ••• "

  if (inline) {
    return (
      <div className="w-full h-7 bg-[#c0272d] text-white flex items-center overflow-hidden border-b border-[#8a1c20]">
        <div className="bg-black text-[#c0272d] font-bebas tracking-widest px-3 h-full flex items-center border-r-2 border-[#8a1c20] shrink-0 whitespace-nowrap text-xs">
          BREAKING
        </div>
        <div className="flex-1 overflow-hidden relative h-full flex items-center">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
            className="whitespace-nowrap font-mono text-xs tracking-widest flex items-center gap-8 pl-3"
          >
            <span>{tickerText}</span>
            <span>{tickerText}</span>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-0 left-0 w-full h-8 bg-[#c0272d] text-white flex items-center overflow-hidden z-50 border-t border-[#8a1c20]">
      <div className="bg-black text-[#c0272d] font-bebas tracking-widest px-4 h-full flex items-center border-r-2 border-[#8a1c20] shadow-lg shrink-0 z-10 whitespace-nowrap">
        BREAKING NEWS
      </div>
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          className="whitespace-nowrap font-mono text-sm tracking-widest flex items-center gap-8 pl-4"
        >
          <span>{tickerText}</span>
          <span>{tickerText}</span>
        </motion.div>
      </div>
    </div>
  )
}
