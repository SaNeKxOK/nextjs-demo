'use client'

import { useState, useTransition } from 'react'
import { deletePostAction } from '@/app/actions'
import { useRouter } from 'next/navigation'

interface DeletePostButtonProps {
  postId: string
}

export function DeletePostButton({ postId }: DeletePostButtonProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  function handleDelete() {
    if (!confirm('Are you sure you want to delete this post?')) return

    startTransition(async () => {
      const result = await deletePostAction(postId)
      if (result.success) {
        router.refresh()
      } else {
        setError(result.error ?? 'Failed to delete.')
      }
    })
  }

  return (
    <>
      <button
        onClick={handleDelete}
        disabled={isPending}
        className="rounded-md border border-danger/30 px-3 py-1.5 text-xs font-medium text-danger transition-colors hover:bg-danger/10 disabled:opacity-50"
      >
        {isPending ? 'Deleting...' : 'Delete'}
      </button>
      {error && <p className="text-xs text-danger mt-1">{error}</p>}
    </>
  )
}
