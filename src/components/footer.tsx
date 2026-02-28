export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted">
            DevHub — A Next.js reference project for studying App Router patterns.
          </p>
          <div className="flex gap-4 text-sm text-muted">
            <span>Next.js 16</span>
            <span>React 19</span>
            <span>TypeScript</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
