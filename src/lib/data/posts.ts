import type { Post } from '@/lib/types'

export const posts: Post[] = [
  {
    id: 'post-1',
    title: 'Getting Started with Next.js App Router',
    slug: 'getting-started-nextjs-app-router',
    content: `The App Router is a new paradigm in Next.js that leverages React Server Components. It provides a file-system based router built on top of Server Components, with support for layouts, nested routing, loading states, and error handling.

## Key Concepts

**File-based Routing**: Each folder in the app directory represents a route segment. Special files like \`page.tsx\`, \`layout.tsx\`, \`loading.tsx\`, and \`error.tsx\` define the UI for that segment.

**Server Components by Default**: Components in the App Router are React Server Components by default. This means they render on the server and send HTML to the client, reducing the JavaScript bundle size.

**Layouts**: Shared UI between routes. A layout wraps page content and preserves state across navigations. The root layout is required and wraps the entire application.

## Example Structure

\`\`\`
app/
  layout.tsx      # Root layout
  page.tsx        # Home page
  posts/
    page.tsx      # Posts list
    [slug]/
      page.tsx    # Individual post
\`\`\`

This file-based approach makes routing intuitive and eliminates the need for a separate router configuration.`,
    excerpt: 'Learn the fundamentals of the Next.js App Router and how it leverages React Server Components for better performance.',
    authorId: 'user-1',
    category: 'nextjs',
    tags: ['nextjs', 'react', 'app-router'],
    published: true,
    createdAt: '2024-06-01T10:00:00Z',
    updatedAt: '2024-06-01T10:00:00Z',
  },
  {
    id: 'post-2',
    title: 'Server Components vs Client Components',
    slug: 'server-vs-client-components',
    content: `Understanding the difference between Server and Client Components is crucial for building performant Next.js applications.

## Server Components

Server Components render on the server and send HTML to the client. They can:
- Access backend resources directly (databases, file system)
- Keep sensitive data on the server (API keys, tokens)
- Reduce client-side JavaScript bundle

## Client Components

Client Components are pre-rendered on the server and hydrated on the client. Use them when you need:
- Interactivity (onClick, onChange, etc.)
- Browser APIs (localStorage, geolocation)
- React hooks (useState, useEffect, useReducer)

## The "use client" Directive

Add \`"use client"\` at the top of a file to mark it as a Client Component. Everything imported into a Client Component also becomes part of the client bundle.

## Composition Pattern

The best practice is to push Client Components to the leaves of your component tree and pass Server Component content as children:

\`\`\`tsx
// ServerWrapper.tsx (Server Component)
export default function ServerWrapper() {
  const data = await fetchData()
  return (
    <ClientInteractive>
      <ServerContent data={data} />
    </ClientInteractive>
  )
}
\`\`\``,
    excerpt: 'Understand when to use Server Components vs Client Components and how to compose them effectively.',
    authorId: 'user-1',
    category: 'react',
    tags: ['react', 'server-components', 'performance'],
    published: true,
    createdAt: '2024-06-15T14:00:00Z',
    updatedAt: '2024-06-15T14:00:00Z',
  },
  {
    id: 'post-3',
    title: 'Data Fetching Patterns in Next.js',
    slug: 'data-fetching-patterns',
    content: `Next.js provides powerful data fetching capabilities built on top of the Web fetch API with automatic caching and revalidation.

## Server-Side Fetching

Fetch data directly in Server Components using async/await:

\`\`\`tsx
async function PostList() {
  const posts = await getPosts()
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>
}
\`\`\`

## Parallel Data Fetching

Use Promise.all to fetch data in parallel and avoid request waterfalls:

\`\`\`tsx
const [posts, users] = await Promise.all([
  getPosts(),
  getUsers()
])
\`\`\`

## Streaming with Suspense

Wrap slow components in Suspense boundaries to stream content progressively:

\`\`\`tsx
<Suspense fallback={<Skeleton />}>
  <SlowComponent />
</Suspense>
\`\`\`

## Caching

Next.js extends fetch with caching options. Use \`cache: 'no-store'\` for dynamic data or set revalidation intervals.`,
    excerpt: 'Explore data fetching patterns including parallel fetching, streaming with Suspense, and caching strategies.',
    authorId: 'user-2',
    category: 'nextjs',
    tags: ['nextjs', 'data-fetching', 'suspense', 'caching'],
    published: true,
    createdAt: '2024-07-01T09:00:00Z',
    updatedAt: '2024-07-01T09:00:00Z',
  },
  {
    id: 'post-4',
    title: 'Server Actions and Form Handling',
    slug: 'server-actions-forms',
    content: `Server Actions are asynchronous functions that execute on the server. They can be used in Server and Client Components to handle form submissions and data mutations.

## Defining a Server Action

Use the \`"use server"\` directive inside an async function or at the top of a file:

\`\`\`tsx
async function createPost(formData: FormData) {
  "use server"
  const title = formData.get("title") as string
  // Save to database...
  revalidatePath("/posts")
}
\`\`\`

## Form Integration

Server Actions work seamlessly with HTML forms:

\`\`\`tsx
<form action={createPost}>
  <input name="title" required />
  <button type="submit">Create</button>
</form>
\`\`\`

## useActionState

Track pending states and handle errors with useActionState:

\`\`\`tsx
const [state, formAction, isPending] = useActionState(createPost, initialState)
\`\`\`

## useOptimistic

For instant UI feedback, use useOptimistic to show changes before the server confirms:

\`\`\`tsx
const [optimisticPosts, addOptimistic] = useOptimistic(posts)
\`\`\``,
    excerpt: 'Master Server Actions for handling form submissions, data mutations, and optimistic updates in Next.js.',
    authorId: 'user-2',
    category: 'nextjs',
    tags: ['nextjs', 'server-actions', 'forms'],
    published: true,
    createdAt: '2024-07-15T11:00:00Z',
    updatedAt: '2024-07-15T11:00:00Z',
  },
  {
    id: 'post-5',
    title: 'Building Accessible React Components',
    slug: 'accessible-react-components',
    content: `Accessibility (a11y) should be a first-class concern when building React components. Here are patterns for creating inclusive user interfaces.

## Semantic HTML

Always use the correct HTML elements. A \`<button>\` is better than a \`<div onClick>\`. Semantic elements carry built-in accessibility features.

## ARIA Attributes

When native semantics are insufficient, use ARIA attributes:
- \`aria-label\` for elements without visible text
- \`aria-describedby\` for additional descriptions
- \`role\` for custom interactive elements
- \`aria-live\` for dynamic content updates

## Focus Management

Manage focus for modals, dropdowns, and navigation:
- Trap focus within modals
- Return focus when modals close
- Use \`tabIndex\` judiciously

## Keyboard Navigation

Ensure all interactive elements are keyboard accessible:
- Enter/Space to activate buttons
- Arrow keys for menus and tabs
- Escape to close overlays`,
    excerpt: 'Learn essential accessibility patterns for building inclusive React components.',
    authorId: 'user-3',
    category: 'react',
    tags: ['react', 'accessibility', 'a11y'],
    published: true,
    createdAt: '2024-08-01T08:00:00Z',
    updatedAt: '2024-08-01T08:00:00Z',
  },
  {
    id: 'post-6',
    title: 'TypeScript Patterns for React',
    slug: 'typescript-patterns-react',
    content: `TypeScript and React are a powerful combination. Here are advanced patterns for type-safe React applications.

## Component Props

\`\`\`tsx
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  onClick?: () => void
}
\`\`\`

## Generic Components

Create reusable, type-safe components with generics:

\`\`\`tsx
interface ListProps<T> {
  items: T[]
  renderItem: (item: T) => React.ReactNode
  keyExtractor: (item: T) => string
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return <ul>{items.map(item => (
    <li key={keyExtractor(item)}>{renderItem(item)}</li>
  ))}</ul>
}
\`\`\`

## Discriminated Unions

Model component states explicitly:

\`\`\`tsx
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }
\`\`\``,
    excerpt: 'Advanced TypeScript patterns for building type-safe React applications.',
    authorId: 'user-3',
    category: 'typescript',
    tags: ['typescript', 'react', 'patterns'],
    published: true,
    createdAt: '2024-08-15T13:00:00Z',
    updatedAt: '2024-08-15T13:00:00Z',
  },
  {
    id: 'post-7',
    title: 'Draft: CSS-in-JS vs Tailwind CSS',
    slug: 'css-in-js-vs-tailwind',
    content: 'Comparing styling approaches in modern React applications...',
    excerpt: 'A comparison of styling approaches for React projects.',
    authorId: 'user-1',
    category: 'css',
    tags: ['css', 'tailwind', 'styling'],
    published: false,
    createdAt: '2024-09-01T10:00:00Z',
    updatedAt: '2024-09-01T10:00:00Z',
  },
]
