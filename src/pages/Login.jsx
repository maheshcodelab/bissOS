import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LockKeyhole, Mail } from 'lucide-react'
import { useAuth } from '../state/useAuth.js'

export function Login() {
  const [form, setForm] = useState({ email: 'owner@businessos.in', password: 'password', role: 'owner' })
  const { isAuthenticated, login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    login(form)
    navigate(location.state?.from?.pathname ?? '/dashboard', { replace: true })
  }

  return (
    <div className="auth-card">
      <div className="form-heading">
        <p className="eyebrow">Welcome back</p>
        <h2>Login to BusinessOS</h2>
        <p>Use owner or staff access to enter your protected workspace.</p>
      </div>
      <form className="stacked-form" onSubmit={handleSubmit}>
        <label>
          Email address
          <span className="input-wrap">
            <Mail size={18} />
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
            />
          </span>
        </label>
        <label>
          Password
          <span className="input-wrap">
            <LockKeyhole size={18} />
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
            />
          </span>
        </label>
        <div className="segmented-control" aria-label="Role">
          {['owner', 'staff'].map((role) => (
            <button
              key={role}
              type="button"
              className={form.role === role ? 'is-active' : ''}
              onClick={() => setForm({ ...form, role })}
            >
              {role}
            </button>
          ))}
        </div>
        <div className="form-row">
          <label className="checkbox-label">
            <input type="checkbox" defaultChecked />
            Keep me signed in
          </label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <button className="primary-button" type="submit">
          Login
        </button>
      </form>
      <p className="auth-switch">
        New to BusinessOS? <Link to="/register">Create an account</Link>
      </p>
    </div>
  )
}
