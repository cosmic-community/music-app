import { getArtists } from '@/lib/cosmic'
import ArtistCard from '@/components/ArtistCard'

export default async function ArtistsPage() {
  const artists = await getArtists()

  return (
    <div className="px-6 lg:px-12 py-8 lg:py-12">
      <div className="mb-8">
        <h1 className="text-4xl lg:text-5xl font-bold mb-2">Artists</h1>
        <p className="text-gray-400">Discover talented musicians</p>
      </div>

      {artists.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p>No artists found</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {artists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      )}
    </div>
  )
}