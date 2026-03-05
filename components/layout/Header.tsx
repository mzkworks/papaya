import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-dark-base/80 backdrop-blur-xl border-b border-white/[0.04]">
      <div className="max-w-[1800px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="group shrink-0 hover:opacity-80 transition-opacity duration-300"
        >
          <Image
            src="/logos/ps-logo-horizontal.png"
            alt="Prompt Society"
            width={180}
            height={36}
            className="h-5 w-auto sm:h-7"
            priority
          />
        </Link>

        <nav className="flex items-center gap-8">
          <Link
            href="/about"
            className="hidden sm:block text-white/40 hover:text-white/90 text-sm font-medium tracking-tight transition-colors duration-300"
          >
            About
          </Link>
          <Link
            href="/submit"
            className="bg-papaya-green hover:bg-papaya-green-hover text-black text-sm font-semibold px-5 py-2 rounded-lg transition-all duration-300 hover:shadow-glow active:scale-[0.98]"
          >
            Submit
          </Link>
        </nav>
      </div>
    </header>
  )
}
