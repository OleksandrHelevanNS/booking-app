import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AuthPage from '../../src/pages/AuthPage'

vi.mock('../../src/useAuth', () => ({
  useAuth: () => ({
    login: vi.fn(),
    register: vi.fn(),
  }),
}))

async function renderAuthPage(mode: 'login' | 'register') {
  const user = userEvent.setup()
  render(
    <MemoryRouter>
      <AuthPage mode={mode} />
    </MemoryRouter>,
  )
  return user
}

describe('AuthPage password visibility', () => {
  // AC-1: the login password stays masked after typing and has a show control.
  it('keeps the login password masked and offers a show control', async () => {
    const user = await renderAuthPage('login')
    const password = screen.getByLabelText('Password', { exact: false })
    await user.type(password, 'secret123')

    expect(password).toHaveAttribute('type', 'password')
    expect(password).toHaveValue('secret123')
    expect(screen.getByRole('button', { name: 'Show password' })).toBeInTheDocument()
  })

  // AC-2: showing the login password changes its type and the control label.
  it('shows the login password and changes the control to hide', async () => {
    const user = await renderAuthPage('login')
    const password = screen.getByLabelText('Password', { exact: false })
    await user.type(password, 'secret123')
    const toggle = screen.getByRole('button', { name: 'Show password' })

    await user.click(toggle)

    expect(password).toHaveAttribute('type', 'text')
    expect(screen.getByRole('button', { name: 'Hide password' })).toHaveAttribute('type', 'button')
  })

  // AC-3: hiding a revealed password masks it again and restores the show label.
  it('masks the login password again when hide is clicked', async () => {
    const user = await renderAuthPage('login')
    const password = screen.getByLabelText('Password', { exact: false })
    await user.type(password, 'secret123')
    await user.click(screen.getByRole('button', { name: 'Show password' }))

    await user.click(screen.getByRole('button', { name: 'Hide password' }))

    expect(password).toHaveAttribute('type', 'password')
    expect(screen.getByRole('button', { name: 'Show password' })).toBeInTheDocument()
  })

  // AC-4: the register form can reveal its password as plain text.
  it('shows the register password when show is clicked', async () => {
    const user = await renderAuthPage('register')
    const password = screen.getByLabelText('Password', { exact: false })
    await user.type(password, 'secret123')

    await user.click(screen.getByRole('button', { name: 'Show password' }))

    expect(password).toHaveAttribute('type', 'text')
  })
})
