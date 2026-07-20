import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Choice } from '@/types/game'
import { AlertCircle, Shield, Zap, Skull } from 'lucide-react'

interface Props {
  choices: Choice[]
  onSelect: (choice: Choice) => void
  disabled: boolean
}

export function DecisionPanel({ choices, onSelect, disabled }: Props) {
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (disabled || choices.length === 0) return
      
      const key = e.key
      const index = parseInt(key) - 1
      if (!isNaN(index) && index >= 0 && index < choices.length) {
        onSelect(choices[index])
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [choices, disabled, onSelect])

  const getRiskStyles = (risk: Choice['risk']) => {
    switch (risk) {
      case 'safe': return 'border-[#1e2430] hover:border-[#1a4a8c] text-[#eef1f8] hover:shadow-[0_0_15px_rgba(26,74,140,0.3)]'
      case 'bold': return 'border-[#d4a017]/40 hover:border-[#d4a017] text-[#d4a017] hover:shadow-[0_0_15px_rgba(212,160,23,0.3)]'
      case 'reckless': return 'border-[#c0272d]/40 hover:border-[#c0272d] text-[#c0272d] hover:shadow-[0_0_15px_rgba(192,39,45,0.3)]'
      case 'the-web-snaps': return 'border-[#9b1c1c] hover:border-[#ff0000] text-[#ff0000] hover:bg-[#9b1c1c]/10 hover:shadow-[0_0_20px_rgba(255,0,0,0.5)]'
      default: return 'border-[#1e2430]'
    }
  }

  const getRiskIcon = (risk: Choice['risk']) => {
    switch (risk) {
      case 'safe': return <Shield className="w-4 h-4" />
      case 'bold': return <Zap className="w-4 h-4" />
      case 'reckless': return <AlertCircle className="w-4 h-4" />
      case 'the-web-snaps': return <Skull className="w-4 h-4" />
      default: return null
    }
  }

  if (choices.length === 0) return null

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {choices.map((choice, idx) => (
          <motion.button
            key={choice.id}
            initial={{ opacity: 0, x: -20, skewX: -5 }}
            animate={{ opacity: 1, x: 0, skewX: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, delay: idx * 0.1, type: "spring" }}
            onClick={() => onSelect(choice)}
            disabled={disabled}
            className={`w-full text-left p-5 border-l-4 bg-[#0c0f16]/80 backdrop-blur-sm transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${getRiskStyles(choice.risk)} ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-1 hover:scale-[1.01]'}`}
            style={{ clipPath: 'polygon(0 0, 100% 0, 98% 100%, 2% 100%)' }}
          >
            {/* Hover Glint Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />

            <div className="flex flex-col relative z-10">
              <span className="font-bebas text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#eef1f8] to-[#8b94a8] group-hover:from-white group-hover:to-[#eef1f8] drop-shadow-sm">
                <span className="opacity-50 mr-2 text-sm">{idx + 1}.</span> {choice.label}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest opacity-80 mt-1 flex items-center gap-2">
                Identity: <span className={`${choice.identity === 'spiderman' ? 'text-[#c0272d]' : 'text-[#d4a017]'}`}>{choice.identity}</span>
              </span>
            </div>
            
            <div className={`flex items-center gap-3 opacity-70 group-hover:opacity-100 transition-opacity relative z-10 ${
              choice.risk === 'the-web-snaps' ? 'text-red-500 animate-pulse' : ''
            }`}>
              <span className="text-[10px] font-mono uppercase tracking-widest hidden sm:inline-block font-bold">
                [{choice.risk.replace('-', ' ')}]
              </span>
              {getRiskIcon(choice.risk)}
            </div>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  )
}
