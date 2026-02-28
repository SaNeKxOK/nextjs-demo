import type { Metadata } from 'next'
import Link from 'next/link'

interface DocsPageProps {
  params: Promise<{ slug: string[] }>
}

const docsContent: Record<string, { title: string; content: string }> = {
  'getting-started': {
    title: 'Getting Started',
    content:
      'Welcome to DevHub! This project demonstrates key Next.js patterns. Start by browsing the posts or exploring the dashboard.',
  },
  'getting-started/installation': {
    title: 'Installation',
    content:
      'Clone the repository and run `npm install` followed by `npm run dev` to start the development server.',
  },
  'getting-started/project-structure': {
    title: 'Project Structure',
    content:
      'DevHub uses a feature-first architecture with `src/app` for routes, `src/components` for UI components, and `src/lib` for shared utilities and data.',
  },
  'concepts': {
    title: 'Concepts',
    content:
      'Learn about the core concepts demonstrated in this project: App Router, Server Components, data fetching, and Server Actions.',
  },
  'concepts/server-components': {
    title: 'Server Components',
    content:
      'Server Components render on the server and send HTML to the client. They can directly access backend resources without exposing them to the browser.',
  },
  'concepts/client-components': {
    title: 'Client Components',
    content:
      'Client Components are marked with "use client" and enable interactivity. Use them for event handlers, React hooks, and browser APIs.',
  },
}

export async function generateMetadata({ params }: DocsPageProps): Promise<Metadata> {
  const { slug } = await params
  const path = slug.join('/')
  const doc = docsContent[path]
  return {
    title: doc?.title ?? 'Docs',
    description: doc?.content.slice(0, 160),
  }
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { slug } = await params
  const path = slug.join('/')
  const doc = docsContent[path]

  if (!doc) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="mb-4 text-3xl font-bold">Page Not Found</h1>
        <p className="mb-4 text-muted">
          No documentation found for <code className="bg-accent px-1.5 py-0.5 rounded text-sm">/{path}</code>.
        </p>
        <Link href="/docs/getting-started" className="text-primary hover:underline">
          Go to Getting Started
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex gap-8">
        {/* Sidebar */}
        <nav className="hidden w-48 shrink-0 md:block">
          <h3 className="mb-3 text-sm font-semibold text-muted uppercase tracking-wider">
            Docs
          </h3>
          <ul className="space-y-1 text-sm">
            {Object.entries(docsContent).map(([key, value]) => {
              const depth = key.split('/').length - 1
              return (
                <li key={key}>
                  <Link
                    href={`/docs/${key}`}
                    className={`block rounded-md px-3 py-1.5 transition-colors hover:bg-accent ${
                      key === path ? 'bg-accent font-medium text-primary' : 'text-muted'
                    } ${depth > 0 ? 'ml-3' : ''}`}
                  >
                    {value.title}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <nav className="mb-4 text-sm text-muted">
            <Link href="/docs/getting-started" className="hover:text-foreground transition-colors">
              Docs
            </Link>
            {slug.map((segment, i) => (
              <span key={i}>
                <span className="mx-2">/</span>
                {i === slug.length - 1 ? (
                  <span className="text-foreground">{segment}</span>
                ) : (
                  <Link
                    href={`/docs/${slug.slice(0, i + 1).join('/')}`}
                    className="hover:text-foreground transition-colors"
                  >
                    {segment}
                  </Link>
                )}
              </span>
            ))}
          </nav>
          <h1 className="mb-6 text-3xl font-bold">{doc.title}</h1>
          <div className="prose">
            <p>{doc.content}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
