import Link from 'next/link'
import type { Album } from '@/types'
import { Disc, Play } from 'lucide-react'
import { getMetafieldValue } from '@/lib/cosmic'

export default function AlbumCard({ album }: { album: Album }) {
  const coverUrl = album.metadata?.cover_art?.imgix_url
  const albumTitle = getMetafieldValue(album.metadata?.title) || album.title
  const artistName = album.metadata?.artist?.metadata?.name 
    ? getMetafieldValue(album.metadata.artist.metadata.name)
    : album.metadata?.artist?.title || 'Unknown Artist'

  return (
    <Link
      href={`/albums/${album.slug}`}
      className="group relative bg-surface hover:bg-surface-light rounded-xl p-4 transition-all duration-300 hover:scale-[1.02]"
    >
      <div className="relative aspect-square mb-4 rounded-lg overflow-hidden bg-surface-light">
        {coverUrl ? (
          <img
            src={`${coverUrl}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={albumTitle}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Disc size={64} className="text-gray-600" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center shadow-2xl transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Play size={24} className="text-white ml-1" fill="white" />
          </div>
        </div>
      </div>
      <h3 className="font-semibold text-white truncate mb-1">{albumTitle}</h3>
      <p className="text-sm text-gray-400 truncate">{artistName}</p>
    </Link>
  )
}