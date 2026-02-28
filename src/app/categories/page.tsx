import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllCategories, getPostsByCategory } from '@/lib/api'

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse posts by category.',
}

export default async function CategoriesPage() {
  const categories = await getAllCategories()

  const categoriesWithCount = await Promise.all(
    categories.map(async (cat) => {
      const posts = await getPostsByCategory(cat)
      return { name: cat, count: posts.length }
    })
  )

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold">Categories</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categoriesWithCount.map((cat) => (
          <Link
            key={cat.name}
            href={`/categories/${cat.name}`}
            className="group rounded-lg border border-border p-6 transition-colors hover:border-primary/50 hover:bg-accent/50"
          >
            <h2 className="mb-1 text-lg font-semibold capitalize group-hover:text-primary transition-colors">
              {cat.name}
            </h2>
            <p className="text-sm text-muted">
              {cat.count} {cat.count === 1 ? 'post' : 'posts'}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
