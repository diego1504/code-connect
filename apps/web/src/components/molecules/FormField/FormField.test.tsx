import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormField } from './FormField'

describe('FormField', () => {
  it('associa o rótulo ao campo', async () => {
    render(<FormField label="Senha" type="password" />)

    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')

    expect(screen.getByLabelText('Senha')).toHaveValue('segredo')
    expect(screen.getByLabelText('Senha')).toBeValid()
  })

  it('associa a mensagem de erro ao campo', () => {
    render(<FormField label="Senha" error="Informe sua senha." />)

    expect(screen.getByLabelText('Senha')).toBeInvalid()
    expect(screen.getByLabelText('Senha')).toHaveAccessibleDescription('Informe sua senha.')
  })
})
