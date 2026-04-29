// app/albums/[slug]/page.tsx
import { getAlbum, getTracksByAlbum, getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import TrackList from '@/components/TrackList'
import Link from 'next/link'
import { Disc } from 'lucide-react'

export default async function AlbumPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const album = await getAlbum(slug)

  if (!album) {
    notFound()
  }

  const tracks = await getTracksByAlbum(album.id)
  const coverUrl = album.metadata?.cover_art?.imgix_url
  const albumTitle = getMetafieldValue(album.metadata?.title) || album.title
  const description = getMetafieldValue(album.metadata?.description)
  const releaseDate = getMetafieldValue(album.metadata?.release_date)
  const artist = album.metadata?.artist
  const artistName = artist?.metadata?.name 
    ? getMetafieldValue(artist.metadata.name)
    : artist?.title || 'Unknown Artist'

  const releaseYear = releaseDate ? new Date(releaseDate).getFullYear() : null

  return (
    <div>
      {/* Hero */}
      <div className="relative bg-gradient-to-b from-primary/30 to-transparent px-6 lg:px-12 pt-12 pb-8">
        <div className="flex flex-col md:flex-row gap-8 items-end">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-xl overflow-hidden shadow-2xl bg-surface-light flex-shrink-0">
            {coverUrl ? (
              <img
                src={`${coverUrl}?w=800&h=800&fit=crop&auto=format,compress`}
                alt={albumTitle}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Disc size={80} className="text-gray-600" />
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className="text-sm uppercase tracking-wider text-gray-300 mb-2">Album</p>
            <h1 className="text-4xl lg:text-6xl font-bold mb-4">{albumTitle}</h1>
            <div className="flex items-center gap-2 text-gray-300">
              {artist && (
                <Link
                  href={`/artists/${artist.slug}`}
                  className="font-semibold text-white hover:underline"
                >
                  {artistName}
                </Link>
              )}
              {releaseYear && (
                <>
                  <span>•</span>
                  <span>{releaseYear}</span>
                </>
              )}
              {tracks.length > 0 && (
                <>
                  <span>•</span>
                  <span>{tracks.length} {tracks.length === 1 ? 'track' : 'tracks'}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 lg:px-12 py-8">
        {description && (
          <p className="text-gray-300 mb-8 max-w-3xl">{description}</p>
        )}
        <TrackList tracks={tracks} />
      </div>
    </div>
  )
}