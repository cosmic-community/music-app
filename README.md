# 🎵 Harmony - Music Streaming App

![App Preview](https://imgix.cosmicjs.com/d64b1ac0-43f9-11f1-9f85-e7af420a77a5-autopilot-photo-1470225620780-dba8ba36b745-1777487574629.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern music streaming application inspired by Spotify and YouTube Music, built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## ✨ Features

- 🎤 Browse artists with detailed profiles and bios
- 💿 Explore albums with cover art and track listings
- 🎵 Built-in audio player for track playback
- 📻 Curated playlists with custom cover art
- 🌙 Beautiful dark theme with gradient accents
- 📱 Fully responsive design
- ⚡ Server-side rendering for optimal performance

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69f24e8b5d00ec9dea7000f1&clone_repository=69f24f835d00ec9dea700146)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: a music app like Spotify and YouTube music"

### Code Generation Prompt

> a music app like Spotify and YouTube music

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic SDK** - Headless CMS integration
- **Bun** - Fast package manager and runtime

## 🚀 Getting Started

### Prerequisites
- Bun installed
- A Cosmic account with the music app bucket

### Installation

```bash
bun install
bun run dev
```

## 📚 Cosmic SDK Examples

```typescript
// Fetch all artists
const { objects: artists } = await cosmic.objects
  .find({ type: 'artists' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch album with tracks
const { object: album } = await cosmic.objects
  .findOne({ type: 'albums', slug })
  .depth(1)
```

## 🌐 Cosmic CMS Integration

This app integrates with 4 Cosmic object types: Artists, Albums, Tracks, and Playlists. Relationships are managed through object metafields with depth queries for nested data.

## 🚢 Deployment

Deploy easily to Vercel or Netlify. Set environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`.

<!-- README_END -->