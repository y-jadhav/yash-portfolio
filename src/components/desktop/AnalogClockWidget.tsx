import React, { useEffect, useState } from 'react'

const CITY_TIMEZONES: Record<'PUNE' | 'MIAMI' | 'TOKYO', string> = {
  PUNE: 'Asia/Kolkata',
  MIAMI: 'America/New_York',
  TOKYO: 'Asia/Tokyo',
}

export const AnalogClockWidget: React.FC = () => {
  const [time, setTime] = useState(new Date())
  const [city, setCity] = useState<'PUNE' | 'MIAMI' | 'TOKYO'>('PUNE')

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const cityDate = new Date(
    time.toLocaleString('en-US', { timeZone: CITY_TIMEZONES[city] })
  )
  const hours = cityDate.getHours() % 12
  const minutes = cityDate.getMinutes()
  const seconds = cityDate.getSeconds()

  const hourDeg = hours * 30 + minutes * 0.5
  const minuteDeg = minutes * 6 + seconds * 0.1
  const secondDeg = seconds * 6

  const hand = (deg: number, length: number) => ({
    x2: 50 + length * Math.sin((deg * Math.PI) / 180),
    y2: 50 - length * Math.cos((deg * Math.PI) / 180),
  })

  const h = hand(hourDeg, 22)
  const m = hand(minuteDeg, 30)
  const s = hand(secondDeg, 34)

  const toggleCity = (e: React.MouseEvent) => {
    e.stopPropagation()
    setCity((prev) => (prev === 'PUNE' ? 'MIAMI' : prev === 'MIAMI' ? 'TOKYO' : 'PUNE'))
  }

  const formattedTime = cityDate.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <button
      type="button"
      onClick={toggleCity}
      title="Click to toggle city time zone"
      aria-label={`Clock showing ${city} time ${formattedTime}. Click to switch city time zone.`}
      className="group relative flex h-[146px] w-[146px] sm:h-[154px] sm:w-[154px] flex-col items-center justify-between rounded-3xl border border-black/10 bg-white/90 p-2.5 shadow-widget backdrop-blur-md transition-shadow duration-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
    >
      <svg className="h-[100px] w-[100px] sm:h-[108px] sm:w-[108px]" viewBox="0 0 100 100" aria-hidden="true">
        {/* Hour markers */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * 30 * Math.PI) / 180
          const isMajor = i % 3 === 0
          return (
            <line
              key={i}
              x1={50 + (isMajor ? 39 : 41) * Math.sin(angle)}
              y1={50 - (isMajor ? 39 : 41) * Math.cos(angle)}
              x2={50 + 46 * Math.sin(angle)}
              y2={50 - 46 * Math.cos(angle)}
              stroke={isMajor ? '#525252' : '#d4d4d4'}
              strokeWidth={isMajor ? 2 : 1.2}
              strokeLinecap="round"
            />
          )
        })}

        {/* Hour hand */}
        <line x1="50" y1="50" x2={h.x2} y2={h.y2} stroke="#171717" strokeWidth="3" strokeLinecap="round" />
        {/* Minute hand */}
        <line x1="50" y1="50" x2={m.x2} y2={m.y2} stroke="#171717" strokeWidth="2.4" strokeLinecap="round" />
        {/* Second hand */}
        <line x1="50" y1="50" x2={s.x2} y2={s.y2} stroke="#dc2626" strokeWidth="1.2" strokeLinecap="round" />
        {/* Center pin */}
        <circle cx="50" cy="50" r="2.5" fill="#171717" />
        <circle cx="50" cy="50" r="1" fill="#dc2626" />
      </svg>

      {/* Crisp digital readout outside clock hands sweep */}
      <div className="flex w-full items-center justify-between px-1.5 text-[11px] font-mono leading-none">
        <span className="font-bold text-neutral-700">{city}</span>
        <span className="font-semibold text-neutral-800 tabular-nums">{formattedTime}</span>
      </div>
    </button>
  )
}
