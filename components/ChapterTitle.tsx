import React from 'react'
import { MapPin } from 'lucide-react'

interface ChapterTitleProps {
  title: string
  location: string
  date: string
}

export function ChapterTitle({ title, location, date }: ChapterTitleProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[#2a3241] pb-4 mb-6">
      <div>
        <h1 className="font-bebas text-4xl md:text-5xl text-[#eef1f8] uppercase tracking-wide">
          {title}
        </h1>
        <div className="flex items-center gap-2 text-[#5c6478] mt-2 font-mono text-sm">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>
      </div>
      <div className="text-[#d4a017] font-mono mt-2 md:mt-0 bg-[#d4a017]/10 px-3 py-1 rounded">
        {date}
      </div>
    </div>
  )
}
