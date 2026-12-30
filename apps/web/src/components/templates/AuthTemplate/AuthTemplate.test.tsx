import { render, screen } from '@testing-library/react'
import { AuthTemplate } from './AuthTemplate'

describe('AuthTemplate', () => {
  it('mostra banner, título, conteúdo, redes sociais e rodapé', () => {
    render(
      <AuthTemplate
        banner={{ desktop: '/desktop.png', mobile: '/mobile.png', alt: 'Pessoa programando' }}
        title="Cadastro"
        subtitle="Olá! Preencha seus dados."
        social={<p>ou entre com outras contas</p>}
        footer={<p>Já tem conta?</p>}
      >
        <form aria-label="Formulário de cadastro" />
      </AuthTemplate>,
    )

    expect(screen.getByRole('img', { name: 'Pessoa programando' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Cadastro' })).toBeInTheDocument()
    expect(screen.getByText('Olá! Preencha seus dados.')).toBeInTheDocument()
    expect(screen.getByRole('form', { name: 'Formulário de cadastro' })).toBeInTheDocument()
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
    expect(screen.getByText('Já tem conta?')).toBeInTheDocument()
  })
})
