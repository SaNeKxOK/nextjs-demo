import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getPosts, getUsers } from '@/lib/api'
import { PostCard } from '@/components/post-card'
import { PostListSkeleton } from '@/components/skeletons'

export const metadata: Metadata = {
  title: 'All Posts',
  description: 'Browse all articles about Next.js, React, TypeScript, and web development.',
}

async function PostList() {
  const [posts, users] = await Promise.all([getPosts(), getUsers()])

  if (posts.length === 0) {
    return <p className="text-center text-muted">No posts yet.</p>
  }

  return (
    <div className="grid gap-4">
      {posts.map((post) => {
        const author = users.find((u) => u.id === post.authorId)
        return <PostCard key={post.id} post={post} author={author} />
      })}
    </div>
  )
}

export default function PostsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold">All Posts</h1>
      <Suspense fallback={<PostListSkeleton count={6} />}>
        <PostList />
      </Suspense>
    </div>
  )
}
