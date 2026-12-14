import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../src/App.tsx'
import { AuthProvider } from '../../src/auth.tsx'

const ROUTE = '/locations'

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}

function renderAt(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('Locations page', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn((input: RequestInfo | URL) => {
        const url = String(input)
        if (url.endsWith('/api/health')) {
          return Promise.resolve(
            jsonResponse({ status: 'UP', database: 'UP', timestamp: '2026-12-14T10:00:00' }),
          )
        }
        return Promise.resolve(new Response(null, { status: 404 }))
      }),
    )
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
    vi.unstubAllGlobals()
  })

  // /add-page: an anonymous session sees the public Locations page at /locations
  it('shows the page to an anonymous session', async () => {
    renderAt(ROUTE)

    expect(await screen.findByTestId('locations-page')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Locations' })).toBeInTheDocument()
  })
})
