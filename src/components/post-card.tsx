import Link from 'next/link'
import type { Post, User } from '@/lib/types'
import { formatDate } from '@/lib/utils'

interface PostCardProps {
  post: Post
  author?: User | null
}

export function PostCard({ post, author }: PostCardProps) {
  return (
    <article className="group rounded-lg border border-border p-6 transition-colors hover:border-primary/50 hover:bg-accent/50">
      <div className="mb-3 flex items-center gap-3">
        <Link
          href={`/categories/${post.category}`}
          className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-primary hover:underline"
        >
          {post.category}
        </Link>
        <time className="text-xs text-muted" dateTime={post.createdAt}>
          {formatDate(post.createdAt)}
        </time>
      </div>

      <Link href={`/posts/${post.slug}`}>
        <h2 className="mb-2 text-lg font-semibold group-hover:text-primary transition-colors">
          {post.title}
        </h2>
      </Link>

      <p className="mb-4 text-sm text-muted leading-relaxed">{post.excerpt}</p>

      <div className="flex items-center justify-between">
        {author && (
          <Link
            href={`/users/${author.username}`}
            className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={author.avatar} alt={author.name} className="h-5 w-5 rounded-full" />
            {author.name}
          </Link>
        )}
        <div className="flex gap-1.5">
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs text-muted">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
