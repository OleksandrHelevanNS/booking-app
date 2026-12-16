import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { api } from '../../src/api'
import type { Plane } from '../../src/types'
import PlanesPage from '../../src/pages/PlanesPage'

vi.mock('../../src/api', () => ({
  api: {
    listPlanes: vi.fn(),
  },
  errorMessage: (error: unknown) => String(error),
}))

vi.mock('../../src/useAuth', () => ({
  useAuth: () => ({ isAdmin: false, user: null }),
}))

const planes: Plane[] = [
  {
    id: 1,
    model: 'Boeing 737',
    registrationNumber: 'UR-PSA',
    capacity: 180,
    airline: 'Example Air',
  },
  {
    id: 2,
    model: 'Airbus A320',
    registrationNumber: 'UR-AAB',
    capacity: 150,
    airline: 'Example Air',
  },
  {
    id: 3,
    model: 'Embraer 190',
    registrationNumber: 'UR-EWR',
    capacity: 100,
    airline: 'Example Air',
  },
]

async function renderPlanesPage() {
  vi.mocked(api.listPlanes).mockResolvedValue(planes)
  const user = userEvent.setup()
  render(<PlanesPage />)
  await screen.findByText('Boeing 737')
  return user
}

function modelOrder() {
  return screen
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getAllByRole('cell')[0].textContent)
}

function capacityOrder() {
  return screen
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getAllByRole('cell')[2].textContent)
}

describe('PlanesPage sorting', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  // AC-1: clicking Capacity first orders the planes from lowest to highest capacity.
  it('sorts capacity ascending on the first Capacity-header click', async () => {
    const user = await renderPlanesPage()

    await user.click(screen.getByRole('columnheader', { name: /Capacity/ }))

    expect(modelOrder()).toEqual(['Embraer 190', 'Airbus A320', 'Boeing 737'])
  })

  // AC-2: clicking Capacity again reverses the capacity sort.
  it('sorts capacity descending on the second Capacity-header click', async () => {
    const user = await renderPlanesPage()
    const capacityHeader = screen.getByRole('columnheader', { name: /Capacity/ })
    await user.click(capacityHeader)

    await user.click(screen.getByRole('columnheader', { name: /Capacity/ }))

    expect(modelOrder()).toEqual(['Boeing 737', 'Airbus A320', 'Embraer 190'])
    expect(capacityOrder()).toEqual(['180', '150', '100'])
  })

  // AC-3: clicking Model alphabetizes the plane rows.
  it('sorts planes alphabetically by model', async () => {
    const user = await renderPlanesPage()

    await user.click(screen.getByRole('columnheader', { name: /Model/ }))

    expect(modelOrder()).toEqual(['Airbus A320', 'Boeing 737', 'Embraer 190'])
  })

  // AC-4: only the active sorted header shows the matching direction arrow.
  it('shows an ascending arrow on the active header and no arrows on other headers', async () => {
    const user = await renderPlanesPage()

    await user.click(screen.getByRole('columnheader', { name: /Capacity/ }))

    expect(screen.getByRole('columnheader', { name: /Capacity.*▲/ }).textContent).toContain('▲')
    const modelHeader = screen.getByRole('columnheader', { name: /^Model/ })
    expect(modelHeader.textContent).not.toContain('▲')
    expect(modelHeader.textContent).not.toContain('▼')

    await user.click(screen.getByRole('columnheader', { name: /Capacity/ }))

    expect(screen.getByRole('columnheader', { name: /Capacity.*▼/ }).textContent).toContain('▼')
    expect(modelHeader.textContent).not.toContain('▲')
    expect(modelHeader.textContent).not.toContain('▼')
  })
})
