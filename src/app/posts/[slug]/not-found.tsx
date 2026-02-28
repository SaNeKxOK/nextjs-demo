import Link from 'next/link'

export default function PostNotFound() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center justify-center px-4 py-24">
      <h1 className="mb-2 text-4xl font-bold">Post Not Found</h1>
      <p className="mb-8 text-muted">
        The post you&apos;re looking for doesn&apos;t exist or has been removed.
      </p>
      <Link
        href="/posts"
        className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
      >
        Browse Posts
      </Link>
    </div>
  )
}
