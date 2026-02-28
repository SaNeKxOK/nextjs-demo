import type { Metadata } from 'next'
import { PostForm } from '@/components/post-form'

export const metadata: Metadata = {
  title: 'New Post',
}

export default function NewPostPage() {
  return (
    <div>
      <h2 className="mb-6 text-xl font-semibold">Create New Post</h2>
      <PostForm />
    </div>
  )
}
