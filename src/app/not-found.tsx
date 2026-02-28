import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center justify-center px-4 py-24">
      <h1 className="mb-2 text-6xl font-bold">404</h1>
      <h2 className="mb-4 text-xl text-muted">Page Not Found</h2>
      <p className="mb-8 text-center text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
      >
        Go Home
      </Link>
    </div>
  )
}
