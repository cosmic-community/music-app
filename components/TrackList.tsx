'use client'

import type { Track } from '@/types'
import { Play, Pause, Music } from 'lucide-react'
import { useState, useRef } from 'react'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TrackList({ tracks }: { tracks: Track[] }) {
  const [playingId, setPlayingId] = useState<string | null>(null)
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({})

  if (!tracks || tracks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <Music size={48} className="mx-auto mb-4 opacity-50" />
        <p>No tracks available</p>
      </div>
    )
  }

  const handlePlay = (trackId: string) => {
    if (playingId === trackId) {
      audioRefs.current[trackId]?.pause()
      setPlayingId(null)
    } else {
      if (playingId) {
        audioRefs.current[playingId]?.pause()
      }
      audioRefs.current[trackId]?.play()
      setPlayingId(trackId)
    }
  }

  return (
    <div className="bg-surface rounded-xl overflow-hidden">
      <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-surface-light text-xs font-semibold text-gray-400 uppercase tracking-wider">
        <div className="col-span-1">#</div>
        <div className="col-span-7 md:col-span-6">Title</div>
        <div className="hidden md:block col-span-3">Artist</div>
        <div className="col-span-4 md:col-span-2 text-right">Duration</div>
      </div>
      <div className="divide-y divide-surface-light">
        {tracks.map((track, index) => {
          const trackTitle = getMetafieldValue(track.metadata?.title) || track.title
          const trackNumber = track.metadata?.track_number || index + 1
          const duration = getMetafieldValue(track.metadata?.duration)
          const audioUrl = track.metadata?.audio_file?.url
          const artistName = track.metadata?.artist?.metadata?.name
            ? getMetafieldValue(track.metadata.artist.metadata.name)
            : track.metadata?.artist?.title || 'Unknown'
          const isPlaying = playingId === track.id

          return (
            <div
              key={track.id}
              className="grid grid-cols-12 gap-4 px-6 py-3 hover:bg-surface-light transition-colors group items-center"
            >
              <div className="col-span-1 flex items-center">
                {audioUrl ? (
                  <button
                    onClick={() => handlePlay(track.id)}
                    className="text-gray-400 hover:text-white"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? (
                      <Pause size={18} fill="currentColor" />
                    ) : (
                      <>
                        <span className="group-hover:hidden">{trackNumber}</span>
                        <Play size={18} fill="currentColor" className="hidden group-hover:block" />
                      </>
                    )}
                  </button>
                ) : (
                  <span className="text-gray-400">{trackNumber}</span>
                )}
              </div>
              <div className="col-span-7 md:col-span-6 truncate">
                <p className="text-white font-medium truncate">{trackTitle}</p>
              </div>
              <div className="hidden md:block col-span-3 truncate text-gray-400">
                {artistName}
              </div>
              <div className="col-span-4 md:col-span-2 text-right text-gray-400 text-sm">
                {duration || '--:--'}
              </div>
              {audioUrl && (
                <audio
                  ref={(el) => { audioRefs.current[track.id] = el }}
                  src={audioUrl}
                  onEnded={() => setPlayingId(null)}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}