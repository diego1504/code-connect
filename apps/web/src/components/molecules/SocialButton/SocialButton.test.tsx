import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SocialButton } from './SocialButton'

describe('SocialButton', () => {
  it('é identificado pelo nome da conta e responde ao clique', async () => {
    const onClick = vi.fn()
    render(<SocialButton icon="/github.svg" label="Github" onClick={onClick} />)

    await userEvent.click(screen.getByRole('button', { name: 'Github' }))

    expect(onClick).toHaveBeenCalledOnce()
  })
})
