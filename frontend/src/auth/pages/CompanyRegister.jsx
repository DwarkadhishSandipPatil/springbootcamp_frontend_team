
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/auth.css'

function CompanyRegister() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    companyName: '',
    recruiterName: '',
    email: '',
    phone: '',
    industry: '',
    website: '',
    password: '',
    confirmPassword: '',
  })

  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const {
      companyName,
      recruiterName,
      email,
      phone,
      industry,
      password,
      confirmPassword,
    } = formData

    if (
      !companyName.trim() ||
      !recruiterName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !industry.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError('Please fill in all required fields.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (!/^\d{10}$/.test(phone)) {
      setError('Enter a valid 10-digit phone number.')
      return
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    const companies = JSON.parse(
      localStorage.getItem('demoCompanies') || '[]'
    )

    const alreadyRegistered = companies.some(
      (company) => company.email.toLowerCase() === email.toLowerCase()
    )

    if (alreadyRegistered) {
      setError('This company email is already registered.')
      return
    }

    const newCompany = {
      id: Date.now(),
      companyName,
      recruiterName,
      email,
      phone,
      industry,
      website: formData.website,
      createdAt: new Date().toISOString(),
    }

    companies.push(newCompany)

    localStorage.setItem('demoCompanies', JSON.stringify(companies))

    alert('Company registration completed successfully!')

    navigate('/login/company')
  }

  return (
    <div className="student-login-container company-register-container">
      <div className="student-login-heading">
        <div className="login-icon">🏢</div>
        <h1>Company Registration</h1>
        <p>Create your company account to connect with students.</p>
      </div>

      <form className="company-register-form" onSubmit={handleSubmit}>
        <div className="register-form-grid">
          <div className="form-group">
            <label htmlFor="companyName">Company Name *</label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              placeholder="Enter company name"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="recruiterName">Recruiter Name *</label>
            <input
              id="recruiterName"
              name="recruiterName"
              type="text"
              placeholder="Enter recruiter name"
              value={formData.recruiterName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Official Email *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="company@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="10-digit phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="industry">Industry *</label>
            <input
              id="industry"
              name="industry"
              type="text"
              placeholder="e.g. Information Technology"
              value={formData.industry}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="website">Company Website</label>
            <input
              id="website"
              name="website"
              type="url"
              placeholder="https://www.example.com"
              value={formData.website}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password *</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Minimum 8 characters"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password *</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Re-enter password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="student-submit-button company-submit-button">
          Register Company
        </button>

        <p className="student-register-link">
          Already registered? <Link to="/login/company">Sign in</Link>
        </p>

        <p className="student-register-link">
          <Link to="/login">Back to Login Selection</Link>
        </p>
      </form>
    </div>
  )
}

export default CompanyRegister
