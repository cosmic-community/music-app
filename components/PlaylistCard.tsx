import Link from 'next/link'
import type { Playlist } from '@/types'
import { ListMusic } from 'lucide-react'
import { getMetafieldValue } from '@/lib/cosmic'

export default function PlaylistCard({ playlist }: { playlist: Playlist }) {
  const coverUrl = playlist.metadata?.cover_image?.imgix_url
  const playlistName = getMetafieldValue(playlist.metadata?.name) || playlist.title
  const description = getMetafieldValue(playlist.metadata?.description)
  const trackCount = playlist.metadata?.tracks?.length || 0

  return (
    <Link
      href={`/playlists/${playlist.slug}`}
      className="group bg-surface hover:bg-surface-light rounded-xl p-4 transition-all duration-300 hover:scale-[1.02]"
    >
      <div className="relative aspect-square mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-primary/40 to-accent/40">
        {coverUrl ? (
          <img
            src={`${coverUrl}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={playlistName}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ListMusic size={64} className="text-white/60" />
          </div>
        )}
      </div>
      <h3 className="font-semibold text-white truncate mb-1">{playlistName}</h3>
      <p className="text-sm text-gray-400 line-clamp-2">
        {description || `${trackCount} ${trackCount === 1 ? 'track' : 'tracks'}`}
      </p>
    </Link>
  )
}