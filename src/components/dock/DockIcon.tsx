import React, { useRef } from 'react'
import { motion, useSpring, useTransform, MotionValue } from 'framer-motion'

interface DockIconProps {
  label: string
  icon: React.ReactNode
  onClick: () => void
  mouseX: MotionValue<number>
  badge?: string
  active?: boolean
}

const DOCK_ICON_SIZE = 44
const DOCK_ICON_HOVER_SIZE = 68
const MAGNIFICATION_RADIUS = 140

export const DockIcon: React.FC<DockIconProps> = ({
  label,
  icon,
  onClick,
  mouseX,
  badge,
  active = false,
}) => {
  const ref = useRef<HTMLButtonElement>(null)

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect()
    return bounds ? val - (bounds.left + bounds.width / 2) : Infinity
  })

  const widthTransform = useTransform(
    distance,
    [-MAGNIFICATION_RADIUS, 0, MAGNIFICATION_RADIUS],
    [DOCK_ICON_SIZE, DOCK_ICON_HOVER_SIZE, DOCK_ICON_SIZE]
  )

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 180,
    damping: 13,
  })

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={label}
      style={{ width, height: width }}
      onClick={onClick}
      className="group relative flex aspect-square min-h-[44px] min-w-[44px] items-center justify-center rounded-xl cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
    >
      <div className="flex h-full w-full items-center justify-center drop-shadow-dock-icon transition-[transform,filter] duration-150 group-hover:brightness-105 group-active:scale-95">
        {icon}
      </div>

      {badge && (
        <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-danger-dark)] px-1 text-[11px] font-bold text-white shadow ring-1 ring-white">
          {badge}
        </span>
      )}

      {/* Active running app indicator dot */}
      {active && (
        <span aria-hidden="true" className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-neutral-800" />
      )}

      {/* Tooltip (Desktop only to prevent sticky touch overlays on mobile) */}
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 z-50"
      >
        {label}
      </span>
    </motion.button>
  )
}
