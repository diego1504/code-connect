import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialLogin } from './SocialLogin'

describe('SocialLogin', () => {
  it('avisa qual conta foi escolhida', async () => {
    const onGithubClick = vi.fn()
    const onGmailClick = vi.fn()
    render(
      <SocialLogin
        dividerText="ou entre com outras contas"
        onGithubClick={onGithubClick}
        onGmailClick={onGmailClick}
      />,
    )
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Github' }))
    expect(onGithubClick).toHaveBeenCalledOnce()
    expect(onGmailClick).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: 'Gmail' }))
    expect(onGmailClick).toHaveBeenCalledOnce()
  })
})
