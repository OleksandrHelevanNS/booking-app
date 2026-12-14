import { useEffect, useState, type ReactNode } from 'react'
import { Link, Navigate, NavLink, Route, Routes } from 'react-router-dom'
import { api } from './api'
import { useAuth } from './useAuth'
import type { Role } from './types'
import AuthPage from './pages/AuthPage.tsx'
import AdminDashboardPage from './pages/AdminDashboardPage.tsx'
import PlanesPage from './pages/PlanesPage.tsx'
import TicketsPage from './pages/TicketsPage.tsx'

function HealthBadge() {
  const [status, setStatus] = useState<string>('…')
  useEffect(() => {
    api.health().then((h) => setStatus(h.status)).catch(() => setStatus('DOWN'))
  }, [])
  return <span className={`badge ${status === 'UP' ? 'ok' : 'bad'}`}>API: {status}</span>
}

function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <p className="muted">Loading…</p>
  return user ? children : <Navigate to="/login" replace />
}

function RequireRole({ roles, children }: { roles: Role[]; children: ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <p className="muted">Loading…</p>
  if (!user) return <Navigate to="/login" replace />
  return roles.includes(user.role) ? children : <Navigate to="/tickets" replace />
}

export default function App() {
  const { user, logout, isAdmin } = useAuth()

  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand">✈ Booking</Link>
        {user && (
          <nav>
            <NavLink to="/tickets">Tickets</NavLink>
            <NavLink to="/planes">Planes</NavLink>
          </nav>
        )}
        <div className="spacer" />
        <HealthBadge />
        {user ? (
          <span className="user">
            {user.fullName} {isAdmin && <span className="badge">ADMIN</span>}
            <button className="link" onClick={logout}>Log out</button>
          </span>
        ) : (
          <nav>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Register</NavLink>
          </nav>
        )}
      </header>

      <main>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/tickets" replace /> : <AuthPage mode="login" />} />
          <Route path="/register" element={user ? <Navigate to="/tickets" replace /> : <AuthPage mode="register" />} />
          <Route path="/tickets" element={<RequireAuth><TicketsPage /></RequireAuth>} />
          <Route path="/planes" element={<RequireAuth><PlanesPage /></RequireAuth>} />
          <Route path="/admin-dashboard" element={<RequireRole roles={['ADMIN']}><AdminDashboardPage /></RequireRole>} />
          <Route path="*" element={<Navigate to={user ? '/tickets' : '/login'} replace />} />
        </Routes>
      </main>
    </div>
  )
}
