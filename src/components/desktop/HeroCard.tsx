import React from 'react'
import { ArrowDown } from 'lucide-react'

interface HeroCardProps {
  onExploreWork: () => void
}

export const HeroCard: React.FC<HeroCardProps> = ({ onExploreWork }) => {
  return (
    <div className="relative z-10 mx-auto w-full max-w-xl xl:max-w-2xl 2xl:max-w-3xl px-2 sm:px-4 text-center flex flex-col items-center justify-center select-none">
      {/* 1. Name: Responsive single-line above sm, fluid clamp on 375px so nothing clips */}
      <h1 className="w-full text-center text-[clamp(1.45rem,6.5vw,2rem)] sm:text-3xl md:text-3xl lg:text-[2.1rem] min-[1380px]:text-[3.2rem] 2xl:text-[3.6rem] font-extrabold tracking-tight leading-tight text-neutral-900 font-display sm:whitespace-nowrap text-balance">
        I&apos;m Yash Jadhav
      </h1>

      {/* 2. Position / Role Line Below Name */}
      <p className="mt-2.5 sm:mt-3.5 w-full text-center text-xs sm:text-base md:text-lg font-semibold tracking-tight text-neutral-800 text-balance">
        Senior Video Editor | Short-Form &amp; Motion Graphics | AI Video Production
      </p>

      {/* 3. Narrative Description Paragraph with Profile Links */}
      <p className="mt-3 sm:mt-4 max-w-xl mx-auto w-full text-center text-xs sm:text-sm md:text-[15px] leading-relaxed text-neutral-700 font-normal px-1 sm:px-2 text-pretty">
        I translate raw footage, political briefs, and complex data into razor-sharp short-form videos. I scaled{' '}
        <a
          href="https://www.instagram.com/poligramnews/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline font-bold text-neutral-900 underline decoration-neutral-400 decoration-1 underline-offset-4 transition-colors hover:text-[var(--color-accent)] hover:decoration-[var(--color-accent)]"
          title="Visit Poligram News on Instagram"
        >Poligram News from 0 to 55K+</a>, grew{' '}
        <a
          href="https://www.instagram.com/shubhamrode_exim/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline font-bold text-neutral-900 underline decoration-neutral-400 decoration-1 underline-offset-4 transition-colors hover:text-[var(--color-accent)] hover:decoration-[var(--color-accent)]"
          title="Visit Shubham Rode on Instagram"
        >Shubham Rode 10K → 75K+</a>, and lead end-to-end post-production pipelines.
      </p>

      {/* 4. Single Centered Explore Superpowers Button */}
      <div className="mt-6 flex items-center justify-center w-full">
        <button
          type="button"
          onClick={onExploreWork}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-2.5 text-xs font-bold text-neutral-900 shadow-sm transition-[transform,background-color,border-color] hover:bg-neutral-50 hover:border-neutral-400 hover:scale-[1.02] active:scale-[0.98]"
        >
          Explore Superpowers
          <ArrowDown size={14} className="text-[var(--color-accent)]" aria-hidden="true" />
        </button>
      </div>

      {/* 5. Clean Balanced Metrics Bar with Profile Links */}
      <div className="mt-5 sm:mt-7 flex items-center justify-center gap-3 sm:gap-8 border-t border-black/[0.08] pt-3.5 sm:pt-4 font-mono text-[11px] text-neutral-600 w-full max-w-md mx-auto">
        <a
          href="https://www.instagram.com/poligramnews/"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[44px] flex-col justify-center px-1.5 text-center transition-transform hover:scale-105"
          title="Visit Poligram News on Instagram"
        >
          <span className="block text-sm sm:text-base font-bold text-neutral-900 group-hover:text-[var(--color-accent)] transition-colors tabular-nums">
            0 → 55K+
          </span>
          <span className="text-[11px] group-hover:text-neutral-900 transition-colors inline-flex items-center justify-center gap-0.5">
            Poligram News <span aria-hidden="true" className="text-[11px] text-neutral-500 group-hover:text-[var(--color-accent)]">↗</span>
          </span>
        </a>
        <div aria-hidden="true" className="h-5 w-[1px] bg-neutral-200" />
        <a
          href="https://www.instagram.com/shubhamrode_exim/"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[44px] flex-col justify-center px-1.5 text-center transition-transform hover:scale-105"
          title="Visit Shubham Rode on Instagram"
        >
          <span className="block text-sm sm:text-base font-bold text-neutral-900 group-hover:text-[var(--color-accent)] transition-colors tabular-nums">
            10K → 75K+
          </span>
          <span className="text-[11px] group-hover:text-neutral-900 transition-colors inline-flex items-center justify-center gap-0.5">
            Shubham Rode <span aria-hidden="true" className="text-[11px] text-neutral-500 group-hover:text-[var(--color-accent)]">↗</span>
          </span>
        </a>
        <div aria-hidden="true" className="h-5 w-[1px] bg-neutral-200" />
        <div className="flex min-h-[44px] flex-col justify-center px-1 text-center">
          <span className="block text-sm sm:text-base font-bold text-neutral-900 tabular-nums">&lt; 60s</span>
          <span className="text-[11px]">Viral Edits</span>
        </div>
      </div>
    </div>
  )
}
