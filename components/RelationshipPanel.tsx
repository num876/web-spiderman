'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Person } from '@/types/game'
import { Users, X } from 'lucide-react'

interface RelationshipPanelProps {
  people: Person[]
}

export function RelationshipPanel({ people }: RelationshipPanelProps) {
  const [selected, setSelected] = useState<Person | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'close': return 'text-[#d4a017]'
      case 'good': return 'text-[#4ade80]'
      case 'strained': return 'text-[#c0272d]'
      case 'broken': return 'text-[#9b1c1c]'
      case 'distant': return 'text-[#5c6478]'
      default: return 'text-[#8b94a8]'
    }
  }

  const getBarColor = (status: string) => {
    switch (status) {
      case 'close': return 'bg-[#d4a017]'
      case 'good': return 'bg-[#4ade80]'
      case 'strained': return 'bg-[#c0272d]'
      case 'broken': return 'bg-[#9b1c1c]'
      case 'distant': return 'bg-[#5c6478]'
      default: return 'bg-[#8b94a8]'
    }
  }

  return (
    <div className="space-y-4 relative">
      <div className="flex items-center gap-2 border-b border-[#1e2430] pb-2">
        <Users className="w-4 h-4 text-[#d4a017]" />
        <h3 className="font-bebas text-xl tracking-wider text-[#eef1f8] uppercase">Relationships</h3>
      </div>
      
      <div className="space-y-3">
        {people.map(person => (
          <button
            key={person.id}
            onClick={() => setSelected(selected?.id === person.id ? null : person)}
            className="w-full text-left space-y-2 group cursor-pointer hover:bg-[#1e2430]/40 rounded-lg p-1 -mx-1 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border-2 border-[#1e2430] group-hover:border-[#5c6478] transition-colors">
                <img 
                  src={`/avatars/${person.id}.png`} 
                  alt={person.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%235c6478"%3E%3Cpath d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/%3E%3C/svg%3E'
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-[#eef1f8] text-sm truncate">{person.name}</span>
                  <span className={`text-[10px] font-mono ml-2 shrink-0 ${getStatusColor(person.status)}`}>
                    {person.status.toUpperCase()}
                  </span>
                </div>
                <div className="h-1 w-full bg-[#1e2430] rounded-full overflow-hidden">
                  <motion.div 
                    className={`h-full rounded-full ${getBarColor(person.status)}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${person.closeness}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>

            {/* Expanded Detail Drawer */}
            <AnimatePresence>
              {selected?.id === person.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                  onClick={e => e.stopPropagation()}
                >
                  <div className="ml-12 mt-2 p-3 bg-[#0c0f16]/60 rounded-lg border border-[#1e2430] space-y-2">
                    <div className="flex justify-between text-[10px] font-mono text-[#5c6478] uppercase tracking-widest">
                      <span>Role</span>
                      <span className="text-[#8b94a8]">{person.role}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-[#5c6478] uppercase tracking-widest">
                      <span>Last Seen</span>
                      <span className="text-[#8b94a8] text-right max-w-[60%]">{person.lastInteraction}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-[#5c6478] uppercase tracking-widest">
                      <span>Knows?</span>
                      <span className={person.knowsIdentity ? 'text-[#c0272d]' : 'text-[#4ade80]'}>
                        {person.knowsIdentity ? 'YES — COMPROMISED' : 'Identity Safe'}
                      </span>
                    </div>
                    {person.notes.length > 0 && (
                      <div className="pt-1 border-t border-[#1e2430] space-y-1">
                        {person.notes.map((note, i) => (
                          <p key={i} className="text-[11px] text-[#8b94a8] italic leading-relaxed">{note}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>
    </div>
  )
}
