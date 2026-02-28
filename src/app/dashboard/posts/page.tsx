import type { Metadata } from 'next'
import Link from 'next/link'
import { getSession, getPostsByAuthor } from '@/lib/api'
import { formatDate } from '@/lib/utils'
import { DeletePostButton } from '@/components/delete-post-button'

export const metadata: Metadata = {
  title: 'My Posts',
}

export default async function DashboardPostsPage() {
  const session = await getSession()
  const posts = await getPostsByAuthor(session.user.id)

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold">My Posts</h2>
        <Link
          href="/dashboard/posts/new"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-muted">You haven&apos;t written any posts yet.</p>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex items-center justify-between rounded-lg border border-border p-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Link
                    href={`/posts/${post.slug}`}
                    className="font-medium hover:text-primary transition-colors truncate"
                  >
                    {post.title}
                  </Link>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                      post.published
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {post.published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-xs text-muted mt-1">
                  {post.category} &middot; {formatDate(post.createdAt)}
                </p>
              </div>
              <div className="ml-4 flex items-center gap-2">
                <Link
                  href={`/dashboard/posts/${post.id}/edit`}
                  className="rounded-md border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent"
                >
                  Edit
                </Link>
                <DeletePostButton postId={post.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
