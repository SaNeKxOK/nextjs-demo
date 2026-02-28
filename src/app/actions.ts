'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import {
  createPost,
  updatePost,
  deletePost,
  createComment,
  deleteComment,
  getSession,
} from '@/lib/api'

// ---------- Post Actions ----------

export interface PostFormState {
  success: boolean
  error: string | null
  fieldErrors: Record<string, string>
}

const initialPostFormState: PostFormState = {
  success: false,
  error: null,
  fieldErrors: {},
}

export async function createPostAction(
  _prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const session = await getSession()
  if (!session.isAuthenticated) {
    return { ...initialPostFormState, error: 'You must be signed in to create a post.' }
  }

  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const excerpt = formData.get('excerpt') as string
  const category = formData.get('category') as string
  const tagsRaw = formData.get('tags') as string
  const published = formData.get('published') === 'on'

  // Validation
  const fieldErrors: Record<string, string> = {}
  if (!title || title.trim().length < 3) {
    fieldErrors.title = 'Title must be at least 3 characters.'
  }
  if (!content || content.trim().length < 10) {
    fieldErrors.content = 'Content must be at least 10 characters.'
  }
  if (!excerpt || excerpt.trim().length < 5) {
    fieldErrors.excerpt = 'Excerpt must be at least 5 characters.'
  }
  if (!category) {
    fieldErrors.category = 'Category is required.'
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, error: 'Please fix the errors below.', fieldErrors }
  }

  const tags = tagsRaw
    ? tagsRaw
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean)
    : []

  let redirectPath: string | null = null

  try {
    const post = await createPost({
      title: title.trim(),
      content: content.trim(),
      excerpt: excerpt.trim(),
      authorId: session.user.id,
      category: category.trim().toLowerCase(),
      tags,
      published,
    })

    revalidatePath('/posts')
    revalidatePath('/dashboard/posts')
    revalidatePath('/')

    redirectPath = post.published ? `/posts/${post.slug}` : '/dashboard/posts'
  } catch {
    return { ...initialPostFormState, error: 'Failed to create post. Please try again.' }
  }

  redirect(redirectPath)
}

export async function updatePostAction(
  _prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const session = await getSession()
  if (!session.isAuthenticated) {
    return { ...initialPostFormState, error: 'You must be signed in.' }
  }

  const id = formData.get('id') as string
  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const excerpt = formData.get('excerpt') as string
  const category = formData.get('category') as string
  const tagsRaw = formData.get('tags') as string
  const published = formData.get('published') === 'on'

  const fieldErrors: Record<string, string> = {}
  if (!title || title.trim().length < 3) {
    fieldErrors.title = 'Title must be at least 3 characters.'
  }
  if (!content || content.trim().length < 10) {
    fieldErrors.content = 'Content must be at least 10 characters.'
  }
  if (!excerpt || excerpt.trim().length < 5) {
    fieldErrors.excerpt = 'Excerpt must be at least 5 characters.'
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { success: false, error: 'Please fix the errors below.', fieldErrors }
  }

  const tags = tagsRaw
    ? tagsRaw
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean)
    : []

  try {
    await updatePost(id, {
      title: title.trim(),
      content: content.trim(),
      excerpt: excerpt.trim(),
      category: category.trim().toLowerCase(),
      tags,
      published,
    })

    revalidatePath('/posts')
    revalidatePath('/dashboard/posts')
    revalidatePath('/')
  } catch {
    return { ...initialPostFormState, error: 'Failed to update post.' }
  }

  redirect('/dashboard/posts')
}

export async function deletePostAction(id: string): Promise<{ success: boolean; error?: string }> {
  const session = await getSession()
  if (!session.isAuthenticated) {
    return { success: false, error: 'You must be signed in.' }
  }

  const deleted = await deletePost(id)
  if (!deleted) {
    return { success: false, error: 'Post not found.' }
  }

  revalidatePath('/posts')
  revalidatePath('/dashboard/posts')
  revalidatePath('/')

  return { success: true }
}

// ---------- Comment Actions ----------

export interface CommentFormState {
  success: boolean
  error: string | null
}

export async function createCommentAction(
  _prevState: CommentFormState,
  formData: FormData
): Promise<CommentFormState> {
  const session = await getSession()
  if (!session.isAuthenticated) {
    return { success: false, error: 'You must be signed in to comment.' }
  }

  const postId = formData.get('postId') as string
  const content = formData.get('content') as string

  if (!content || content.trim().length < 2) {
    return { success: false, error: 'Comment must be at least 2 characters.' }
  }

  try {
    await createComment({
      postId,
      authorId: session.user.id,
      content: content.trim(),
    })

    revalidatePath('/posts')

    return { success: true, error: null }
  } catch {
    return { success: false, error: 'Failed to post comment.' }
  }
}

export async function deleteCommentAction(
  commentId: string
): Promise<{ success: boolean; error?: string }> {
  const session = await getSession()
  if (!session.isAuthenticated) {
    return { success: false, error: 'You must be signed in.' }
  }

  const deleted = await deleteComment(commentId)
  if (!deleted) {
    return { success: false, error: 'Comment not found.' }
  }

  revalidatePath('/posts')
  return { success: true }
}
