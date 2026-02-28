'use client'

import { useActionState, useRef } from 'react'
import type { Comment } from '@/lib/types'
import { createCommentAction, type CommentFormState } from '@/app/actions'
import { SubmitButton } from '@/components/submit-button'

interface CommentFormProps {
  postId: string
  onOptimisticAdd: (comment: Comment) => void
}

const initialState: CommentFormState = {
  success: false,
  error: null,
}

export function CommentForm({ postId, onOptimisticAdd }: CommentFormProps) {
  const formRef = useRef<HTMLFormElement>(null)

  const [state, formAction] = useActionState(
    async (prevState: CommentFormState, formData: FormData) => {
      const content = formData.get('content') as string

      // Optimistic update
      onOptimisticAdd({
        id: `optimistic-${Date.now()}`,
        postId,
        authorId: 'user-1',
        content,
        createdAt: new Date().toISOString(),
      })

      formRef.current?.reset()

      return createCommentAction(prevState, formData)
    },
    initialState
  )

  return (
    <form ref={formRef} action={formAction} className="space-y-3">
      <input type="hidden" name="postId" value={postId} />
      <textarea
        name="content"
        placeholder="Write a comment..."
        rows={3}
        required
        minLength={2}
        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />
      {state.error && <p className="text-sm text-danger">{state.error}</p>}
      <SubmitButton>Post Comment</SubmitButton>
    </form>
  )
}
