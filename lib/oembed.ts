import type { OEmbedResult, Platform } from '@/types'

function extractYouTubeId(url: string): string | null {
  const patterns = [
    /[?&]v=([^&#]+)/,
    /youtu\.be\/([^?&#]+)/,
    /youtube\.com\/embed\/([^?&#]+)/,
  ]
  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }
  return null
}

function extractTikTokId(url: string): string | null {
  const match = url.match(/\/video\/(\d+)/)
  return match ? match[1] : null
}

function extractXId(url: string): string | null {
  const match = url.match(/(?:twitter\.com|x\.com)\/\w+\/status\/(\d+)/)
  return match ? match[1] : null
}

export async function fetchYouTubeOEmbed(url: string): Promise<OEmbedResult> {
  const videoId = extractYouTubeId(url)
  if (!videoId) throw new Error('Invalid YouTube URL')

  const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`
  const res = await fetch(oembedUrl)
  if (!res.ok) throw new Error('YouTube oEmbed failed')

  const data = await res.json()
  return {
    title: data.title,
    thumbnail_url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
    embed_url: `https://www.youtube.com/embed/${videoId}`,
  }
}

export async function fetchTikTokOEmbed(url: string): Promise<OEmbedResult> {
  const videoId = extractTikTokId(url)
  if (!videoId) throw new Error('Invalid TikTok URL')

  const oembedUrl = `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`
  const res = await fetch(oembedUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; Papaya/1.0; +https://papaya.video)',
    },
  })
  if (!res.ok) throw new Error('TikTok oEmbed failed')

  const data = await res.json()
  return {
    title: data.title || '',
    thumbnail_url: data.thumbnail_url || '',
    embed_url: `https://www.tiktok.com/embed/v2/${videoId}`,
  }
}

export async function fetchXMetadata(url: string): Promise<OEmbedResult> {
  const tweetId = extractXId(url)
  if (!tweetId) throw new Error('Invalid X/Twitter URL')

  const apiUrl = `https://api.fxtwitter.com/status/${tweetId}`
  const res = await fetch(apiUrl)
  if (!res.ok) throw new Error('X metadata fetch failed')

  const data = await res.json()
  const tweet = data.tweet

  // Try to get the best thumbnail from media
  let thumbnailUrl = ''
  if (tweet?.media?.videos?.[0]?.thumbnail_url) {
    thumbnailUrl = tweet.media.videos[0].thumbnail_url
  } else if (tweet?.media?.photos?.[0]?.url) {
    thumbnailUrl = tweet.media.photos[0].url
  } else if (tweet?.author?.avatar_url) {
    thumbnailUrl = tweet.author.avatar_url
  }

  return {
    title: tweet?.text || '',
    thumbnail_url: thumbnailUrl,
    embed_url: url, // X embeds use the original URL
  }
}

export function detectPlatform(url: string): Platform | null {
  if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube'
  if (url.includes('tiktok.com')) return 'tiktok'
  if (url.includes('twitter.com') || url.includes('x.com')) return 'x'
  return null
}

export async function fetchOEmbed(url: string): Promise<OEmbedResult> {
  const platform = detectPlatform(url)
  if (!platform) throw new Error('Unsupported platform')

  switch (platform) {
    case 'youtube': return fetchYouTubeOEmbed(url)
    case 'tiktok': return fetchTikTokOEmbed(url)
    case 'x': return fetchXMetadata(url)
  }
}
