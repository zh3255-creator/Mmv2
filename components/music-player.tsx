"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { Song } from "@/lib/songs"

function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return "0:00"
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, "0")}`
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  )
}

function StopIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 6h12v12H6z" />
    </svg>
  )
}

function SkipPrevIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
    </svg>
  )
}

function SkipNextIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 18l8.5-6L6 6v12zm2 0h2V6h-2v12z" transform="translate(4,0)" />
    </svg>
  )
}

function VolumeIcon({ muted }: { muted: boolean }) {
  if (muted) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
      </svg>
    )
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    </svg>
  )
}

export default function MusicPlayer({ songs }: { songs: Song[] }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [currentSong, setCurrentSong] = useState<Song | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [activeCategory, setActiveCategory] = useState("All")
  const [isLoading, setIsLoading] = useState(false)

  const categories = ["All", ...Array.from(new Set(songs.map((s) => s.category)))]

  const filteredSongs =
    activeCategory === "All"
      ? songs
      : songs.filter((s) => s.category === activeCategory)

  const playSong = useCallback(
    (song: Song) => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.removeAttribute("src")
        audioRef.current.load()
      }

      const audio = new Audio(song.src)
      audio.volume = isMuted ? 0 : volume
      audio.crossOrigin = "anonymous"
      audioRef.current = audio

      setCurrentSong(song)
      setIsLoading(true)
      setCurrentTime(0)
      setDuration(0)

      audio.addEventListener("loadedmetadata", () => {
        setDuration(audio.duration)
        setIsLoading(false)
      })

      audio.addEventListener("timeupdate", () => {
        setCurrentTime(audio.currentTime)
      })

      audio.addEventListener("ended", () => {
        setIsPlaying(false)
        // Auto-play next song
        const currentIndex = songs.findIndex((s) => s.id === song.id)
        if (currentIndex < songs.length - 1) {
          playSong(songs[currentIndex + 1])
        }
      })

      audio.addEventListener("error", () => {
        setIsLoading(false)
      })

      audio.play().then(() => {
        setIsPlaying(true)
      }).catch(() => {
        setIsPlaying(false)
      })
    },
    [volume, isMuted, songs]
  )

  const togglePlay = useCallback(() => {
    if (!audioRef.current || !currentSong) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play().then(() => setIsPlaying(true))
    }
  }, [isPlaying, currentSong])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      setIsPlaying(false)
      setCurrentTime(0)
    }
  }, [])

  const skipPrev = useCallback(() => {
    if (!currentSong) return
    const idx = songs.findIndex((s) => s.id === currentSong.id)
    if (idx > 0) playSong(songs[idx - 1])
  }, [currentSong, songs, playSong])

  const skipNext = useCallback(() => {
    if (!currentSong) return
    const idx = songs.findIndex((s) => s.id === currentSong.id)
    if (idx < songs.length - 1) playSong(songs[idx + 1])
  }, [currentSong, songs, playSong])

  const seek = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = parseFloat(e.target.value)
      if (audioRef.current) {
        audioRef.current.currentTime = val
        setCurrentTime(val)
      }
    },
    []
  )

  const changeVolume = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value)
    setVolume(val)
    setIsMuted(false)
    if (audioRef.current) {
      audioRef.current.volume = val
    }
  }, [])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev
      if (audioRef.current) {
        audioRef.current.volume = next ? 0 : volume
      }
      return next
    })
  }, [volume])

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Category Tabs */}
      <div
        style={{
          display: "flex",
          gap: "4px",
          padding: "12px 16px",
          borderBottom: "1px solid #333",
          flexWrap: "wrap",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "6px 14px",
              borderRadius: "16px",
              border: "none",
              cursor: "pointer",
              fontSize: "13px",
              fontFamily: "monospace",
              fontWeight: activeCategory === cat ? 700 : 400,
              background: activeCategory === cat ? "#e52521" : "#222",
              color: activeCategory === cat ? "#fff" : "#aaa",
              transition: "all 0.15s",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Song List */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "8px 0",
        }}
      >
        {filteredSongs.map((song, i) => {
          const isActive = currentSong?.id === song.id
          return (
            <button
              key={song.id}
              onClick={() => playSong(song)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                width: "100%",
                padding: "10px 16px",
                border: "none",
                cursor: "pointer",
                background: isActive ? "rgba(229, 37, 33, 0.15)" : "transparent",
                color: isActive ? "#e52521" : "#ccc",
                textAlign: "left",
                fontFamily: "monospace",
                fontSize: "14px",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = "#1a1a1a"
              }}
              onMouseLeave={(e) => {
                if (!isActive)
                  e.currentTarget.style.background = "transparent"
              }}
            >
              <span
                style={{
                  width: "24px",
                  textAlign: "right",
                  color: isActive ? "#e52521" : "#555",
                  fontSize: "12px",
                  flexShrink: 0,
                }}
              >
                {isActive && isPlaying ? (
                  <span style={{ display: "inline-flex", gap: "2px", alignItems: "flex-end", height: "14px" }}>
                    <span style={{ width: "3px", background: "#e52521", animation: "eqBar1 0.4s ease infinite alternate", display: "block" }} />
                    <span style={{ width: "3px", background: "#e52521", animation: "eqBar2 0.4s ease infinite alternate 0.1s", display: "block" }} />
                    <span style={{ width: "3px", background: "#e52521", animation: "eqBar3 0.4s ease infinite alternate 0.2s", display: "block" }} />
                  </span>
                ) : (
                  i + 1
                )}
              </span>
              <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {song.title}
              </span>
              <span
                style={{
                  fontSize: "11px",
                  color: "#555",
                  flexShrink: 0,
                  padding: "2px 8px",
                  borderRadius: "8px",
                  background: "#1a1a1a",
                }}
              >
                {song.category}
              </span>
            </button>
          )
        })}
      </div>

      {/* Now Playing Bar */}
      <div
        style={{
          borderTop: "1px solid #333",
          padding: "12px 16px",
          background: "#111",
        }}
      >
        {currentSong ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {/* Song info + controls row */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {/* Song info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#fff",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {isLoading ? "Loading..." : currentSong.title}
                </div>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: "11px",
                    color: "#666",
                    marginTop: "2px",
                  }}
                >
                  {currentSong.category}
                </div>
              </div>

              {/* Controls */}
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <button
                  onClick={skipPrev}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#aaa",
                    padding: "6px",
                    display: "flex",
                    alignItems: "center",
                  }}
                  aria-label="Previous track"
                >
                  <SkipPrevIcon />
                </button>
                <button
                  onClick={togglePlay}
                  style={{
                    background: "#e52521",
                    border: "none",
                    cursor: "pointer",
                    color: "#fff",
                    padding: "8px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "36px",
                    height: "36px",
                  }}
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <PauseIcon /> : <PlayIcon />}
                </button>
                <button
                  onClick={skipNext}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#aaa",
                    padding: "6px",
                    display: "flex",
                    alignItems: "center",
                  }}
                  aria-label="Next track"
                >
                  <SkipNextIcon />
                </button>
                <button
                  onClick={stop}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#666",
                    padding: "6px",
                    display: "flex",
                    alignItems: "center",
                  }}
                  aria-label="Stop"
                >
                  <StopIcon />
                </button>
              </div>

              {/* Volume */}
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                <button
                  onClick={toggleMute}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: isMuted ? "#e52521" : "#aaa",
                    padding: "4px",
                    display: "flex",
                    alignItems: "center",
                  }}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  <VolumeIcon muted={isMuted} />
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={isMuted ? 0 : volume}
                  onChange={changeVolume}
                  style={{
                    width: "70px",
                    accentColor: "#e52521",
                    cursor: "pointer",
                  }}
                  aria-label="Volume"
                />
              </div>
            </div>

            {/* Seek bar */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: "11px",
                  color: "#666",
                  width: "36px",
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min="0"
                max={duration || 0}
                step="0.1"
                value={currentTime}
                onChange={seek}
                style={{
                  flex: 1,
                  accentColor: "#e52521",
                  cursor: "pointer",
                }}
                aria-label="Seek"
              />
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: "11px",
                  color: "#666",
                  width: "36px",
                  flexShrink: 0,
                }}
              >
                {formatTime(duration)}
              </span>
            </div>
          </div>
        ) : (
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "13px",
              color: "#555",
              textAlign: "center",
              padding: "8px",
            }}
          >
            Select a song to play
          </div>
        )}
      </div>

      <style>{`
        @keyframes eqBar1 {
          from { height: 4px; }
          to { height: 14px; }
        }
        @keyframes eqBar2 {
          from { height: 8px; }
          to { height: 10px; }
        }
        @keyframes eqBar3 {
          from { height: 2px; }
          to { height: 12px; }
        }
      `}</style>
    </div>
  )
}
