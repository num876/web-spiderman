import React from 'react'
import { JuggleCommitment } from '@/types/game'
import { Clock, AlertTriangle } from 'lucide-react'

interface JuggleMeterProps {
  commitments: JuggleCommitment[]
}

export function JuggleMeter({ commitments }: JuggleMeterProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 border-b border-[#1e2430] pb-2">
        <Clock className="w-4 h-4 text-[#d4a017]" />
        <h3 className="font-bebas text-xl tracking-wider text-[#eef1f8] uppercase">The Juggle</h3>
      </div>
      
      {commitments.length === 0 ? (
        <p className="text-sm text-[#5c6478] italic">No active commitments right now.</p>
      ) : (
        <div className="space-y-3">
          {commitments.map((c) => (
            <div 
              key={c.id} 
              className={`p-3 rounded-md border bg-[#12161f] transition-colors duration-300 ${
                c.atRisk 
                  ? 'border-[#9b1c1c] shadow-[0_0_8px_rgba(155,28,28,0.4)] animate-pulse-slow' 
                  : 'border-[#1e2430]'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-semibold text-sm text-[#eef1f8]">{c.label}</span>
                {c.atRisk && (
                  <AlertTriangle className="w-4 h-4 text-[#9b1c1c] shrink-0 ml-2" />
                )}
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs font-mono text-[#5c6478] bg-[#0c0f16] px-2 py-1 rounded">
                  {c.dueBy}
                </span>
                {c.atRisk && (
                  <span className="text-xs font-bold text-[#9b1c1c] uppercase tracking-wide">
                    At Risk
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
