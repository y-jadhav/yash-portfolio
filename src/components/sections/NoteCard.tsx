import React from 'react'
import { CheckCircle2 } from 'lucide-react'

export interface NoteItem {
  title: string
  subtitle: string
}

interface NoteCardProps {
  items: NoteItem[]
  badge?: string
}

export const NoteCard: React.FC<NoteCardProps> = ({ items, badge = 'PRODUCTION NOTES' }) => {
  return (
    <div className="group/note transition-transform duration-300 hover:-translate-y-1.5">
      <div className="rounded-[8px] shadow-note transition-shadow duration-300 group-hover/note:shadow-note-hover">
        {/* Yellow post-it header tape */}
        <div className="flex h-8 items-center justify-between rounded-t-[8px] border border-b-0 border-[var(--color-note-edge)] bg-gradient-to-b from-[var(--color-note-top)] via-[var(--color-note-mid)] to-[var(--color-note-bot)] px-4 shadow-note-tape">
          <span className="text-[11px] font-bold text-amber-950/80">
            {badge}
          </span>
          {/* Post-it pin / staple aesthetic */}
          <div aria-hidden="true" className="h-1.5 w-6 rounded-full bg-amber-950/20" />
        </div>

        {/* Frosted white body */}
        <div className="flex flex-col justify-between rounded-b-[8px] border border-t-0 border-white/70 bg-white/75 p-5 sm:p-6 backdrop-blur-2xl backdrop-saturate-150">
          <ul className="space-y-3.5">
            {items.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[var(--color-note-bot)]" aria-hidden="true" />
                <div>
                  <p className="text-[14px] sm:text-[15px] font-bold leading-snug text-neutral-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-snug text-neutral-600">
                    {item.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
