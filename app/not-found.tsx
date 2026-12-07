import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#030108] px-6 text-center text-white">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#00f0ff]">404</p>
      <h1 className="mt-3 text-3xl font-bold">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        The requested portfolio page could not be found.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-4 py-2 text-sm font-medium text-[#00f0ff] transition-colors hover:bg-[#00f0ff]/20"
      >
        Return to Portfolio
      </Link>
    </main>
  )
}
