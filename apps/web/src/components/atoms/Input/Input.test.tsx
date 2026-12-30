import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from './Input'

describe('Input', () => {
  it('recebe o texto digitado', async () => {
    render(<Input aria-label="Usuário" />)

    await userEvent.type(screen.getByRole('textbox', { name: 'Usuário' }), 'maria')

    expect(screen.getByRole('textbox', { name: 'Usuário' })).toHaveValue('maria')
  })
})
