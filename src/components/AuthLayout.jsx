import { Outlet } from 'react-router-dom'
import { BarChart3, PackageCheck, ShieldCheck, Store } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle.jsx'

export function AuthLayout() {
  return (
    <main className="auth-shell">
      <section className="auth-brand-panel">
        <div className="brand-lockup">
          <div className="brand-mark">
            <Store size={24} />
          </div>
          <span>BusinessOS</span>
        </div>
        <div className="auth-copy">
          <p className="eyebrow">Small business command center</p>
          <h1>Run your store with a clean, secure operating layer.</h1>
          <p>
            Start with owner and staff access, business identity, protected pages, and a
            responsive dashboard foundation.
          </p>
        </div>
        <div className="auth-feature-grid" aria-label="BusinessOS foundations">
          <div>
            <ShieldCheck size={20} />
            <span>Role-aware access</span>
          </div>
          <div>
            <PackageCheck size={20} />
            <span>Business profile</span>
          </div>
          <div>
            <BarChart3 size={20} />
            <span>Dashboard-ready</span>
          </div>
        </div>
      </section>
      <section className="auth-form-panel">
        <div className="auth-theme-row">
          <ThemeToggle />
        </div>
        <Outlet />
      </section>
    </main>
  )
}
