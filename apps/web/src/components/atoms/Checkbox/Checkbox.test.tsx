import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('alterna entre marcado e desmarcado', async () => {
    render(<Checkbox aria-label="Aceito" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Aceito' })

    await userEvent.click(checkbox)
    expect(checkbox).toBeChecked()

    await userEvent.click(checkbox)
    expect(checkbox).not.toBeChecked()
  })
})
