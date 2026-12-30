import type { ReactNode } from 'react'

type DividerProps = {
  children: ReactNode
}

export function Divider({ children }: DividerProps) {
  return (
    <div className="flex items-center gap-4 text-[0.9375rem]/6 text-light before:h-px before:flex-1 before:bg-muted after:h-px after:flex-1 after:bg-muted">
      {children}
    </div>
  )
}
