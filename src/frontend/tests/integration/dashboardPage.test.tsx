import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import App from '../../src/App.tsx'
import { AuthProvider } from '../../src/auth.tsx'
import type { Role } from '../../src/types'

function stubSession(role?: Role) {
  vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input)
    if (url === '/api/auth/me') {
      return new Response(JSON.stringify({
        id: 1,
        email: role === 'ADMIN' ? 'admin@example.com' : 'user@example.com',
        fullName: role === 'ADMIN' ? 'Admin User' : 'Regular User',
        role,
      }), { status: 200, headers: { 'Content-Type': 'application/json' } })
    }
    if (url === '/api/health') {
      return new Response(JSON.stringify({
        status: 'UP',
        database: 'UP',
        timestamp: '2026-12-01T22:00:00Z',
      }), { status: 200, headers: { 'Content-Type': 'application/json' } })
    }
    return new Response(null, { status: 404 })
  }))
}

function renderDashboard() {
  return render(
    <MemoryRouter initialEntries={['/dashboard']}>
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

describe('Dashboard page', () => {
  // /add-page: ADMIN session sees the dashboard page.
  it('shows the Dashboard page to an ADMIN session', async () => {
    localStorage.setItem('booking.token', 'admin-token')
    stubSession('ADMIN')

    renderDashboard()

    expect(await screen.findByTestId('dashboard-page')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
  })

  // /add-page: anonymous session is redirected to login and cannot see the dashboard.
  it('redirects an anonymous session to login', async () => {
    stubSession()

    renderDashboard()

    expect(await screen.findByRole('heading', { name: 'Log in' })).toBeInTheDocument()
    expect(screen.queryByTestId('dashboard-page')).not.toBeInTheDocument()
  })

  // /add-page: USER session is redirected to tickets and cannot see the dashboard.
  it('redirects a USER session to tickets', async () => {
    localStorage.setItem('booking.token', 'user-token')
    stubSession('USER')

    renderDashboard()

    expect(await screen.findByRole('heading', { name: 'My tickets' })).toBeInTheDocument()
    expect(screen.queryByTestId('dashboard-page')).not.toBeInTheDocument()
  })
})
