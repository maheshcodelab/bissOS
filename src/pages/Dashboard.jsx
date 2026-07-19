import { Building2, LockKeyhole, Moon, ShieldCheck, Smartphone, UserCog } from 'lucide-react'
import { useAuth } from '../state/useAuth.js'

const foundationCards = [
  {
    title: 'Authentication',
    description: 'Login, register, recovery, and protected app routes are ready.',
    icon: LockKeyhole,
  },
  {
    title: 'Roles',
    description: 'Owner and staff sessions are separated for future permissions.',
    icon: UserCog,
  },
  {
    title: 'Business Profile',
    description: 'Business name, GST, address, phone, and logo setup are included.',
    icon: Building2,
  },
  {
    title: 'Responsive Layout',
    description: 'Mobile navigation, desktop sidebar, and adaptive content regions are in place.',
    icon: Smartphone,
  },
]

export function Dashboard() {
  const { business, user } = useAuth()

  return (
    <main className="page-content">
      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Foundation dashboard</p>
          <h1>{business?.name ? `Welcome to ${business.name}` : 'Complete your business setup'}</h1>
          <p>
            BusinessOS is ready for small stores including kirana, clothing, footwear,
            electronics, and general retail operations.
          </p>
        </div>
        <div className="role-badge">
          <ShieldCheck size={18} />
          <span>{user?.role === 'owner' ? 'Owner access' : 'Staff access'}</span>
        </div>
      </section>

      <section className="status-grid">
        <div className="status-card">
          <span>Access role</span>
          <strong>{user?.role}</strong>
        </div>
        <div className="status-card">
          <span>Business profile</span>
          <strong>{business ? 'Configured' : 'Pending'}</strong>
        </div>
        <div className="status-card">
          <span>Theme support</span>
          <strong>Light and dark</strong>
        </div>
      </section>

      <section className="card-grid">
        {foundationCards.map((card) => (
          <article className="feature-card" key={card.title}>
            <div className="feature-icon">
              <card.icon size={22} />
            </div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
        <article className="feature-card muted-card">
          <div className="feature-icon">
            <Moon size={22} />
          </div>
          <h3>Business modules</h3>
          <p>Inventory, billing, CRM, reports, and other modules are intentionally not built yet.</p>
        </article>
      </section>
    </main>
  )
}
