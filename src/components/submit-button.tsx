'use client'

import { useFormStatus } from 'react-dom'

interface SubmitButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'danger'
  className?: string
}

export function SubmitButton({ children, variant = 'primary', className }: SubmitButtonProps) {
  const { pending } = useFormStatus()

  const baseClasses = 'rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
  const variantClasses = variant === 'danger'
    ? 'bg-danger text-white hover:bg-red-700'
    : 'bg-primary text-white hover:bg-primary-hover'

  return (
    <button
      type="submit"
      disabled={pending}
      className={`${baseClasses} ${variantClasses} ${className ?? ''}`}
    >
      {pending ? (
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          Saving...
        </span>
      ) : (
        children
      )}
    </button>
  )
}
