import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-left">
        <p className="text-papaya-green font-extrabold text-7xl tracking-tighter mb-3">404</p>
        <h1 className="text-white/90 font-semibold text-xl tracking-tight mb-2">Video not found</h1>
        <p className="text-white/30 text-sm mb-10 tracking-tight">
          This video may have been removed or the link is incorrect.
        </p>
        <Link
          href="/"
          className="inline-block bg-papaya-green hover:bg-papaya-green-hover text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-glow active:scale-[0.98]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
