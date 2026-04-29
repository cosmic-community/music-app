import { getArtists, getAlbums, getPlaylists } from '@/lib/cosmic'
import AlbumCard from '@/components/AlbumCard'
import ArtistCard from '@/components/ArtistCard'
import PlaylistCard from '@/components/PlaylistCard'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default async function HomePage() {
  const [artists, albums, playlists] = await Promise.all([
    getArtists(),
    getAlbums(),
    getPlaylists(),
  ])

  return (
    <div className="px-6 lg:px-12 py-8 lg:py-12">
      {/* Hero */}
      <div className="relative mb-12 rounded-3xl overflow-hidden bg-gradient-to-br from-primary via-purple-700 to-accent p-8 lg:p-16">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
            Welcome to Harmony
          </h1>
          <p className="text-lg lg:text-xl text-white/90 mb-6">
            Discover amazing music from your favorite artists. Stream albums, tracks, and curated playlists.
          </p>
          <div className="flex gap-4">
            <Link
              href="/albums"
              className="px-6 py-3 bg-white text-purple-900 font-semibold rounded-full hover:bg-white/90 transition-colors"
            >
              Browse Albums
            </Link>
            <Link
              href="/playlists"
              className="px-6 py-3 bg-black/30 text-white font-semibold rounded-full hover:bg-black/40 transition-colors backdrop-blur-sm"
            >
              View Playlists
            </Link>
          </div>
        </div>
        <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
      </div>

      {/* Featured Albums */}
      {albums.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl lg:text-3xl font-bold">Featured Albums</h2>
            <Link
              href="/albums"
              className="flex items-center gap-1 text-sm text-gray-400 hover:text-white"
            >
              See all <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {albums.slice(0, 5).map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        </section>
      )}

      {/* Popular Artists */}
      {artists.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl lg:text-3xl font-bold">Popular Artists</h2>
            <Link
              href="/artists"
              className="flex items-center gap-1 text-sm text-gray-400 hover:text-white"
            >
              See all <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {artists.slice(0, 5).map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        </section>
      )}

      {/* Curated Playlists */}
      {playlists.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl lg:text-3xl font-bold">Curated Playlists</h2>
            <Link
              href="/playlists"
              className="flex items-center gap-1 text-sm text-gray-400 hover:text-white"
            >
              See all <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {playlists.slice(0, 5).map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}