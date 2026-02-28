import { PostListSkeleton } from '@/components/skeletons'

export default function PostsLoading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="skeleton mb-8 h-9 w-36" />
      <PostListSkeleton count={6} />
    </div>
  )
}
