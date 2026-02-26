import { NextResponse } from 'next/server'
import { fetchOEmbed, detectPlatform } from '@/lib/oembed'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const url = searchParams.get('url')

  if (!url) {
    return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 })
  }

  const platform = detectPlatform(url)
  if (!platform) {
    return NextResponse.json({ error: 'Unsupported platform' }, { status: 400 })
  }

  try {
    const result = await fetchOEmbed(url)
    return NextResponse.json(result)
  } catch (err) {
    console.error('oEmbed error:', err)
    return NextResponse.json({ error: 'Could not fetch video data' }, { status: 500 })
  }
}
