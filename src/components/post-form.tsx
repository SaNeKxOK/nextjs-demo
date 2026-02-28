'use client'

import { useActionState } from 'react'
import type { Post } from '@/lib/types'
import { createPostAction, updatePostAction, type PostFormState } from '@/app/actions'
import { SubmitButton } from '@/components/submit-button'

interface PostFormProps {
  post?: Post
}

const initialState: PostFormState = {
  success: false,
  error: null,
  fieldErrors: {},
}

export function PostForm({ post }: PostFormProps) {
  const action = post ? updatePostAction : createPostAction
  const [state, formAction] = useActionState(action, initialState)

  return (
    <form action={formAction} className="space-y-5">
      {post && <input type="hidden" name="id" value={post.id} />}

      {state.error && (
        <div className="rounded-md bg-danger/10 px-4 py-3 text-sm text-danger">
          {state.error}
        </div>
      )}

      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={post?.title}
          placeholder="Post title"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        {state.fieldErrors.title && (
          <p className="mt-1 text-xs text-danger">{state.fieldErrors.title}</p>
        )}
      </div>

      <div>
        <label htmlFor="excerpt" className="mb-1 block text-sm font-medium">
          Excerpt
        </label>
        <input
          id="excerpt"
          name="excerpt"
          type="text"
          required
          defaultValue={post?.excerpt}
          placeholder="Brief description of the post"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        {state.fieldErrors.excerpt && (
          <p className="mt-1 text-xs text-danger">{state.fieldErrors.excerpt}</p>
        )}
      </div>

      <div>
        <label htmlFor="content" className="mb-1 block text-sm font-medium">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={12}
          defaultValue={post?.content}
          placeholder="Write your post content here..."
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
        {state.fieldErrors.content && (
          <p className="mt-1 text-xs text-danger">{state.fieldErrors.content}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className="mb-1 block text-sm font-medium">
            Category
          </label>
          <input
            id="category"
            name="category"
            type="text"
            required
            defaultValue={post?.category}
            placeholder="e.g., nextjs, react, typescript"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {state.fieldErrors.category && (
            <p className="mt-1 text-xs text-danger">{state.fieldErrors.category}</p>
          )}
        </div>
        <div>
          <label htmlFor="tags" className="mb-1 block text-sm font-medium">
            Tags
          </label>
          <input
            id="tags"
            name="tags"
            type="text"
            defaultValue={post?.tags.join(', ')}
            placeholder="comma-separated tags"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          id="published"
          name="published"
          type="checkbox"
          defaultChecked={post?.published ?? false}
          className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
        />
        <label htmlFor="published" className="text-sm">
          Publish immediately
        </label>
      </div>

      <div className="flex gap-3">
        <SubmitButton>{post ? 'Update Post' : 'Create Post'}</SubmitButton>
      </div>
    </form>
  )
}
