import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Building2,
  ChevronDown,
  Home,
  LogOut,
  Menu,
  Settings,
  Store,
  UserRound,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../state/useAuth.js'
import { ThemeToggle } from './ThemeToggle.jsx'

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: Home },
  { label: 'Business Profile', to: '/business-setup', icon: Building2 },
]

export function AppLayout() {
  const [isMobileNavOpen, setMobileNavOpen] = useState(false)
  const { business, logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${isMobileNavOpen ? 'is-open' : ''}`}>
        <div className="brand-lockup sidebar-brand">
          <div className="brand-mark">
            <Store size={22} />
          </div>
          <span>BusinessOS</span>
        </div>
        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setMobileNavOpen(false)}>
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="business-chip">
            <div className="business-logo">{business?.logo ? <img src={business.logo} alt="" /> : 'B'}</div>
            <div>
              <strong>{business?.name ?? 'Setup pending'}</strong>
              <span>{user?.role === 'owner' ? 'Owner workspace' : 'Staff workspace'}</span>
            </div>
          </div>
          <button className="ghost-button" type="button" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            type="button"
            onClick={() => setMobileNavOpen((open) => !open)}
            aria-label="Open navigation"
          >
            <Menu size={20} />
          </button>
          <div>
            <p className="eyebrow">Workspace</p>
            <h2>{business?.name ?? 'Business setup'}</h2>
          </div>
          <div className="topbar-actions">
            <ThemeToggle />
            <button className="profile-button" type="button" aria-label="Account menu">
              <UserRound size={18} />
              <span>{user?.name}</span>
              <ChevronDown size={16} />
            </button>
            <button className="icon-button" type="button" aria-label="Settings">
              <Settings size={18} />
            </button>
          </div>
        </header>
        <Outlet />
      </div>
    </div>
  )
}
