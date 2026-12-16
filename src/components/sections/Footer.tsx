import React from 'react'
import { personalInfo } from '../../data/portfolioData'
import { Mail, Download, ArrowUp } from 'lucide-react'

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer id="contact" className="relative z-20 border-t border-black/10 bg-[var(--color-surface-muted)] px-6 pt-16 pb-36 sm:pb-32 scroll-mt-10">
      <div className="mx-auto max-w-[1140px]">
        {/* Main callout */}
        <div className="rounded-3xl border border-black/10 bg-white p-8 sm:p-12 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-900 tracking-tight text-balance">
                Let&apos;s produce your next viral video narrative.
              </h2>
              <p className="mt-3 text-sm text-neutral-700 leading-relaxed text-pretty">
                Open for Senior Video Editor roles, high-retention social retainers, AI video production, and documentary storytelling. Available for full-time positions and select global projects.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-3 text-xs font-bold text-white shadow-sm transition-[transform,background-color] hover:bg-neutral-800 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Mail size={14} aria-hidden="true" />
                Send Email
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-xs font-bold text-neutral-900 shadow-sm transition-[transform,background-color] hover:bg-neutral-50 active:scale-[0.98]"
              >
                <svg className="h-3.5 w-3.5 fill-current text-[var(--color-linkedin)]" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.59 1.59 0 0 0 0-3.18 1.59 1.59 0 0 0 0 3.18m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                </svg>
                Connect on LinkedIn
              </a>

              <a
                href="/CV_Yash_Jadhav.pdf"
                download
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--color-accent-soft)] px-6 py-3 text-xs font-bold text-[var(--color-accent)] hover:bg-[var(--color-accent-soft-hover)] transition-colors"
              >
                <Download size={14} aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>

          {/* Quick Contact Info Strip */}
          <div className="mt-10 grid gap-4 border-t border-black/10 pt-6 sm:grid-cols-3 text-xs">
            <div>
              <span className="text-neutral-600 block text-[11px] font-bold">Email Address</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex min-h-[28px] items-center py-1 font-semibold text-neutral-900 hover:text-[var(--color-accent)]"
              >
                {personalInfo.email}
              </a>
            </div>
            <div>
              <span className="text-neutral-600 block text-[11px] font-bold">Direct Phone / WhatsApp</span>
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="inline-flex min-h-[28px] items-center py-1 font-semibold text-neutral-900 hover:text-[var(--color-accent)]"
              >
                {personalInfo.phone}
              </a>
            </div>
            <div>
              <span className="text-neutral-600 block text-[11px] font-bold">Location</span>
              <span className="inline-flex min-h-[28px] items-center py-1 font-semibold text-neutral-900">
                Pune, MH, India
              </span>
            </div>
          </div>
        </div>

        {/* System Bar & Scroll Top */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-600">
          <div className="flex items-center gap-2">
            <span>Senior Video Editor &amp; AI Producer · All Systems Nominal</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 font-bold text-neutral-900 shadow-2xs hover:bg-neutral-50 transition-colors"
          >
            Back to Desktop
            <ArrowUp size={13} className="text-[var(--color-accent)]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
