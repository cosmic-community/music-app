// app/artists/[slug]/page.tsx
import { getArtist, getAlbums, cosmic, getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import AlbumCard from '@/components/AlbumCard'
import { User } from 'lucide-react'
import type { Album } from '@/types'

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

async function getArtistAlbums(artistId: string): Promise<Album[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'albums', 'metadata.artist': artistId })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects as Album[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    return [];
  }
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const artist = await getArtist(slug)

  if (!artist) {
    notFound()
  }

  const albums = await getArtistAlbums(artist.id)
  const photoUrl = artist.metadata?.profile_photo?.imgix_url
  const artistName = getMetafieldValue(artist.metadata?.name) || artist.title
  const bio = getMetafieldValue(artist.metadata?.bio)
  const genre = getMetafieldValue(artist.metadata?.genre)

  return (
    <div>
      {/* Hero */}
      <div className="relative h-80 lg:h-96 overflow-hidden">
        {photoUrl ? (
          <>
            <img
              src={`${photoUrl}?w=2000&h=800&fit=crop&auto=format,compress`}
              alt={artistName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <User size={120} className="text-white/40" />
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 px-6 lg:px-12 pb-8">
          {genre && (
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-sm text-white mb-3">
              {genre}
            </span>
          )}
          <h1 className="text-4xl lg:text-6xl font-bold">{artistName}</h1>
        </div>
      </div>

      <div className="px-6 lg:px-12 py-8">
        {bio && (
          <section className="mb-12 max-w-3xl">
            <h2 className="text-2xl font-bold mb-4">About</h2>
            <p className="text-gray-300 leading-relaxed">{bio}</p>
          </section>
        )}

        {albums.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6">Albums</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {albums.map((album) => (
                <AlbumCard key={album.id} album={album} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}