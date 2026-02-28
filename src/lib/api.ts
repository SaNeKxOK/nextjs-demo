import type { Post, User, Comment } from '@/lib/types'
import { posts as initialPosts } from '@/lib/data/posts'
import { users } from '@/lib/data/users'
import { comments as initialComments } from '@/lib/data/comments'

// In-memory mutable store (simulates a database)
const postStore = [...initialPosts]
const commentStore = [...initialComments]

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// ---------- Posts ----------

export async function getPosts(): Promise<Post[]> {
  await delay(800)
  return postStore
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  await delay(600)
  return postStore.find((p) => p.slug === slug) ?? null
}

export async function getPostsByCategory(category: string): Promise<Post[]> {
  await delay(700)
  return postStore
    .filter((p) => p.published && p.category === category)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function getPostsByAuthor(authorId: string): Promise<Post[]> {
  await delay(600)
  return postStore
    .filter((p) => p.authorId === authorId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function getAllCategories(): Promise<string[]> {
  await delay(300)
  const categories = new Set(postStore.filter((p) => p.published).map((p) => p.category))
  return Array.from(categories).sort()
}

export async function createPost(
  data: Omit<Post, 'id' | 'slug' | 'createdAt' | 'updatedAt'>
): Promise<Post> {
  await delay(500)
  const now = new Date().toISOString()
  const newPost: Post = {
    ...data,
    id: `post-${Date.now()}`,
    slug: data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, ''),
    createdAt: now,
    updatedAt: now,
  }
  postStore.push(newPost)
  return newPost
}

export async function updatePost(
  id: string,
  data: Partial<Pick<Post, 'title' | 'content' | 'excerpt' | 'category' | 'tags' | 'published'>>
): Promise<Post | null> {
  await delay(500)
  const index = postStore.findIndex((p) => p.id === id)
  if (index === -1) return null

  const updated: Post = {
    ...postStore[index],
    ...data,
    updatedAt: new Date().toISOString(),
  }
  postStore[index] = updated
  return updated
}

export async function deletePost(id: string): Promise<boolean> {
  await delay(400)
  const index = postStore.findIndex((p) => p.id === id)
  if (index === -1) return false
  postStore.splice(index, 1)
  return true
}

// ---------- Users ----------

export async function getUsers(): Promise<User[]> {
  await delay(500)
  return [...users]
}

export async function getUserById(id: string): Promise<User | null> {
  await delay(300)
  return users.find((u) => u.id === id) ?? null
}

export async function getUserByUsername(username: string): Promise<User | null> {
  await delay(300)
  return users.find((u) => u.username === username) ?? null
}

// ---------- Comments ----------

export async function getCommentsByPostId(postId: string): Promise<Comment[]> {
  await delay(1200) // Intentionally slow for streaming demo
  return commentStore
    .filter((c) => c.postId === postId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function createComment(
  data: Omit<Comment, 'id' | 'createdAt'>
): Promise<Comment> {
  await delay(400)
  const newComment: Comment = {
    ...data,
    id: `comment-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }
  commentStore.push(newComment)
  return newComment
}

export async function deleteComment(id: string): Promise<boolean> {
  await delay(300)
  const index = commentStore.findIndex((c) => c.id === id)
  if (index === -1) return false
  commentStore.splice(index, 1)
  return true
}

// ---------- Auth (Simulated) ----------

export async function getSession() {
  await delay(100)
  // Simulate an authenticated session with user-1 (Alice)
  const user = users[0]
  return {
    user,
    isAuthenticated: true,
  }
}
