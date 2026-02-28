'use client'

import { useOptimistic } from 'react'
import type { Comment } from '@/lib/types'
import { formatRelativeDate } from '@/lib/utils'
import { CommentForm } from '@/components/comment-form'

interface CommentSectionProps {
  postId: string
  initialComments: Comment[]
}

export function CommentSection({ postId, initialComments }: CommentSectionProps) {
  const [optimisticComments, addOptimisticComment] = useOptimistic(
    initialComments,
    (state: Comment[], newComment: Comment) => [newComment, ...state]
  )

  return (
    <div>
      <h2 className="mb-6 text-xl font-semibold">
        Comments ({optimisticComments.length})
      </h2>

      <CommentForm
        postId={postId}
        onOptimisticAdd={addOptimisticComment}
      />

      <div className="mt-6 space-y-4">
        {optimisticComments.length === 0 ? (
          <p className="text-sm text-muted">No comments yet. Be the first!</p>
        ) : (
          optimisticComments.map((comment) => (
            <div
              key={comment.id}
              className={`rounded-lg border border-border p-4 ${
                comment.id.startsWith('optimistic-') ? 'opacity-60' : ''
              }`}
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="text-sm font-medium">{comment.authorId}</span>
                <span className="text-xs text-muted">
                  {formatRelativeDate(comment.createdAt)}
                </span>
                {comment.id.startsWith('optimistic-') && (
                  <span className="text-xs text-muted italic">Posting...</span>
                )}
              </div>
              <p className="text-sm">{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
