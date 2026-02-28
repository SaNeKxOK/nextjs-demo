export default function Loading() {
  return (
    <div className="mx-auto flex max-w-5xl items-center justify-center px-4 py-24">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary" />
        <p className="text-sm text-muted">Loading...</p>
      </div>
    </div>
  )
}
