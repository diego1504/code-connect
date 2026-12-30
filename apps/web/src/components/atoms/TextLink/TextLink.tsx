import type { ComponentProps } from 'react'
import { Link } from 'react-router'

const variants = {
  underline: 'text-[0.9375rem]/6 text-light underline',
  accent: 'text-lg/6 text-accent hover:underline',
}

type TextLinkProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  variant?: keyof typeof variants
}

export function TextLink({ variant = 'underline', ...props }: TextLinkProps) {
  return (
    <Link
      className={`inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variants[variant]}`}
      {...props}
    />
  )
}
