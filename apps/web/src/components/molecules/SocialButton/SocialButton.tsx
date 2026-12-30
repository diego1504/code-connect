import type { ComponentProps } from 'react'

type SocialButtonProps = Omit<ComponentProps<'button'>, 'className' | 'children' | 'type'> & {
  icon: string
  label: string
}

export function SocialButton({ icon, label, ...props }: SocialButtonProps) {
  return (
    <button
      type="button"
      className="flex cursor-pointer flex-col items-center gap-1 rounded text-xs/5 text-light hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      {...props}
    >
      <span className="flex h-8 items-center">
        <img src={icon} alt="" />
      </span>
      {label}
    </button>
  )
}
