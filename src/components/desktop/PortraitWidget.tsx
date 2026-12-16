import React from 'react'

interface PortraitWidgetProps {
  onClick?: () => void
}

export const PortraitWidget: React.FC<PortraitWidgetProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Click to view profile & enlarged photo"
      aria-label="View Yash Jadhav profile and enlarged photo"
      className="group relative flex h-[146px] w-[146px] sm:h-[154px] sm:w-[154px] flex-col items-center justify-between overflow-hidden rounded-3xl border border-black/10 bg-white/90 p-2 shadow-widget backdrop-blur-md transition-shadow duration-200 hover:shadow-lg cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
    >
      {/* Photo with inner border and gentle scale */}
      <div className="relative h-[92px] sm:h-[98px] w-full overflow-hidden rounded-2xl bg-neutral-100">
        <img
          src="/yash-portrait.jpg"
          alt="Yash Jadhav - Senior Video Editor"
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10" />
      </div>

      {/* Caption bar */}
      <div className="w-full text-center py-0.5">
        <p className="truncate text-[11px] font-bold text-neutral-900 leading-tight">Yash Jadhav</p>
        <p className="truncate text-[11px] text-neutral-600 font-medium leading-tight">Video Editor</p>
      </div>
    </button>
  )
}
