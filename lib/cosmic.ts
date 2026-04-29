import { createBucketClient } from '@cosmicjs/sdk'
import type { Artist, Album, Track, Playlist } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

export async function getArtists(): Promise<Artist[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'artists' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects as Artist[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch artists');
  }
}

export async function getArtist(slug: string): Promise<Artist | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'artists', slug })
      .depth(1);
    return response.object as Artist;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch artist');
  }
}

export async function getAlbums(): Promise<Album[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'albums' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects as Album[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch albums');
  }
}

export async function getAlbum(slug: string): Promise<Album | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'albums', slug })
      .depth(1);
    return response.object as Album;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch album');
  }
}

export async function getTracks(): Promise<Track[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'tracks' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects as Track[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch tracks');
  }
}

export async function getTracksByAlbum(albumId: string): Promise<Track[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'tracks', 'metadata.album': albumId })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    const tracks = response.objects as Track[];
    return tracks.sort((a, b) => {
      const aNum = a.metadata?.track_number || 0;
      const bNum = b.metadata?.track_number || 0;
      return aNum - bNum;
    });
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch tracks');
  }
}

export async function getPlaylists(): Promise<Playlist[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'playlists' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects as Playlist[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch playlists');
  }
}

export async function getPlaylist(slug: string): Promise<Playlist | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'playlists', slug })
      .depth(1);
    return response.object as Playlist;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch playlist');
  }
}