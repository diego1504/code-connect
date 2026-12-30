import { render, screen } from '@testing-library/react'
import { ArrowRightIcon } from './ArrowRightIcon'

describe('ArrowRightIcon', () => {
  it('é decorativo e não altera o nome do botão', () => {
    render(
      <button>
        Login <ArrowRightIcon />
      </button>,
    )

    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })
})
