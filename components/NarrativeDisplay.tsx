import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Loader2 } from 'lucide-react'

interface Props {
  narrative: string
  speakerLines: { character: string, line: string }[]
  isStreaming: boolean
  isFlickering: boolean
}

export function NarrativeDisplay({ narrative, speakerLines, isStreaming, isFlickering }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when content changes during stream
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [narrative, speakerLines])

  return (
    <div 
      ref={containerRef}
      className={`flex-1 p-4 overflow-y-auto custom-scrollbar relative z-10 ${isFlickering ? 'animate-pulse' : ''}`}
    >
      <div className="space-y-4">
        
        {/* Prose */}
        {narrative && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[#eef1f8] leading-relaxed text-base whitespace-pre-wrap font-sans font-light drop-shadow-md"
          >
            {narrative}
          </motion.div>
        )}

        {/* Dialogue */}
        {speakerLines.length > 0 && (
          <div className="space-y-3 mt-4">
            <AnimatePresence>
              {speakerLines.map((line, idx) => {
                const isPeterOrSpidey = line.character.toLowerCase().includes('peter') || line.character.toLowerCase().includes('spider') || line.character.toLowerCase().includes('symbiote')
                const isSymbiote = line.character.toLowerCase().includes('symbiote')
                const charLower = line.character.toLowerCase()
                let avatarId = 'unknown'
                
                if (charLower.includes('peter')) avatarId = 'peter'
                else if (charLower.includes('symbiote')) avatarId = 'symbiote'
                else if (charLower.includes('spider')) avatarId = 'spider-man'
                else if (charLower.includes('mary jane') || charLower === 'mj') avatarId = 'mj'
                else if (charLower.includes('harry')) avatarId = 'harry'
                else if (charLower.includes('may')) avatarId = 'may'
                else if (charLower.includes('ben')) avatarId = 'ben'
                else if (charLower.includes('flash')) avatarId = 'flash'
                else if (charLower.includes('liz')) avatarId = 'liz'
                else if (charLower.includes('stacy') || charLower.includes('george')) avatarId = 'stacy'
                else if (charLower.includes('gwen')) avatarId = 'gwen'
                else if (charLower.includes('toomes') || charLower.includes('vulture')) avatarId = 'toomes'
                else if (charLower.includes('norman') || charLower.includes('goblin')) avatarId = 'norman'
                else if (charLower.includes('jameson') || charLower === 'jjj') avatarId = 'jjj'
                               
                                
                return (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className={`flex items-start gap-3 ${isPeterOrSpidey ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-full overflow-hidden shrink-0 mt-1 border-2 ${isPeterOrSpidey ? (isSymbiote ? 'border-white/50' : 'border-[#1a4a8c]') : 'border-[#1e2430]'}`}>
                      <img 
                        src={`/avatars/${avatarId}.png`} 
                        alt={line.character}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%235c6478"%3E%3Cpath d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/%3E%3C/svg%3E'
                        }}
                      />
                    </div>
                    
                    <div className={`flex flex-col ${isPeterOrSpidey ? 'items-end' : 'items-start'}`}>
                      <span className="text-[10px] font-mono text-[#5c6478] uppercase tracking-widest mb-1 font-bold">
                        {line.character}
                      </span>
                      <div className={`px-3 py-2 rounded-2xl max-w-[85%] shadow-lg backdrop-blur-sm text-sm ${
                        isPeterOrSpidey 
                          ? (isSymbiote 
                              ? 'bg-gradient-to-br from-[#12161f]/90 to-[#05070a]/90 text-white border border-white/20 rounded-tr-sm'
                              : 'bg-gradient-to-br from-[#1a4a8c]/80 to-[#12161f]/80 text-[#eef1f8] border border-[#1a4a8c]/50 rounded-tr-sm')
                          : 'bg-[#1e2430]/80 text-[#eef1f8] border border-[#5c6478]/30 rounded-tl-sm'
                      }`}>
                        {line.line}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}

        {/* Streaming Indicator */}
        {isStreaming && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center text-[#5c6478] text-sm mt-8"
          >
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            <span className="font-mono tracking-widest uppercase text-xs">Processing timeline...</span>
          </motion.div>
        )}
        
      </div>
    </div>
  )
}
