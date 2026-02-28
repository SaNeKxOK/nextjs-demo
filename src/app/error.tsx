'use client'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center justify-center px-4 py-24">
      <h1 className="mb-2 text-4xl font-bold">Something went wrong</h1>
      <p className="mb-2 text-muted">{error.message}</p>
      {error.digest && (
        <p className="mb-6 text-sm text-muted">Error ID: {error.digest}</p>
      )}
      <button
        onClick={reset}
        className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
      >
        Try Again
      </button>
    </div>
  )
}
