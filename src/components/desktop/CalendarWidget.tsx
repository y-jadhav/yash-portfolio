import React from 'react'

interface CalendarWidgetProps {
  onOpenBooking?: () => void
}

export const CalendarWidget: React.FC<CalendarWidgetProps> = ({ onOpenBooking }) => {
  const today = new Date()
  const weekday = today.toLocaleDateString('en-US', { weekday: 'long' })
  const dayNumber = today.getDate()

  const year = today.getFullYear()
  const month = today.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const totalDays = new Date(year, month + 1, 0).getDate()

  const weekdaysHeader = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

  return (
    <button
      type="button"
      onClick={onOpenBooking}
      title="Book a meeting"
      aria-label={`Calendar: ${weekday}, ${dayNumber}. Click to jump to contact and booking section.`}
      className="group relative flex h-[146px] w-[146px] sm:h-[154px] sm:w-[154px] cursor-pointer flex-col justify-between rounded-2xl border border-black/10 bg-white/90 p-2.5 sm:p-3 text-left shadow-calendar backdrop-blur-md transition-shadow duration-200 hover:shadow-lg select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
    >
      <div className="flex items-baseline justify-between w-full">
        <span className="text-[11px] font-bold text-[var(--color-danger-dark)]">
          {weekday.slice(0, 3)}
        </span>
        <span className="text-[20px] font-bold leading-none tracking-tight text-neutral-900 tabular-nums">
          {dayNumber}
        </span>
      </div>

      {/* Monthly Calendar Grid */}
      <div
        aria-hidden="true"
        className="mt-1 grid w-full grid-cols-7 gap-x-[2px] gap-y-[1px] text-center text-[11px] leading-[13px] text-neutral-700"
      >
        {/* Weekday Column Headers */}
        {weekdaysHeader.map((d, idx) => (
          <span key={idx} className="font-semibold text-neutral-500">
            {d}
          </span>
        ))}

        {/* Empty cells before 1st of month */}
        {Array.from({ length: firstDay }).map((_, idx) => (
          <span key={`empty-${idx}`} />
        ))}

        {/* Month Day Numbers */}
        {Array.from({ length: totalDays }).map((_, idx) => {
          const day = idx + 1
          const isToday = day === dayNumber

          return (
            <span
              key={day}
              className={
                isToday
                  ? 'mx-auto flex h-[13px] w-[13px] items-center justify-center rounded-full bg-neutral-900 font-bold text-white'
                  : 'tabular-nums'
              }
            >
              {day}
            </span>
          )
        })}
      </div>
    </button>
  )
}
