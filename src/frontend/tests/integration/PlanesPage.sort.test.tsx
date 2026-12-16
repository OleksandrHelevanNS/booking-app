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
    registrationNumber: 'UR-PSB',
    capacity: 150,
    airline: 'Example Air',
  },
  {
    id: 3,
    model: 'Embraer 190',
    registrationNumber: 'UR-PSC',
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

function getColumnValues(columnIndex: number) {
  return within(screen.getByRole('table'))
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getAllByRole('cell')[columnIndex].textContent)
}

async function clickHeader(user: ReturnType<typeof userEvent.setup>, name: string) {
  const header = screen.getByRole('columnheader', { name: new RegExp(`^${name}`) })
  await user.click(within(header).queryByRole('button') ?? header)
}

describe('PlanesPage sorting', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  // AC-1: clicking Capacity sorts the rows by capacity ascending.
  it('sorts planes by capacity ascending on the first click', async () => {
    const user = await renderPlanesPage()
    await clickHeader(user, 'Capacity')

    expect(getColumnValues(2)).toEqual(['100', '150', '180'])
  })

  // AC-2: clicking Capacity again reverses the capacity order.
  it('sorts planes by capacity descending on the second click', async () => {
    const user = await renderPlanesPage()
    await clickHeader(user, 'Capacity')
    expect(getColumnValues(2)).toEqual(['100', '150', '180'])
    await clickHeader(user, 'Capacity')

    expect(getColumnValues(2)).toEqual(['180', '150', '100'])
  })

  // AC-3: clicking Model sorts the rows alphabetically by model.
  it('sorts planes alphabetically by model', async () => {
    const user = await renderPlanesPage()
    await clickHeader(user, 'Model')

    expect(getColumnValues(0)).toEqual(['Airbus A320', 'Boeing 737', 'Embraer 190'])
  })

  // AC-4: only the sorted column shows the correct direction arrow.
  it('shows the sort arrow only on the active column', async () => {
    const user = await renderPlanesPage()
    await clickHeader(user, 'Capacity')

    const headers = screen.getAllByRole('columnheader')
    expect(within(headers[2]).getByText('▲')).toBeInTheDocument()
    expect(headers.filter((header) => header.textContent?.includes('▲'))).toHaveLength(1)

    await clickHeader(user, 'Capacity')
    expect(within(headers[2]).getByText('▼')).toBeInTheDocument()
    expect(headers.filter((header) => header.textContent?.includes('▼'))).toHaveLength(1)

    await clickHeader(user, 'Model')
    expect(within(headers[0]).getByText('▲')).toBeInTheDocument()
    expect(headers[1].textContent).not.toMatch(/[▲▼]/)
    expect(headers[2].textContent).not.toMatch(/[▲▼]/)
    expect(headers[3].textContent).not.toMatch(/[▲▼]/)
  })
})
