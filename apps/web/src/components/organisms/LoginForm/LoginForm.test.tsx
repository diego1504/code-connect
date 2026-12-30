import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { LoginForm } from './LoginForm'

function renderForm() {
  const onSubmit = vi.fn()
  render(
    <MemoryRouter>
      <LoginForm onSubmit={onSubmit} />
    </MemoryRouter>,
  )
  return onSubmit
}

describe('LoginForm', () => {
  it('entrega os dados preenchidos', async () => {
    const onSubmit = renderForm()

    await userEvent.type(screen.getByLabelText('Email ou usuário'), ' maria ')
    await userEvent.type(screen.getByLabelText('Senha'), 'segredo')
    await userEvent.click(screen.getByLabelText('Lembrar-me'))
    await userEvent.click(screen.getByRole('button', { name: 'Login' }))

    expect(onSubmit).toHaveBeenCalledExactlyOnceWith({
      identifier: 'maria',
      password: 'segredo',
      remember: true,
    })
  })

  it('aponta os campos vazios, foca o primeiro e não envia', async () => {
    const onSubmit = renderForm()

    await userEvent.click(screen.getByRole('button', { name: 'Login' }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Email ou usuário')).toHaveAccessibleDescription(
      'Informe seu email ou usuário.',
    )
    expect(screen.getByLabelText('Senha')).toHaveAccessibleDescription('Informe sua senha.')
    expect(screen.getByLabelText('Email ou usuário')).toHaveFocus()
  })

  it('foca a senha quando só ela está vazia e limpa o erro ao digitar', async () => {
    const onSubmit = renderForm()

    await userEvent.type(screen.getByLabelText('Email ou usuário'), 'maria{Enter}')

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Senha')).toHaveFocus()

    await userEvent.keyboard('s')
    expect(screen.queryByText('Informe sua senha.')).not.toBeInTheDocument()
  })
})
