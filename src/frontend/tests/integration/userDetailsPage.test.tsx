import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../../src/App.tsx'
import { AuthProvider } from '../../src/auth.tsx'
import type { Role } from '../../src/types'

const route = '/user-details-page'
const testId = 'user-details-page-page'

function renderUserDetailsPage(role: Role | null) {
  if (role) localStorage.setItem('booking.token', 'test-token')

  vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL) => {
    const path = String(input)
    let payload: unknown

    if (path === '/api/auth/me') {
      payload = { id: 1, email: 'admin@example.com', fullName: 'Test User', role }
    } else if (path === '/api/health') {
      payload = { status: 'UP', database: 'UP', timestamp: '2026-12-24T00:00:00Z' }
    } else if (path === '/api/tickets' || path === '/api/planes') {
      payload = []
    } else {
      return new Response(null, { status: 404 })
    }

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }))

  render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  )
}

afterEach(() => {
  localStorage.clear()
  vi.unstubAllGlobals()
})

describe('UserDetailsPage route', () => {
  // /add-page: an ADMIN session can open the page and sees its expected heading.
  it('renders the page for an ADMIN session', async () => {
    renderUserDetailsPage('ADMIN')

    expect(await screen.findByTestId(testId)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'User Details Page' })).toBeInTheDocument()
  })

  // /add-page: an anonymous session is redirected to login instead of seeing the page.
  it('redirects an anonymous session to login', async () => {
    renderUserDetailsPage(null)

    expect(await screen.findByRole('heading', { name: 'Log in' })).toBeInTheDocument()
    expect(screen.queryByTestId(testId)).not.toBeInTheDocument()
  })

  // /add-page: a USER session is redirected to tickets instead of seeing this ADMIN-only page.
  it('redirects a USER session to tickets', async () => {
    renderUserDetailsPage('USER')

    expect(await screen.findByRole('heading', { name: 'My tickets' })).toBeInTheDocument()
    expect(screen.queryByTestId(testId)).not.toBeInTheDocument()
  })
})
