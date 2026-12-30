import type { ComponentProps } from 'react'
import { Checkbox } from '../../atoms/Checkbox/Checkbox'

type CheckboxFieldProps = ComponentProps<typeof Checkbox> & {
  label: string
}

export function CheckboxField({ label, ...checkboxProps }: CheckboxFieldProps) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-[0.9375rem]/6 text-muted">
      <Checkbox {...checkboxProps} />
      {label}
    </label>
  )
}
