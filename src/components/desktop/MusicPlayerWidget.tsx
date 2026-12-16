import React, { useState, useEffect } from 'react'
import { Play, Pause, SkipForward, Volume2, VolumeX } from 'lucide-react'

// Single shared audio instance to guarantee no duplicate audio streams
let globalAudio: HTMLAudioElement | null = null

const getAudio = () => {
  if (typeof window === 'undefined') return null
  if (!globalAudio) {
    globalAudio = new Audio('/audio/calm-guitar.mp3')
    globalAudio.preload = 'none'
    globalAudio.loop = true
    globalAudio.volume = 0.4
  }
  return globalAudio
}

export const MusicPlayerWidget: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const track = {
    title: 'Calm Guitar',
    artist: 'LiteSaturation',
  }

  useEffect(() => {
    const audio = getAudio()
    if (!audio) return

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)

    setIsPlaying(!audio.paused)
    audio.volume = isMuted ? 0 : 0.4

    return () => {
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
    }
  }, [isMuted])

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation()
    const audio = getAudio()
    if (!audio) return

    if (audio.paused) {
      audio.volume = isMuted ? 0 : 0.4
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    const audio = getAudio()
    if (!audio) return

    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    audio.volume = nextMuted ? 0 : 0.4
  }

  const restartTrack = (e: React.MouseEvent) => {
    e.stopPropagation()
    const audio = getAudio()
    if (!audio) return

    audio.currentTime = 0
    audio.play().catch(() => {})
  }

  return (
    <div className="group relative flex h-[146px] w-[146px] sm:h-[154px] sm:w-[154px] flex-col justify-between overflow-hidden rounded-[26px] border border-black/10 bg-white/90 p-2.5 sm:p-3 shadow-music backdrop-blur-md transition-shadow duration-200 hover:shadow-lg select-none">
      {/* Top Header: Status & Mute */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${
              isPlaying ? 'bg-[var(--color-accent)]' : 'bg-neutral-400'
            }`}
          />
          <span className="text-[11px] font-semibold tracking-tight text-neutral-700">
            Music
          </span>
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
          className="flex h-7 w-7 items-center justify-center rounded-full text-neutral-600 hover:bg-black/5 hover:text-neutral-900 transition-colors"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
        </button>
      </div>

      {/* Center Vinyl CD & Play Button */}
      <div className="relative my-auto flex items-center justify-center">
        <div
          aria-hidden="true"
          className={`relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[var(--color-ink)] via-[var(--color-folder-dark-top)] to-[var(--color-accent)] shadow-md ${
            isPlaying ? 'animate-cd-spin' : ''
          }`}
        >
          <div className="absolute inset-1.5 rounded-full border border-white/15" />
          <div className="absolute inset-3.5 rounded-full border border-white/15" />
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
          className="absolute z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-900 shadow hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause size={13} fill="currentColor" />
          ) : (
            <Play size={13} fill="currentColor" className="ml-0.5" />
          )}
        </button>
      </div>

      {/* Bottom Track Info & Restart */}
      <div className="flex items-center justify-between border-t border-black/5 pt-1">
        <div className="overflow-hidden pr-1">
          <p className="truncate text-[11px] font-bold text-neutral-900 leading-tight">
            {track.title}
          </p>
          <p className="truncate text-[11px] text-neutral-600 font-medium leading-tight">
            {track.artist}
          </p>
        </div>

        <button
          type="button"
          onClick={restartTrack}
          aria-label="Restart track"
          className="flex h-7 w-7 items-center justify-center rounded-full text-neutral-600 hover:bg-black/5 hover:text-neutral-900 transition-colors shrink-0"
          title="Restart track"
        >
          <SkipForward size={13} />
        </button>
      </div>
    </div>
  )
}
