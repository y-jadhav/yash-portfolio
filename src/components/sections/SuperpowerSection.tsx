import React from 'react'
import { CaseStudy } from '../../types'
import { NoteCard } from './NoteCard'
import { ArrowRight, Play, Layers } from 'lucide-react'
import { videoPreloader } from '../../utils/videoPreloader'

interface SuperpowerSectionProps {
  caseStudy: CaseStudy
  zIndex: number
  onOpenCaseStudy: (study: CaseStudy) => void
  onPlayVideo: (videoSrc: string, title: string) => void
}

export const SuperpowerSection: React.FC<SuperpowerSectionProps> = ({
  caseStudy,
  zIndex,
  onOpenCaseStudy,
  onPlayVideo,
}) => {
  const stackIndex = Math.max(0, zIndex - 10)

  return (
    <div
      id={caseStudy.id}
      className="max-md:static max-md:mt-6 md:sticky flex h-auto md:h-[560px] w-full flex-col md:top-[var(--stack-top)]"
      style={{ zIndex, '--stack-top': `${44 + stackIndex * 40}px` } as React.CSSProperties}
    >
      {/* SVG Clip-Path Finder Tab */}
      <div className="relative h-20 w-full shrink-0 select-none">
        <div className="absolute inset-x-0 bottom-[-32px] h-[72px] rounded-t-[30px] bg-[var(--color-surface-folder-tab)] shadow-sm" />
        <div
          className="absolute left-0 top-0 h-20 w-[340px] bg-[var(--color-surface-folder-tab)]"
          style={{
            clipPath:
              'path("M0 80 L0 32 Q0 2 30 2 L210 2 Q238 2 252 20 C266 36 276 40 312 40 L340 40 L340 80 Z")',
          }}
        />
        <div className="absolute left-10 top-3 flex h-9 items-center gap-2">
          <Layers size={13} className="text-black/50" aria-hidden="true" />
          <span className="text-[13px] font-bold text-black/60">
            {caseStudy.folderName}
          </span>
        </div>
      </div>

      {/* Main Stacking Panel Body */}
      <div className="relative -mt-2 flex min-h-0 w-full flex-1 items-start overflow-hidden rounded-[28px] bg-gradient-to-b from-[var(--color-surface-folder-top)] via-[var(--color-surface-folder-mid)] to-[var(--color-surface-folder-bot)] shadow-superpower-panel md:items-center">
        <div className="mx-auto w-full max-w-[1140px] px-6 py-7 md:max-h-full md:overflow-y-auto md:px-12 md:py-7">
          {/* Header Tag */}
          <div className="mb-2">
            <p className="text-xs font-bold text-neutral-500">
              Superpower {caseStudy.number} · {caseStudy.category}
            </p>
          </div>

          <div className="grid gap-6 md:gap-8 md:grid-cols-[1.05fr_0.95fr] items-center">
            {/* Left Column: Narrative & Stats */}
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold leading-tight tracking-tight text-neutral-900 text-balance">
                {caseStudy.title}
              </h2>

              <p className="mt-2.5 text-sm sm:text-base font-medium leading-snug text-neutral-700 text-pretty">
                {caseStudy.headline}
              </p>

              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-neutral-600 text-pretty">
                {caseStudy.description}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {caseStudy.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-black/5 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-neutral-700 shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(caseStudy)}
                  onMouseEnter={() => caseStudy.videoSrc && videoPreloader.preload(caseStudy.videoSrc)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-sky)] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-[transform,background-color] hover:bg-[var(--color-sky-dark)] hover:scale-[1.02] active:scale-[0.98]"
                >
                  Full Case Study Window
                  <ArrowRight size={13} aria-hidden="true" />
                </button>

                {caseStudy.videoSrc && (
                  <button
                    type="button"
                    onClick={() => onPlayVideo(caseStudy.videoSrc!, caseStudy.title)}
                    onMouseEnter={() => videoPreloader.preload(caseStudy.videoSrc!)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-neutral-300 bg-white/80 px-4 py-2.5 text-xs font-bold text-neutral-800 shadow-sm transition-[transform,background-color] hover:bg-white active:scale-[0.98]"
                  >
                    <Play size={12} fill="currentColor" className="text-neutral-900" aria-hidden="true" />
                    Play Reel Cut
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Note Card Post-It */}
            <div className="w-full">
              <NoteCard items={caseStudy.noteItems} badge={`CASE NOTE: ${caseStudy.folderName}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
