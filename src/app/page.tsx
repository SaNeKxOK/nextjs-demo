import { Suspense } from 'react'
import Link from 'next/link'
import { getPosts, getUsers } from '@/lib/api'
import { PostCard } from '@/components/post-card'
import { PostListSkeleton } from '@/components/skeletons'

async function RecentPosts() {
  const [posts, users] = await Promise.all([getPosts(), getUsers()])
  const recentPosts = posts.slice(0, 3)

  return (
    <div className="grid gap-4">
      {recentPosts.map((post) => {
        const author = users.find((u) => u.id === post.authorId)
        return <PostCard key={post.id} post={post} author={author} />
      })}
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      {/* Hero Section */}
      <section className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Learn Next.js by Example
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted">
          A hands-on reference project covering App Router, Server Components,
          data fetching patterns, Server Actions, and more.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/posts"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            Browse Posts
          </Link>
          <Link
            href="/dashboard"
            className="rounded-md border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
          >
            Dashboard
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mb-16">
        <h2 className="mb-8 text-center text-2xl font-bold">What&apos;s Covered</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'App Router',
              description: 'File-based routing, layouts, route groups, dynamic & catch-all routes',
            },
            {
              title: 'Server Components',
              description: 'Server/Client composition, streaming, Suspense boundaries',
            },
            {
              title: 'Data Fetching',
              description: 'Parallel fetching, caching, revalidation, streaming patterns',
            },
            {
              title: 'Server Actions',
              description: 'Form handling, mutations, useActionState, useOptimistic',
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-border p-5 transition-colors hover:border-primary/50"
            >
              <h3 className="mb-2 font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Posts */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Recent Posts</h2>
          <Link href="/posts" className="text-sm text-primary hover:underline">
            View all posts
          </Link>
        </div>
        <Suspense fallback={<PostListSkeleton count={3} />}>
          <RecentPosts />
        </Suspense>
      </section>
    </div>
  )
}
