
import { useState } from 'react'

function CompanyProfile() {
  const savedCompany = JSON.parse(
    localStorage.getItem('demoCompanyProfile') || 'null'
  )

  const [company, setCompany] = useState(
    savedCompany || {
      companyName: 'Tech Solutions Pvt. Ltd.',
      recruiterName: 'HR Manager',
      email: 'hr@techsolutions.com',
      phone: '9876543210',
      industry: 'Information Technology',
      website: 'https://www.techsolutions.com',
      location: 'Pune, Maharashtra',
      description:
        'We are a technology company focused on building innovative software solutions and providing career opportunities to talented students.',
    }
  )

  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setCompany((previous) => ({
      ...previous,
      [name]: value,
    }))

    setMessage('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    localStorage.setItem('demoCompanyProfile', JSON.stringify(company))
    setMessage('Company profile updated successfully!')
  }

  return (
    <div className="company-profile-page">
      <div className="company-page-heading">
        <h2>Company Profile</h2>
        <p>Manage your company information and contact details.</p>
      </div>

      <div className="company-profile-card">
        <div className="company-profile-banner">
          <div className="company-profile-avatar">🏢</div>

          <div>
            <h3>{company.companyName}</h3>
            <p>{company.industry}</p>
          </div>
        </div>

        <form className="company-profile-form" onSubmit={handleSubmit}>
          <h3>Basic Information</h3>

          <div className="company-profile-grid">
            <div className="form-group">
              <label htmlFor="companyName">Company Name</label>
              <input
                id="companyName"
                name="companyName"
                value={company.companyName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="recruiterName">Recruiter Name</label>
              <input
                id="recruiterName"
                name="recruiterName"
                value={company.recruiterName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Official Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={company.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={company.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="industry">Industry</label>
              <input
                id="industry"
                name="industry"
                value={company.industry}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="url"
                value={company.website}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                value={company.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group company-description-group">
            <label htmlFor="description">Company Description</label>
            <textarea
              id="description"
              name="description"
              rows="5"
              value={company.description}
              onChange={handleChange}
              placeholder="Write about your company..."
            />
          </div>

          {message && (
            <p className="company-profile-success">{message}</p>
          )}

          <button type="submit" className="company-save-button">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  )
}

export default CompanyProfile
