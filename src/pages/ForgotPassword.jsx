import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MailCheck } from 'lucide-react'

export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [isSent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="auth-card">
      <div className="form-heading">
        <p className="eyebrow">Account recovery</p>
        <h2>Reset your password</h2>
        <p>Enter your registered email and we will prepare a password reset link.</p>
      </div>
      {isSent ? (
        <div className="success-state">
          <MailCheck size={34} />
          <h3>Reset link prepared</h3>
          <p>Password recovery is ready for backend email integration.</p>
          <Link className="primary-button" to="/login">
            Back to login
          </Link>
        </div>
      ) : (
        <form className="stacked-form" onSubmit={handleSubmit}>
          <label>
            Email address
            <span className="input-wrap">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="owner@store.com"
                required
              />
            </span>
          </label>
          <button className="primary-button" type="submit">
            Send reset link
          </button>
        </form>
      )}
      <p className="auth-switch">
        Remembered it? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}
