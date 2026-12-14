import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { MemoryRouter } from 'react-router-dom'
import App from '../../src/App.tsx'
import { AuthProvider } from '../../src/auth.tsx'

const route = '/admin-dashboard'
const testToken = 'test-token'

function renderAtDashboard(role?: 'USER' | 'ADMIN') {
  if (role) localStorage.setItem('booking.token', testToken)

  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL) => {
      const path = new URL(String(input), window.location.origin).pathname
      let body: unknown

      if (path === '/api/auth/me') {
        body = { id: 1, email: 'admin@example.com', fullName: 'Test Admin', role }
      } else if (path === '/api/health') {
        body = { status: 'UP', database: 'UP', timestamp: '2026-12-14T00:00:00Z' }
      } else {
        body = []
      }

      return {
        ok: true,
        status: 200,
        json: async () => body,
      } as Response
    }),
  )

  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  )
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
})

describe('Admin dashboard route', () => {
  // /add-page: confirms an ADMIN session can open and see the dashboard page.
  it('allows an ADMIN session to see the dashboard page', async () => {
    renderAtDashboard('ADMIN')

    expect(await screen.findByTestId('admin-dashboard-page')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Admin Dashboard' })).toBeInTheDocument()
  })

  // /add-page: confirms an anonymous session is redirected to login, not the dashboard.
  it('redirects an anonymous session to login', async () => {
    renderAtDashboard()

    expect(await screen.findByRole('heading', { name: 'Log in' })).toBeInTheDocument()
    expect(screen.queryByTestId('admin-dashboard-page')).not.toBeInTheDocument()
  })

  // /add-page: confirms a USER session is redirected to tickets, not the dashboard.
  it('redirects a USER session to tickets', async () => {
    renderAtDashboard('USER')

    expect(await screen.findByRole('heading', { name: 'My tickets' })).toBeInTheDocument()
    expect(screen.queryByTestId('admin-dashboard-page')).not.toBeInTheDocument()
  })
})
