import type { ReactNode } from 'react'

type HeadingProps = {
  children: ReactNode
}

export function Heading({ children }: HeadingProps) {
  return <h1 className="text-[2rem]/12 font-semibold text-light">{children}</h1>
}
