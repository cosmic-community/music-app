import Link from 'next/link'
import type { Artist } from '@/types'
import { User } from 'lucide-react'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ArtistCard({ artist }: { artist: Artist }) {
  const photoUrl = artist.metadata?.profile_photo?.imgix_url
  const artistName = getMetafieldValue(artist.metadata?.name) || artist.title
  const genre = getMetafieldValue(artist.metadata?.genre)

  return (
    <Link
      href={`/artists/${artist.slug}`}
      className="group bg-surface hover:bg-surface-light rounded-xl p-4 transition-all duration-300 text-center"
    >
      <div className="relative w-full aspect-square mb-4 rounded-full overflow-hidden bg-surface-light mx-auto">
        {photoUrl ? (
          <img
            src={`${photoUrl}?w=400&h=400&fit=crop&auto=format,compress`}
            alt={artistName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <User size={64} className="text-gray-600" />
          </div>
        )}
      </div>
      <h3 className="font-semibold text-white truncate mb-1">{artistName}</h3>
      {genre && <p className="text-sm text-gray-400 truncate">{genre}</p>}
    </Link>
  )
}