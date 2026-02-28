import type { Metadata } from 'next'
import Link from 'next/link'
import { getSession } from '@/lib/api'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: {
    template: '%s | Dashboard',
    default: 'Dashboard',
  },
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()

  if (!session.isAuthenticated) {
    redirect('/login')
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted">
          Signed in as <strong>{session.user.name}</strong>
        </p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Navigation */}
        <nav className="w-48 shrink-0">
          <ul className="space-y-1">
            <li>
              <Link
                href="/dashboard"
                className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
              >
                Overview
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/posts"
                className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
              >
                My Posts
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/posts/new"
                className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
              >
                New Post
              </Link>
            </li>
          </ul>
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  )
}
