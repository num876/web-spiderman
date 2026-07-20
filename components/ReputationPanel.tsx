import React from 'react'
import { BarChart3 } from 'lucide-react'

interface ReputationPanelProps {
  queensReputation: number
  cityFear: number
  bugleSpin: number
}

export function ReputationPanel({ queensReputation, cityFear, bugleSpin }: ReputationPanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 border-b border-[#1e2430] pb-2">
        <BarChart3 className="w-4 h-4 text-[#1a4a8c]" />
        <h3 className="font-bebas text-xl tracking-wider text-[#eef1f8] uppercase">Reputation</h3>
      </div>
      
      <div className="space-y-4">
        {/* Queens Rep */}
        <div className="space-y-1">
          <div className="flex justify-between items-end">
            <span className="font-semibold text-sm text-[#eef1f8]">Queens Reputation</span>
            <span className="text-xs font-mono text-[#5c6478]">{queensReputation}%</span>
          </div>
          <div className="h-1.5 w-full bg-[#0c0f16] rounded-full overflow-hidden border border-[#1e2430]">
            <div 
              className="h-full bg-[#d4a017] transition-all duration-500 rounded-full"
              style={{ width: `${queensReputation}%` }}
            />
          </div>
        </div>

        {/* City Fear */}
        <div className="space-y-1">
          <div className="flex justify-between items-end">
            <span className="font-semibold text-sm text-[#eef1f8]">City Fear / Respect</span>
            <span className="text-xs font-mono text-[#5c6478]">{cityFear}%</span>
          </div>
          <div className="h-1.5 w-full bg-[#0c0f16] rounded-full overflow-hidden border border-[#1e2430]">
            <div 
              className="h-full bg-[#1a4a8c] transition-all duration-500 rounded-full"
              style={{ width: `${cityFear}%` }}
            />
          </div>
        </div>

        {/* Bugle Spin */}
        <div className="space-y-1">
          <div className="flex justify-between items-end">
            <span className="font-semibold text-sm text-[#eef1f8]">Bugle Spin</span>
            <span className="text-xs font-mono text-[#5c6478]">{bugleSpin}%</span>
          </div>
          <div className="h-1.5 w-full bg-[#0c0f16] rounded-full overflow-hidden border border-[#1e2430]">
            <div 
              className="h-full bg-[#c0272d] transition-all duration-500 rounded-full"
              style={{ width: `${bugleSpin}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
