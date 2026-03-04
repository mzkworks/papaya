import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.04] mt-20 py-10">
      <div className="max-w-[1800px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-8 text-sm text-white/30">
          <Link href="/" className="hover:text-white/70 transition-colors duration-300">Home</Link>
          <Link href="/submit" className="hover:text-white/70 transition-colors duration-300">Submit</Link>
          <Link href="/about" className="hover:text-white/70 transition-colors duration-300">About</Link>
          <Link href="/about#partner" className="hover:text-white/70 transition-colors duration-300">Partner</Link>
        </div>
        <p className="text-xs text-white/15 tracking-tight">
          {new Date().getFullYear()} Prompt Society
        </p>
      </div>
    </footer>
  )
}
