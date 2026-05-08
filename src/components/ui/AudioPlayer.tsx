import { useRef, useState, useEffect, useCallback } from 'react'
import { Play, Pause } from 'lucide-react'

interface AudioPlayerProps {
  src: string
  title: string
  artist?: string
  disabled?: boolean
}

// Module-level ref so only one track plays at a time across all instances
let globalAudio: HTMLAudioElement | null = null
let globalStop: (() => void) | null = null

const BARS = 40

function StaticWaveform({ progress }: { progress: number }) {
  const heights = [
    30, 45, 60, 40, 70, 55, 80, 50, 65, 35,
    75, 45, 85, 55, 40, 70, 60, 50, 80, 45,
    35, 65, 55, 75, 40, 85, 50, 60, 70, 45,
    55, 80, 35, 65, 50, 75, 45, 60, 40, 55,
  ]

  return (
    <div className="flex items-end gap-[2px] h-10 w-full">
      {heights.slice(0, BARS).map((h, i) => {
        const barProgress = i / BARS
        const isPast = barProgress <= progress
        return (
          <div
            key={i}
            className="flex-1 rounded-sm transition-colors duration-100"
            style={{
              height: `${h}%`,
              backgroundColor: isPast
                ? 'rgba(201, 168, 76, 0.9)'
                : 'rgba(201, 168, 76, 0.2)',
            }}
          />
        )
      })}
    </div>
  )
}

function formatTime(s: number): string {
  if (!isFinite(s)) return '0:00'
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

export default function AudioPlayer({ src, title, artist = 'ELAYOS', disabled = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const progressRef = useRef<HTMLInputElement>(null)

  const stop = useCallback(() => {
    setIsPlaying(false)
    if (audioRef.current) {
      audioRef.current.pause()
    }
  }, [])

  useEffect(() => {
    const audio = new Audio(src)
    audioRef.current = audio

    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onDurationChange = () => setDuration(audio.duration)
    const onEnded = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('durationchange', onDurationChange)
    audio.addEventListener('loadedmetadata', onDurationChange)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('durationchange', onDurationChange)
      audio.removeEventListener('loadedmetadata', onDurationChange)
      audio.removeEventListener('ended', onEnded)
      if (globalAudio === audio) {
        globalAudio = null
        globalStop = null
      }
    }
  }, [src])

  const togglePlay = () => {
    if (disabled) return
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      if (globalAudio && globalAudio !== audio) {
        globalAudio.pause()
        globalStop?.()
      }
      globalAudio = audio
      globalStop = stop
      audio.play()
      setIsPlaying(true)
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio || !duration) return
    const time = (parseFloat(e.target.value) / 100) * duration
    audio.currentTime = time
    setCurrentTime(time)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.code === 'Space') {
      e.preventDefault()
      togglePlay()
    }
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div
      className={`bg-obsidian border border-white/10 rounded-lg p-4 transition-all duration-200 hover:border-gold/30 ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label={`Audio player: ${title}`}
    >
      <div className="mb-3">
        <StaticWaveform progress={progress / 100} />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={togglePlay}
          disabled={disabled}
          className="flex-shrink-0 w-9 h-9 rounded-full bg-gold text-onyx flex items-center justify-center hover:bg-deep-gold transition-colors duration-200 disabled:cursor-not-allowed"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
        </button>

        <div className="flex-1 min-w-0">
          <p className="text-sand text-sm font-medium truncate leading-tight">{title}</p>
          <p className="text-muted text-xs truncate">{artist}</p>
        </div>

        <div className="flex-shrink-0 text-muted text-xs tabular-nums">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>

      <div className="mt-3">
        <input
          ref={progressRef}
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={handleSeek}
          disabled={disabled}
          className="audio-progress w-full disabled:cursor-not-allowed"
          aria-label="Seek"
          style={{
            background: `linear-gradient(to right, #C9A84C ${progress}%, rgba(201,168,76,0.2) ${progress}%)`,
          }}
        />
      </div>
    </div>
  )
}
