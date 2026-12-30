import type { ComponentProps } from 'react'

type LabelProps = Omit<ComponentProps<'label'>, 'className'>

export function Label(props: LabelProps) {
  return <label className="text-lg/6 text-light" {...props} />
}
