import type { Metadata } from 'next'
import Link from 'next/link'
import { getPostsByCategory, getUsers } from '@/lib/api'
import { PostCard } from '@/components/post-card'

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params
  return {
    title: `${category.charAt(0).toUpperCase() + category.slice(1)} Posts`,
    description: `Browse all ${category} posts on DevHub.`,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params
  const [posts, users] = await Promise.all([getPostsByCategory(category), getUsers()])

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <nav className="mb-6 text-sm text-muted">
        <Link href="/categories" className="hover:text-foreground transition-colors">
          Categories
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground capitalize">{category}</span>
      </nav>

      <h1 className="mb-8 text-3xl font-bold capitalize">{category}</h1>

      {posts.length === 0 ? (
        <p className="text-muted">No posts in this category yet.</p>
      ) : (
        <div className="grid gap-4">
          {posts.map((post) => {
            const author = users.find((u) => u.id === post.authorId)
            return <PostCard key={post.id} post={post} author={author} />
          })}
        </div>
      )}
    </div>
  )
}
