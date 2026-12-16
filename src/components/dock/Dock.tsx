import React from 'react'
import { useMotionValue } from 'framer-motion'
import { DockIcon } from './DockIcon'
import {
  DoodleDesktopIcon,
  DoodleFolderIcon,
  DoodleShowreelIcon,
  DoodleGrowthGraphIcon,
  DoodleRobotIcon,
  DoodleContactIcon,
} from './DoodleDockIcons'

interface DockProps {
  onGoHome: () => void
  onOpenWork: () => void
  onOpenReel: () => void
  onOpenAchievements: () => void
  onOpenTerminal: () => void
  onOpenContact: () => void
  activeSection?: string
  terminalOpen?: boolean
  reelOpen?: boolean
}

export const Dock: React.FC<DockProps> = ({
  onGoHome,
  onOpenWork,
  onOpenReel,
  onOpenAchievements,
  onOpenTerminal,
  onOpenContact,
  terminalOpen = false,
  reelOpen = false,
}) => {
  const mouseX = useMotionValue(Infinity)

  return (
    <nav
      aria-label="Portfolio navigation dock"
      className="fixed bottom-3 sm:bottom-5 left-1/2 z-40 -translate-x-1/2 flex items-center gap-1.5 sm:gap-2.5 rounded-2xl border border-black/10 bg-white/85 px-2.5 sm:px-3 py-1.5 sm:py-2 shadow-dock backdrop-blur-md transition-[transform,opacity] max-w-[calc(100%-1.5rem)] touch-manipulation"
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
    >
      <DockIcon
        label="Desktop"
        mouseX={mouseX}
        onClick={onGoHome}
        icon={<DoodleDesktopIcon />}
      />

      <DockIcon
        label="Work & Case Studies"
        mouseX={mouseX}
        onClick={onOpenWork}
        icon={<DoodleFolderIcon />}
      />

      <DockIcon
        label="Watch 4K Showreel"
        mouseX={mouseX}
        onClick={onOpenReel}
        active={reelOpen}
        icon={<DoodleShowreelIcon />}
      />

      <DockIcon
        label="Growth & Metrics"
        mouseX={mouseX}
        onClick={onOpenAchievements}
        icon={<DoodleGrowthGraphIcon />}
      />

      <div aria-hidden="true" className="h-7 w-[1px] bg-black/10 mx-0.5" />

      <DockIcon
        label="AI Terminal"
        mouseX={mouseX}
        onClick={onOpenTerminal}
        active={terminalOpen}
        icon={<DoodleRobotIcon />}
      />

      <DockIcon
        label="Direct Contact"
        mouseX={mouseX}
        onClick={onOpenContact}
        icon={<DoodleContactIcon />}
      />
    </nav>
  )
}
