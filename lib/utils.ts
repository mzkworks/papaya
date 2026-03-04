import { createHash } from 'crypto'

/**
 * SHA-256 hash of the IP address with a salt.
 * Protects user privacy — we never store raw IPs.
 */
export function hashIP(ip: string): string {
  const salt = process.env.IP_SALT
  if (!salt) throw new Error('IP_SALT environment variable is not set')
  return createHash('sha256').update(ip + salt).digest('hex')
}

/**
 * Extract the client IP from the request headers.
 * Handles x-forwarded-for from Vercel / proxies.
 */
export function getRequestIP(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return 'unknown'
}

/**
 * Validate a Cloudflare Turnstile token server-side.
 */
export async function verifyTurnstile(token: string): Promise<boolean> {
  const secret = process.env.CLOUDFLARE_TURNSTILE_SECRET_KEY
  if (!secret) return true // skip in dev if not configured

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, response: token }),
  })
  const data = await res.json()
  return data.success === true
}

/**
 * Format a vote count for display (e.g. 1200 → "1.2k")
 */
export function formatVoteCount(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`
  return String(count)
}
