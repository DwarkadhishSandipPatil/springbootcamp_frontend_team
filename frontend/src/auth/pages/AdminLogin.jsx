
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/auth.css'

function AdminLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password.trim()) {
      setError('Please enter your admin email and password.')
      return
    }

    // Demo-only admin login.
    // Replace this with secure backend authentication later.
    const adminUser = {
      email,
      role: 'ADMIN',
    }

    localStorage.setItem('demoUser', JSON.stringify(adminUser))

    navigate('/admin-dashboard')
  }

  return (
    <div className="student-login-container admin-login-container">
      <div className="student-login-heading">
        <div className="login-icon">🛡️</div>
        <h1>Admin Login</h1>
        <p>Sign in to manage the Student Placement Portal.</p>
      </div>

      <form className="student-login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="adminEmail">Admin Email</label>
          <input
            id="adminEmail"
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="adminPassword">Password</label>

          <div className="password-input-wrapper">
            <input
              id="adminPassword"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="student-submit-button admin-submit-button">
          Sign In as Admin
        </button>

        <p className="student-register-link">
          <Link to="/login">Back to Login Selection</Link>
        </p>
      </form>
    </div>
  )
}

export default AdminLogin
