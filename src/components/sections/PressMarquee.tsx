import React from 'react'
import { publicationsMarquee } from '../../data/portfolioData'
import { ArrowUpRight } from 'lucide-react'

interface PressMarqueeProps {
  onPlayVideo?: (videoSrc: string, title: string) => void
}

export const PressMarquee: React.FC<PressMarqueeProps> = ({ onPlayVideo }) => {
  const cardClassName =
    'group flex w-[260px] shrink-0 flex-col justify-between rounded-xl border border-black/[0.08] bg-white p-4 text-left shadow-marquee transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[var(--color-sky)]/40 hover:shadow-marquee-hover cursor-pointer'

  return (
    <section className="relative z-20 border-t border-black/[0.06] bg-[var(--color-surface)] py-14 overflow-hidden select-none">
      <div className="mb-6 text-center">
        <h2 className="text-xs font-bold text-neutral-500">
          Featured
        </h2>
      </div>

      <div className="overflow-hidden">
        <div className="marquee-track flex gap-4">
          {/* Double list for seamless 100% infinite loop */}
          {[...publicationsMarquee, ...publicationsMarquee].map((item, i) => {
            const cardBody = (
              <>
                <div className="flex w-full items-center justify-between">
                  <span className="rounded-full bg-[var(--color-sky)]/10 px-2 py-0.5 text-[11px] font-bold text-[var(--color-sky)]">
                    {item.note}
                  </span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="text-neutral-400 group-hover:text-[var(--color-sky)] transition-colors"
                  />
                </div>

                <div className="mt-3 w-full">
                  <h3 className="text-sm font-bold text-neutral-900 group-hover:text-[var(--color-sky)] transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-neutral-500">
                    {item.role}
                  </p>
                </div>
              </>
            )

            if (item.url) {
              return (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} — ${item.role}`}
                  className={cardClassName}
                >
                  {cardBody}
                </a>
              )
            }

            return (
              <button
                key={i}
                type="button"
                onClick={() => item.mediaSrc && item.mediaTitle && onPlayVideo?.(item.mediaSrc, item.mediaTitle)}
                aria-label={`${item.name} — ${item.role}`}
                className={cardClassName}
              >
                {cardBody}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
