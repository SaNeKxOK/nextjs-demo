export function PostCardSkeleton() {
  return (
    <div className="rounded-lg border border-border p-6">
      <div className="mb-3 flex items-center gap-3">
        <div className="skeleton h-5 w-16" />
        <div className="skeleton h-4 w-24" />
      </div>
      <div className="skeleton mb-2 h-6 w-3/4" />
      <div className="skeleton mb-1 h-4 w-full" />
      <div className="skeleton mb-4 h-4 w-2/3" />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="skeleton h-5 w-5 rounded-full" />
          <div className="skeleton h-4 w-20" />
        </div>
      </div>
    </div>
  )
}

export function PostListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-4">
      {Array.from({ length: count }, (_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function PostDetailSkeleton() {
  return (
    <div>
      <div className="skeleton mb-4 h-10 w-3/4" />
      <div className="mb-6 flex items-center gap-4">
        <div className="skeleton h-10 w-10 rounded-full" />
        <div>
          <div className="skeleton mb-1 h-4 w-24" />
          <div className="skeleton h-3 w-32" />
        </div>
      </div>
      <div className="space-y-3">
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-5/6" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-4/6" />
      </div>
    </div>
  )
}

export function CommentsSkeleton() {
  return (
    <div className="space-y-4">
      <div className="skeleton h-6 w-28" />
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} className="rounded-lg border border-border p-4">
          <div className="mb-2 flex items-center gap-2">
            <div className="skeleton h-6 w-6 rounded-full" />
            <div className="skeleton h-4 w-20" />
            <div className="skeleton h-3 w-16" />
          </div>
          <div className="skeleton h-4 w-full" />
          <div className="skeleton mt-1 h-4 w-2/3" />
        </div>
      ))}
    </div>
  )
}

export function UserCardSkeleton() {
  return (
    <div className="rounded-lg border border-border p-6 text-center">
      <div className="mx-auto mb-3 skeleton h-16 w-16 rounded-full" />
      <div className="skeleton mx-auto mb-1 h-5 w-24" />
      <div className="skeleton mx-auto mb-2 h-3 w-16" />
      <div className="skeleton mx-auto h-4 w-40" />
    </div>
  )
}
