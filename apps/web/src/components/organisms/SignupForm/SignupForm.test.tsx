import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SignupForm } from './SignupForm'

function renderForm() {
  const onSubmit = vi.fn()
  render(<SignupForm onSubmit={onSubmit} />)
  return onSubmit
}

describe('SignupForm', () => {
  it('entrega os dados preenchidos', async () => {
    const onSubmit = renderForm()

    await userEvent.type(screen.getByLabelText('Nome'), ' Maria Silva ')
    await userEvent.type(screen.getByLabelText('Email'), 'maria@exemplo.com')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByLabelText('Lembrar-me'))
    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
      name: 'Maria Silva',
      email: 'maria@exemplo.com',
      password: 'segredo',
      remember: true,
    })
  })

  it('aponta os campos vazios, foca o primeiro e não envia', async () => {
    const onSubmit = renderForm()

    await userEvent.click(screen.getByRole('button', { name: 'Cadastrar' }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Nome')).toHaveAccessibleDescription('Informe seu nome.')
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Informe seu email.')
    expect(screen.getByLabelText('Senha')).toHaveAccessibleDescription('Informe sua senha.')
    expect(screen.getByLabelText('Nome')).toHaveFocus()
  })

  it('recusa um email inválido e limpa o erro ao digitar', async () => {
    const onSubmit = renderForm()

    await userEvent.type(screen.getByLabelText('Nome'), 'Maria')
    await userEvent.type(screen.getByLabelText('Email'), 'maria')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo{Enter}')

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Informe um email válido.')
    expect(screen.getByLabelText('Email')).toHaveFocus()

    await userEvent.keyboard('@')
    expect(screen.queryByText('Informe um email válido.')).not.toBeInTheDocument()
  })
})
