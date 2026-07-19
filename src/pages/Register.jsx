import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Mail, UserRound } from 'lucide-react'
import { useAuth } from '../state/useAuth.js'

export function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'owner',
  })
  const { isAuthenticated, register } = useAuth()
  const navigate = useNavigate()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    register(form)
    navigate('/business-setup', { replace: true })
  }

  return (
    <div className="auth-card">
      <div className="form-heading">
        <p className="eyebrow">Create workspace</p>
        <h2>Register your business</h2>
        <p>Set up secure access first. Business details come next.</p>
      </div>
      <form className="stacked-form" onSubmit={handleSubmit}>
        <label>
          Full name
          <span className="input-wrap">
            <UserRound size={18} />
            <input
              type="text"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Amit Sharma"
              required
            />
          </span>
        </label>
        <label>
          Email address
          <span className="input-wrap">
            <Mail size={18} />
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="owner@store.com"
              required
            />
          </span>
        </label>
        <label>
          Password
          <span className="input-wrap">
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              placeholder="Minimum 8 characters"
              minLength={8}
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
        <button className="primary-button" type="submit">
          Register
        </button>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}
