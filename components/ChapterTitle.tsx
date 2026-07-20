import React from 'react'
import { MapPin } from 'lucide-react'

interface ChapterTitleProps {
  title: string
  location: string
  date: string
}

export function ChapterTitle({ title, location, date }: ChapterTitleProps) {
  return (
    <div className="flex items-start justify-between border-b border-[#2a3241] pb-2 mb-2">
      <div className="flex-1 min-w-0 pr-2">
        <h1 className="font-bebas text-2xl text-[#eef1f8] uppercase tracking-wide leading-tight truncate">
          {title}
        </h1>
        <div className="flex items-center gap-1.5 text-[#5c6478] mt-0.5 font-mono text-xs">
          <MapPin className="w-3 h-3 shrink-0" />
          <span className="truncate">{location}</span>
        </div>
      </div>
      <div className="text-[#d4a017] font-mono shrink-0 bg-[#d4a017]/10 px-2 py-0.5 rounded text-xs">
        {date}
      </div>
    </div>
  )
}
