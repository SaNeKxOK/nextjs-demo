import type { User } from '@/lib/types'

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Alice Johnson',
    username: 'alice',
    email: 'alice@devhub.io',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=alice',
    bio: 'Full-stack developer passionate about React and TypeScript.',
    role: 'admin',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'user-2',
    name: 'Bob Smith',
    username: 'bob',
    email: 'bob@devhub.io',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=bob',
    bio: 'Backend engineer who loves Node.js and databases.',
    role: 'author',
    createdAt: '2024-02-20T14:30:00Z',
  },
  {
    id: 'user-3',
    name: 'Carol Davis',
    username: 'carol',
    email: 'carol@devhub.io',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=carol',
    bio: 'UI/UX designer turned frontend developer.',
    role: 'author',
    createdAt: '2024-03-10T09:15:00Z',
  },
  {
    id: 'user-4',
    name: 'Dave Wilson',
    username: 'dave',
    email: 'dave@devhub.io',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=dave',
    bio: 'DevOps enthusiast and cloud architect.',
    role: 'reader',
    createdAt: '2024-04-05T16:45:00Z',
  },
]
