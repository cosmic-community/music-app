// app/playlists/[slug]/page.tsx
import { getPlaylist, getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import TrackList from '@/components/TrackList'
import { ListMusic } from 'lucide-react'

export default async function PlaylistPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const playlist = await getPlaylist(slug)

  if (!playlist) {
    notFound()
  }

  const coverUrl = playlist.metadata?.cover_image?.imgix_url
  const playlistName = getMetafieldValue(playlist.metadata?.name) || playlist.title
  const description = getMetafieldValue(playlist.metadata?.description)
  const tracks = playlist.metadata?.tracks || []

  return (
    <div>
      {/* Hero */}
      <div className="relative bg-gradient-to-b from-accent/30 to-transparent px-6 lg:px-12 pt-12 pb-8">
        <div className="flex flex-col md:flex-row gap-8 items-end">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary to-accent flex-shrink-0">
            {coverUrl ? (
              <img
                src={`${coverUrl}?w=800&h=800&fit=crop&auto=format,compress`}
                alt={playlistName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ListMusic size={80} className="text-white/60" />
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className="text-sm uppercase tracking-wider text-gray-300 mb-2">Playlist</p>
            <h1 className="text-4xl lg:text-6xl font-bold mb-4">{playlistName}</h1>
            {description && (
              <p className="text-gray-300 mb-2 max-w-2xl">{description}</p>
            )}
            <p className="text-gray-400 text-sm">
              {tracks.length} {tracks.length === 1 ? 'track' : 'tracks'}
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 lg:px-12 py-8">
        <TrackList tracks={tracks} />
      </div>
    </div>
  )
}