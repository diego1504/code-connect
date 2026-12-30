import type { ComponentProps } from 'react'

type CheckboxProps = Omit<ComponentProps<'input'>, 'className' | 'type'>

export function Checkbox(props: CheckboxProps) {
  return (
    <span className="relative inline-flex size-6 shrink-0">
      <input
        type="checkbox"
        className="peer size-6 cursor-pointer appearance-none rounded border-2 border-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        {...props}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="pointer-events-none absolute inset-0 hidden text-accent peer-checked:block"
      >
        <path d="M6.5 12.5l3.5 4 7.5-9" />
      </svg>
    </span>
  )
}
