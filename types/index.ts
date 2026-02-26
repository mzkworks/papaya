export type Platform = 'youtube' | 'tiktok' | 'x'
export type VideoStatus = 'pending' | 'approved' | 'rejected'

export interface Category {
  id: string
  name: string
  slug: string
  created_at?: string
}

export interface Tool {
  id: string
  name: string
  slug: string
  created_at?: string
}

export interface Video {
  id: string
  title: string
  url: string
  embed_url: string
  thumbnail_url: string
  platform: Platform
  status: VideoStatus
  category_id: string | null
  tool_id: string | null
  is_ripe_pick: boolean
  ripe_pick_position: 1 | 2 | 3 | null
  vote_count: number
  submitter_name?: string | null
  submitter_email?: string | null
  description?: string | null
  created_at: string
  approved_at?: string | null
  // Joined relations
  categories?: Category | null
  tools?: Tool | null
}

export interface OEmbedResult {
  title: string
  thumbnail_url: string
  embed_url: string
}

export interface SubmissionPayload {
  platform: Platform
  url: string
  embed_url: string
  title: string
  thumbnail_url: string
  description?: string
  category_id: string
  tool_id: string
  submitter_name?: string
  submitter_email?: string
  turnstile_token: string
}

export interface VotePayload {
  video_id: string
  turnstile_token: string
}

export interface AdminPublishPayload {
  platform: Platform
  url: string
  embed_url: string
  title: string
  thumbnail_url: string
  description?: string
  category_id: string
  tool_id: string
  is_ripe_pick?: boolean
  ripe_pick_position?: 1 | 2 | 3 | null
}

export interface RipePickEntry {
  video_id: string
  position: 1 | 2 | 3
}
