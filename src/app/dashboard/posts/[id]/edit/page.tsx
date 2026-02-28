import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PostForm } from '@/components/post-form'

// Import the raw posts array for direct lookup by ID
import { posts } from '@/lib/data/posts'

interface EditPostPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: EditPostPageProps): Promise<Metadata> {
  const { id } = await params
  const post = posts.find((p) => p.id === id)
  return {
    title: post ? `Edit: ${post.title}` : 'Post Not Found',
  }
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params
  const post = posts.find((p) => p.id === id)

  if (!post) {
    notFound()
  }

  return (
    <div>
      <h2 className="mb-6 text-xl font-semibold">Edit Post</h2>
      <PostForm post={post} />
    </div>
  )
}
