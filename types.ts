export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Artist extends CosmicObject {
  type: 'artists';
  metadata: {
    name?: string;
    bio?: string;
    profile_photo?: {
      url: string;
      imgix_url: string;
    };
    genre?: string;
  };
}

export interface Album extends CosmicObject {
  type: 'albums';
  metadata: {
    title?: string;
    cover_art?: {
      url: string;
      imgix_url: string;
    };
    release_date?: string;
    artist?: Artist;
    description?: string;
  };
}

export interface Track extends CosmicObject {
  type: 'tracks';
  metadata: {
    title?: string;
    audio_file?: {
      url: string;
      imgix_url: string;
    };
    duration?: string;
    album?: Album;
    artist?: Artist;
    track_number?: number;
  };
}

export interface Playlist extends CosmicObject {
  type: 'playlists';
  metadata: {
    name?: string;
    description?: string;
    cover_image?: {
      url: string;
      imgix_url: string;
    };
    tracks?: Track[];
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}