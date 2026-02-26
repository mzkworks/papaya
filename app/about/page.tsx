import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About — Green Papaya',
  description: 'The best AI-generated films on the internet. Curated, not algorithmic.',
}

export default function AboutPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
      {/* Asymmetric layout: text left-aligned with generous whitespace */}
      <div className="max-w-2xl">
        {/* Logo */}
        <div className="mb-16">
          <h1 className="text-papaya-green font-extrabold text-4xl md:text-6xl tracking-tighter leading-none">GREEN PAPAYA</h1>
          <p className="text-white/25 text-sm mt-3 uppercase tracking-[0.2em] font-medium">The Best AI Films on the Internet</p>
        </div>

        {/* Manifesto */}
        <div className="space-y-7 text-white/60 text-base leading-relaxed max-w-[65ch]">
          <p>
            AI video is the next frontier of filmmaking. The tools are extraordinary — Kling, Runway, Sora, Hailuo — and a new generation of filmmakers is using them to make things the world has never seen. Short films, animations, music videos, experimental art. Real cinema, made with machines.
          </p>

          <p>
            The problem is finding it. YouTube and TikTok are flooded with tutorials, reviews, and low-quality content. The good stuff — the actual films — gets buried.
          </p>

          <p className="text-white/80 font-medium text-lg tracking-tight">
            Green Papaya is that home.
          </p>

          <p>
            Every video on Green Papaya has been reviewed by a human and approved for quality. We don&apos;t host files — we link to the originals on YouTube, TikTok, and X. We surface the best work, voted on by the community, curated by us. Quality is guaranteed.
          </p>

          <p>
            If you made something you&apos;re proud of, submit it. If we approve it, it lives here with the best of the best. Being on Green Papaya means something.
          </p>
        </div>

        {/* Divider */}
        <div className="w-12 h-px bg-white/[0.06] my-14" />

        {/* Partner section */}
        <div id="partner" className="mb-14">
          <h2 className="text-white/90 font-semibold text-lg tracking-tight mb-4">Partner with Green Papaya</h2>
          <p className="text-white/40 text-sm leading-relaxed mb-5 max-w-[55ch]">
            Reach the most passionate audience in AI filmmaking — the creators who are actually making things with your tools. Sponsorship and partnership opportunities are available.
          </p>
          <a
            href="mailto:hello@papaya.video"
            className="text-papaya-green text-sm hover:opacity-70 transition-opacity duration-300"
          >
            Get in touch
          </a>
        </div>

        {/* Back home */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/25 hover:text-white/60 text-sm tracking-tight transition-colors duration-300"
        >
          Back to home
        </Link>
      </div>
    </div>
  )
}
