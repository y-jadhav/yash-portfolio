import { useState, useEffect } from 'react'

type CacheUpdateListener = (src: string, blobUrl: string) => void

interface NetworkInformation {
  saveData?: boolean
  effectiveType?: string
}

class BackgroundVideoPreloader {
  private cache: Map<string, string> = new Map()
  private inFlight: Set<string> = new Set()
  private listeners: Set<CacheUpdateListener> = new Set()

  public start() {
    // Intentionally a no-op on initial page load to avoid eager multi-MP4 bandwidth/memory consumption.
    // Videos are streamed on demand or preloaded on explicit user intent via preload(src).
  }

  public async preload(src: string) {
    if (typeof window === 'undefined' || !src || !src.endsWith('.mp4')) return
    if (this.cache.has(src) || this.inFlight.has(src)) return

    const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection
    if (conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') {
      return
    }

    this.inFlight.add(src)
    try {
      const response = await fetch(src, { priority: 'low' } as RequestInit)
      if (response.ok) {
        const blob = await response.blob()
        const blobUrl = URL.createObjectURL(blob)
        this.cache.set(src, blobUrl)
        this.notifyListeners(src, blobUrl)
      }
    } catch {
      // Fallback silently; regular streaming handles playback
    } finally {
      this.inFlight.delete(src)
    }
  }

  public getVideoUrl(src: string): string {
    return this.cache.get(src) || src
  }

  public onCacheUpdate(listener: CacheUpdateListener): () => void {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private notifyListeners(src: string, blobUrl: string) {
    this.listeners.forEach((listener) => {
      try {
        listener(src, blobUrl)
      } catch {
        // Ignore listener error
      }
    })
  }
}

export const videoPreloader = new BackgroundVideoPreloader()

// Hook to automatically subscribe to preloaded Blob URLs in components
export const usePreloadedVideo = (src: string): string => {
  const [currentUrl, setCurrentUrl] = useState(() => videoPreloader.getVideoUrl(src))

  useEffect(() => {
    setCurrentUrl(videoPreloader.getVideoUrl(src))

    const unsubscribe = videoPreloader.onCacheUpdate((cachedSrc, blobUrl) => {
      if (cachedSrc === src) {
        setCurrentUrl(blobUrl)
      }
    })

    return unsubscribe
  }, [src])

  return currentUrl
}
