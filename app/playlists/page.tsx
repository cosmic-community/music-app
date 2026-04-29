import { getPlaylists } from '@/lib/cosmic'
import PlaylistCard from '@/components/PlaylistCard'

export default async function PlaylistsPage() {
  const playlists = await getPlaylists()

  return (
    <div className="px-6 lg:px-12 py-8 lg:py-12">
      <div className="mb-8">
        <h1 className="text-4xl lg:text-5xl font-bold mb-2">Playlists</h1>
        <p className="text-gray-400">Curated collections for every mood</p>
      </div>

      {playlists.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p>No playlists found</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {playlists.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      )}
    </div>
  )
}