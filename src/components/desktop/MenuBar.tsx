import React, { useEffect, useState } from 'react'

export const MenuBar: React.FC = () => {
  const [dateTime, setDateTime] = useState('')
  const [timeOnly, setTimeOnly] = useState('')
  const [dateOnly, setDateOnly] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)

  const roles = [
    'Senior Video Editor',
    'Short-Form & Motion Graphics',
    'AI Video Production',
  ]

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const day = String(now.getDate()).padStart(2, '0')
      const month = now.toLocaleDateString('en-US', { month: 'short' })

      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes()).padStart(2, '0')

      setDateTime(`${day} ${month}  ${hours}:${minutes}`)
      setDateOnly(`${day} ${month}`)
      setTimeOnly(`${hours}:${minutes}`)
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 2800)
    return () => clearInterval(roleTimer)
  }, [roles.length])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-50 flex h-8 items-center justify-between border-b border-black/[0.08] bg-white/90 px-3 sm:px-4 text-xs select-none backdrop-blur-md">
      {/* Desktop View (>= md): Classic Left-Aligned Name & Full Roles */}
      <div className="hidden md:flex items-center gap-2 overflow-hidden">
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-[26px] items-center rounded px-1.5 font-bold text-neutral-900 tracking-tight text-[13px] shrink-0 hover:text-[var(--color-accent)] transition-colors"
          title="Scroll to Desktop"
        >
          Yash Jadhav
        </button>
        <span aria-hidden="true" className="text-neutral-400 shrink-0">·</span>
        <span className="text-neutral-600 font-medium text-xs truncate">
          Senior Video Editor | Short-Form &amp; Motion Graphics | AI Video Production
        </span>
      </div>

      <div className="hidden md:flex items-center pl-3 shrink-0">
        <div className="font-mono text-xs font-semibold tracking-tight text-neutral-800 tabular-nums">
          {dateTime || '15 Nov  09:38'}
        </div>
      </div>

      {/* Mobile View (< md): Yash Jadhav (Left), Rotating Center-Aligned Role (Center), Time (Right) */}
      <div className="flex md:hidden w-full items-center justify-between relative h-full">
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex min-h-[26px] items-center rounded px-1 font-bold text-neutral-900 tracking-tight text-xs shrink-0 active:text-[var(--color-accent)]"
          title="Scroll to Desktop"
        >
          Yash Jadhav
        </button>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center max-w-[175px] sm:max-w-[220px] overflow-hidden pointer-events-none">
          <div
            key={roleIndex}
            className="animate-role-flip font-semibold text-[11px] text-neutral-700 truncate text-center tracking-tight"
          >
            <span aria-hidden="true" className="text-[var(--color-accent)] mr-1 text-[9px] align-middle">●</span>
            {roles[roleIndex]}
          </div>
        </div>

        <div className="font-mono text-[11px] font-semibold tracking-tight text-neutral-800 shrink-0 tabular-nums">
          <span className="hidden xs:inline mr-1 text-neutral-600 font-normal">{dateOnly}</span>
          <span>{timeOnly || '09:38'}</span>
        </div>
      </div>
    </header>
  )
}
