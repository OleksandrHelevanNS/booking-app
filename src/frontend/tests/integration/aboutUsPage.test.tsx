import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../../src/auth.tsx'
import App from '../../src/App.tsx'

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
})

// /add-page: a public anonymous session sees the About Us page
it('About Us page > is public to an anonymous session', async () => {
  vi.stubGlobal('fetch', vi.fn(async (input: string | URL | Request) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
    const body = url === '/api/health'
      ? { status: 'UP', database: 'UP', timestamp: '2026-12-14T10:15:54Z' }
      : {}

    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }))

  render(
    <MemoryRouter initialEntries={['/about-us']}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  )

  expect(await screen.findByTestId('about-us-page')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'About Us' })).toBeInTheDocument()
})
