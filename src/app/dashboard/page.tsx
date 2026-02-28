import { getSession, getPostsByAuthor, getPosts } from '@/lib/api'

export default async function DashboardPage() {
  const session = await getSession()
  const [myPosts, allPosts] = await Promise.all([
    getPostsByAuthor(session.user.id),
    getPosts(),
  ])

  const publishedCount = myPosts.filter((p) => p.published).length
  const draftCount = myPosts.filter((p) => !p.published).length

  return (
    <div>
      <h2 className="mb-6 text-xl font-semibold">Overview</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border p-5">
          <p className="text-sm text-muted">My Posts</p>
          <p className="text-3xl font-bold">{myPosts.length}</p>
        </div>
        <div className="rounded-lg border border-border p-5">
          <p className="text-sm text-muted">Published</p>
          <p className="text-3xl font-bold text-success">{publishedCount}</p>
        </div>
        <div className="rounded-lg border border-border p-5">
          <p className="text-sm text-muted">Drafts</p>
          <p className="text-3xl font-bold text-yellow-500">{draftCount}</p>
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-border p-5">
        <h3 className="mb-2 font-semibold">Community Stats</h3>
        <p className="text-sm text-muted">
          Total published posts across all authors: <strong>{allPosts.length}</strong>
        </p>
      </div>
    </div>
  )
}
