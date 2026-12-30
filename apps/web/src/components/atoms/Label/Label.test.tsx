import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Label } from './Label'

describe('Label', () => {
  it('foca o campo associado ao ser clicado', async () => {
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <input id="email" />
      </>,
    )

    await userEvent.click(screen.getByText('Email'))

    expect(screen.getByLabelText('Email')).toHaveFocus()
  })
})
