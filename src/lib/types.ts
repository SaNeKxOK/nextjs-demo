export interface User {
  id: string
  name: string
  username: string
  email: string
  avatar: string
  bio: string
  role: 'admin' | 'author' | 'reader'
  createdAt: string
}

export interface Post {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  authorId: string
  category: string
  tags: string[]
  published: boolean
  createdAt: string
  updatedAt: string
}

export interface Comment {
  id: string
  postId: string
  authorId: string
  content: string
  createdAt: string
}

export interface Session {
  user: User
  isAuthenticated: boolean
}
