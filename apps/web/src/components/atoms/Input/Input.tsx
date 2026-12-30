import type { ComponentProps } from 'react'

type InputProps = Omit<ComponentProps<'input'>, 'className'>

export function Input(props: InputProps) {
  return (
    <input
      className="w-full rounded bg-muted px-4 py-2 text-base/6 text-surface placeholder:text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-invalid:ring-2 aria-invalid:ring-danger"
      {...props}
    />
  )
}
