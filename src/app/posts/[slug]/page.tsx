import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug, getUserById, getCommentsByPostId } from '@/lib/api'
import { formatDate } from '@/lib/utils'
import { CommentsSkeleton } from '@/components/skeletons'
import { CommentSection } from '@/components/comment-section'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.createdAt,
      authors: [post.authorId],
      tags: post.tags,
    },
  }
}

async function Comments({ postId }: { postId: string }) {
  const comments = await getCommentsByPostId(postId)
  return <CommentSection postId={postId} initialComments={comments} />
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const author = await getUserById(post.authorId)

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-muted">
        <Link href="/posts" className="hover:text-foreground transition-colors">
          Posts
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/categories/${post.category}`}
          className="hover:text-foreground transition-colors"
        >
          {post.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{post.title}</span>
      </nav>

      {/* Post Header */}
      <header className="mb-8">
        <div className="mb-4 flex items-center gap-3">
          <Link
            href={`/categories/${post.category}`}
            className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-primary hover:underline"
          >
            {post.category}
          </Link>
          {!post.published && (
            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800">
              Draft
            </span>
          )}
        </div>
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">{post.title}</h1>
        {author && (
          <div className="flex items-center gap-3">
            <Link href={`/users/${author.username}`} className="flex items-center gap-3 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={author.avatar} alt={author.name} className="h-10 w-10 rounded-full" />
              <div>
                <p className="text-sm font-medium group-hover:text-primary transition-colors">
                  {author.name}
                </p>
                <p className="text-xs text-muted">
                  {formatDate(post.createdAt)}
                  {post.updatedAt !== post.createdAt && (
                    <span> (updated {formatDate(post.updatedAt)})</span>
                  )}
                </p>
              </div>
            </Link>
          </div>
        )}
      </header>

      {/* Post Content */}
      <article className="prose mb-12">{post.content}</article>

      {/* Tags */}
      <div className="mb-12 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-muted"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Comments - Streamed with Suspense */}
      <section>
        <Suspense fallback={<CommentsSkeleton />}>
          <Comments postId={post.id} />
        </Suspense>
      </section>
    </div>
  )
}
