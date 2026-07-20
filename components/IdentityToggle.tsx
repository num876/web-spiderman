import React from 'react'
import { ActiveIdentity } from '@/types/game'
import { Lock } from 'lucide-react'

interface IdentityToggleProps {
  activeIdentity: ActiveIdentity
  isLocked?: boolean
  symbioteBonded?: boolean
}

export function IdentityToggle({ activeIdentity, isLocked = false, symbioteBonded = false }: IdentityToggleProps) {
  const isPeter = activeIdentity === 'peter'
  const isSpidey = activeIdentity === 'spiderman'
  const isSymbiote = activeIdentity === 'symbiote'

  const segmentWidth = symbioteBonded ? 'w-[32%]' : 'w-[49%]'
  
  let translateClass = ''
  let bgClass = ''
  
  if (isPeter) {
    translateClass = 'translate-x-1'
    bgClass = 'bg-[#d4a017]'
  } else if (isSpidey) {
    translateClass = symbioteBonded ? 'translate-x-[105%]' : 'translate-x-[100%]'
    bgClass = 'bg-gradient-to-r from-[#c0272d] to-[#1a4a8c]'
  } else if (isSymbiote) {
    translateClass = 'translate-x-[208%]'
    bgClass = 'bg-gradient-to-r from-[#12161f] to-[#05070a] shadow-[0_0_15px_rgba(255,255,255,0.1)]'
  }

  return (
    <div className="flex justify-center my-3">
      <div className="relative flex items-center bg-[#1e2430] rounded-full p-1 w-full max-w-xs border border-[#2a3241]">
        {isLocked && (
          <div className="absolute -right-3 -top-3 z-20 bg-[#0c0f16] rounded-full p-1 border border-[#2a3241] shadow-lg" title="Identity Switch Unavailable">
            <Lock className="w-4 h-4 text-[#c0272d]" />
          </div>
        )}
        <div 
          className={`absolute ${segmentWidth} h-[88%] rounded-full transition-transform duration-500 ease-in-out ${translateClass} ${bgClass}`}
        />
        
        {/* Peter Segment */}
        <div className={`flex-1 flex items-center justify-center gap-2 z-10 text-sm font-bold uppercase tracking-wider py-2 transition-colors duration-400 ${isPeter ? 'text-[#0c0f16]' : 'text-[#5c6478]'}`}>
          <div className={`w-8 h-8 rounded-full overflow-hidden border transition-colors ${isPeter ? 'border-black/20' : 'border-[#2a3241]'}`}>
            <img src="/avatars/peter.png" alt="Peter Parker" className="w-full h-full object-cover" />
          </div>
          <span>Peter</span>
        </div>

        {/* Spidey Segment */}
        <div className={`flex-1 flex items-center justify-center gap-2 z-10 text-sm font-bold uppercase tracking-wider py-2 transition-colors duration-400 ${isSpidey ? 'text-white' : 'text-[#5c6478]'}`}>
          <span>Spidey</span>
          <div className={`w-8 h-8 rounded-full overflow-hidden border transition-colors ${isSpidey ? 'border-black/20' : 'border-[#2a3241]'}`}>
            <img src="/avatars/spiderman.png" alt="Spider-Man" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Symbiote Segment (Conditional) */}
        {symbioteBonded && (
          <div className={`flex-1 flex items-center justify-center gap-2 z-10 text-sm font-bold uppercase tracking-wider py-2 transition-colors duration-400 ${isSymbiote ? 'text-white' : 'text-[#5c6478]'}`}>
            <span>Symbiote</span>
            <div className={`w-8 h-8 rounded-full overflow-hidden border transition-colors ${isSymbiote ? 'border-white/20' : 'border-[#2a3241]'}`}>
              <img src="/avatars/symbiote.png" alt="Symbiote" className="w-full h-full object-cover" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
