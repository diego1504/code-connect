import type { ReactNode } from 'react'

type HeadingProps = {
  children: ReactNode
}

export function Heading({ children }: HeadingProps) {
  return <h1 className="text-[1.625rem]/normal lg:text-[1.9375rem]/normal font-semibold text-light">{children}</h1>
}
