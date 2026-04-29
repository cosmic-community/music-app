import { getTracks } from '@/lib/cosmic'
import TrackList from '@/components/TrackList'

export default async function TracksPage() {
  const tracks = await getTracks()

  return (
    <div className="px-6 lg:px-12 py-8 lg:py-12">
      <div className="mb-8">
        <h1 className="text-4xl lg:text-5xl font-bold mb-2">All Tracks</h1>
        <p className="text-gray-400">Every song in our library</p>
      </div>
      <TrackList tracks={tracks} />
    </div>
  )
}