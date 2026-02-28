import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Sign In',
}

export default function LoginPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24">
      <h1 className="mb-2 text-2xl font-bold">Sign In to DevHub</h1>
      <p className="mb-8 text-center text-sm text-muted">
        This is a simulated login page. In this demo, you are automatically
        signed in as Alice Johnson.
      </p>

      <div className="w-full rounded-lg border border-border p-6">
        <div className="mb-4 rounded-md bg-accent p-3 text-sm text-muted">
          Auth is simulated — no real credentials needed. You&apos;re already
          signed in!
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              value="alice@devhub.io"
              disabled
              className="w-full rounded-lg border border-border bg-accent px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              value="********"
              disabled
              className="w-full rounded-lg border border-border bg-accent px-3 py-2 text-sm"
            />
          </div>

          <Link
            href="/dashboard"
            className="block w-full rounded-md bg-primary px-4 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            Continue to Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
