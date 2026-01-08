import Link from 'next/link'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold">
          VTON MVP
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/try-on/jewelry"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Jewelry
          </Link>
          <Link
            href="/try-on/fashion"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Fashion
          </Link>
          <Link
            href="/login"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  )
}
