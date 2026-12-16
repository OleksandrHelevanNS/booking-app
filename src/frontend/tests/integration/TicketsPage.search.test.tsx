import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { api } from '../../src/api'
import type { Plane, Ticket } from '../../src/types'
import TicketsPage from '../../src/pages/TicketsPage'

vi.mock('../../src/api', () => ({
  api: {
    listTickets: vi.fn(),
    listPlanes: vi.fn(),
  },
  errorMessage: (error: unknown) => String(error),
}))

vi.mock('../../src/useAuth', () => ({
  useAuth: () => ({ isAdmin: false, user: null }),
}))

const tickets: Ticket[] = [
  {
    id: 1,
    planeId: 1,
    planeModel: 'Boeing 737',
    planeRegistration: 'UR-PSA',
    flightNumber: 'PS101',
    origin: 'Kyiv',
    destination: 'Warsaw',
    departureTime: '2026-12-20T10:30:00',
    seatNumber: '12A',
    passengerName: 'Alex One',
    price: 120,
    ownerEmail: 'alex@example.com',
  },
  {
    id: 2,
    planeId: 1,
    planeModel: 'Boeing 737',
    planeRegistration: 'UR-PSA',
    flightNumber: 'LH202',
    origin: 'Lviv',
    destination: 'Berlin',
    departureTime: '2026-12-21T11:30:00',
    seatNumber: '14B',
    passengerName: 'Alex Two',
    price: 150,
    ownerEmail: 'alex@example.com',
  },
]

const planes: Plane[] = [
  {
    id: 1,
    model: 'Boeing 737',
    registrationNumber: 'UR-PSA',
    capacity: 180,
    airline: 'Example Air',
  },
]

async function renderTicketsPage() {
  vi.mocked(api.listTickets).mockResolvedValue(tickets)
  vi.mocked(api.listPlanes).mockResolvedValue(planes)
  const user = userEvent.setup()
  render(<TicketsPage />)
  await screen.findByText('PS101')
  await screen.findByText('LH202')
  return user
}

describe('TicketsPage search', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  // AC-1: flight-number substring search shows only the matching ticket.
  it('filters ticket rows by flight-number substring', async () => {
    const user = await renderTicketsPage()
    await user.type(screen.getByRole('textbox', { name: 'Search tickets' }), 'PS10')

    expect(screen.getByText('PS101')).toBeTruthy()
    expect(screen.queryByText('LH202')).toBeNull()
    expect(api.listTickets).toHaveBeenCalledTimes(1)
  })

  // AC-2: city search is case-insensitive.
  it('matches a city without regard to letter case', async () => {
    const user = await renderTicketsPage()
    await user.type(screen.getByRole('textbox', { name: 'Search tickets' }), 'berlin')

    expect(screen.getByText('LH202')).toBeTruthy()
    expect(screen.queryByText('PS101')).toBeNull()
  })

  // AC-3: a search with no matching ticket shows the empty-search message.
  it('shows the no-matches message when no ticket matches', async () => {
    const user = await renderTicketsPage()
    await user.type(screen.getByRole('textbox', { name: 'Search tickets' }), 'Paris')

    expect(screen.getByText('No tickets match your search.')).toBeTruthy()
    expect(screen.queryByText('PS101')).toBeNull()
    expect(screen.queryByText('LH202')).toBeNull()
  })

  // AC-4: clearing the search restores every loaded ticket.
  it('restores every ticket when the search is cleared', async () => {
    const user = await renderTicketsPage()
    const search = screen.getByRole('textbox', { name: 'Search tickets' })
    await user.type(search, 'PS10')
    expect(screen.queryByText('LH202')).toBeNull()

    await user.clear(search)

    expect(screen.getByText('PS101')).toBeTruthy()
    expect(screen.getByText('LH202')).toBeTruthy()
  })
})
