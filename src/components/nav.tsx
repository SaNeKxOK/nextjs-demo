import Link from 'next/link'
import { getSession } from '@/lib/api'

export async function Nav() {
  const session = await getSession()

  return (
    <header className="border-b border-border">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          DevHub
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/posts" className="text-sm text-muted hover:text-foreground transition-colors">
            Posts
          </Link>
          <Link href="/categories" className="text-sm text-muted hover:text-foreground transition-colors">
            Categories
          </Link>
          <Link href="/users" className="text-sm text-muted hover:text-foreground transition-colors">
            Users
          </Link>
          {session.isAuthenticated ? (
            <Link
              href="/dashboard"
              className="flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-sm font-medium transition-colors hover:bg-border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={session.user.avatar}
                alt={session.user.name}
                className="h-6 w-6 rounded-full"
              />
              {session.user.name}
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
            >
              Sign In
            </Link>
          )}
        </div>
      </nav>
    </header>
  )
}
