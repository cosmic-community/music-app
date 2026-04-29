import { getAlbums } from '@/lib/cosmic'
import AlbumCard from '@/components/AlbumCard'

export default async function AlbumsPage() {
  const albums = await getAlbums()

  return (
    <div className="px-6 lg:px-12 py-8 lg:py-12">
      <div className="mb-8">
        <h1 className="text-4xl lg:text-5xl font-bold mb-2">Albums</h1>
        <p className="text-gray-400">Explore the full album collection</p>
      </div>

      {albums.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p>No albums found</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {albums.map((album) => (
            <AlbumCard key={album.id} album={album} />
          ))}
        </div>
      )}
    </div>
  )
}