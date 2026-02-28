import type { Comment } from '@/lib/types'

export const comments: Comment[] = [
  {
    id: 'comment-1',
    postId: 'post-1',
    authorId: 'user-2',
    content: 'Great introduction! The file-based routing makes it so intuitive.',
    createdAt: '2024-06-02T08:00:00Z',
  },
  {
    id: 'comment-2',
    postId: 'post-1',
    authorId: 'user-3',
    content: 'Really helped me understand layouts. Thanks for the clear examples!',
    createdAt: '2024-06-03T11:30:00Z',
  },
  {
    id: 'comment-3',
    postId: 'post-2',
    authorId: 'user-4',
    content: 'The composition pattern tip is gold. Pushing client components to the leaves makes a huge difference.',
    createdAt: '2024-06-16T09:00:00Z',
  },
  {
    id: 'comment-4',
    postId: 'post-3',
    authorId: 'user-1',
    content: 'Parallel data fetching with Promise.all is something every developer should know.',
    createdAt: '2024-07-02T15:00:00Z',
  },
  {
    id: 'comment-5',
    postId: 'post-4',
    authorId: 'user-3',
    content: 'Server Actions simplified so much of our form handling code.',
    createdAt: '2024-07-16T10:00:00Z',
  },
  {
    id: 'comment-6',
    postId: 'post-5',
    authorId: 'user-1',
    content: 'Accessibility is often overlooked. Thanks for covering this topic!',
    createdAt: '2024-08-02T14:00:00Z',
  },
]
