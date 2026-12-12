
import { useState } from 'react'

function Profile() {
  const [profile, setProfile] = useState({
    firstName: 'Alex',
    lastName: 'Johnson',
    email: 'alex.johnson@example.com',
    phone: '+91 9876543210',
    enrollment: 'STU2026001',
    course: 'B.Tech',
    department: 'Computer Science',
    year: 'Final Year',
    graduation: '2027',
    cgpa: '8.5',
    address: 'Pune, Maharashtra',
    linkedin: 'https://linkedin.com/in/example',
  })

  const [resume, setResume] = useState(null)
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('Profile updated in this demo session.')
  }

  const handleResume = (event) => {
    const file = event.target.files[0]

    if (!file) return

    if (file.type !== 'application/pdf') {
      setMessage('Please select a PDF resume.')
      event.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Resume must be smaller than 5 MB.')
      event.target.value = ''
      return
    }

    setResume(file)
    setMessage('Resume selected successfully.')
  }

  return (
    <div className="profile-page">
      <div className="page-heading">
        <div>
          <h1>My Profile</h1>
          <p>Manage your personal and academic information.</p>
        </div>

        <div className="profile-completion">
          <strong>75% Complete</strong>
          <span>Keep your profile updated</span>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <section className="profile-card">
          <div className="profile-card-heading">
            <div>
              <h2>Personal Information</h2>
              <p>Your basic personal details</p>
            </div>
            <div className="profile-avatar">AJ</div>
          </div>

          <div className="profile-form-grid">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={profile.email}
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
                value={profile.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="address">Address</label>
              <input
                id="address"
                name="address"
                value={profile.address}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="linkedin">LinkedIn Profile</label>
              <input
                id="linkedin"
                name="linkedin"
                type="url"
                value={profile.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/your-profile"
              />
            </div>
          </div>
        </section>

        <section className="profile-card">
          <div className="profile-card-heading">
            <div>
              <h2>Academic Information</h2>
              <p>Your college and education details</p>
            </div>
            <span className="academic-icon">▤</span>
          </div>

          <div className="profile-form-grid">
            <div className="form-group">
              <label htmlFor="enrollment">Enrollment Number</label>
              <input
                id="enrollment"
                name="enrollment"
                value={profile.enrollment}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="course">Course</label>
              <select
                id="course"
                name="course"
                value={profile.course}
                onChange={handleChange}
              >
                <option>B.Tech</option>
                <option>B.E.</option>
                <option>BCA</option>
                <option>MCA</option>
                <option>MBA</option>
                <option>B.Sc</option>
                <option>M.Sc</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="department">Department</label>
              <input
                id="department"
                name="department"
                value={profile.department}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="year">Academic Year</label>
              <select
                id="year"
                name="year"
                value={profile.year}
                onChange={handleChange}
              >
                <option>First Year</option>
                <option>Second Year</option>
                <option>Third Year</option>
                <option>Final Year</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="graduation">Graduation Year</label>
              <input
                id="graduation"
                name="graduation"
                value={profile.graduation}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="cgpa">Current CGPA</label>
              <input
                id="cgpa"
                name="cgpa"
                type="number"
                min="0"
                max="10"
                step="0.01"
                value={profile.cgpa}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        <section className="profile-card">
          <div className="profile-card-heading">
            <div>
              <h2>Resume</h2>
              <p>Upload your latest resume for placement opportunities.</p>
            </div>
            <span className="resume-icon">PDF</span>
          </div>

          <label className="resume-upload" htmlFor="resume">
            <span className="upload-symbol">↑</span>
            <strong>Choose your resume</strong>
            <span>PDF format only · Maximum size 5 MB</span>
            <input
              id="resume"
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleResume}
            />
          </label>

          {resume && (
            <div className="selected-resume">
              <span>📄 {resume.name}</span>
              <span>{(resume.size / 1024).toFixed(1)} KB</span>
            </div>
          )}
        </section>

        {message && (
          <p className="profile-message" role="status">
            {message}
          </p>
        )}

        <div className="profile-actions">
          <button
            type="button"
            className="outline-button profile-reset"
            onClick={() => {
              setMessage('Changes are not saved to the backend yet.')
            }}
          >
            Cancel
          </button>

          <button type="submit" className="primary-button">
            Save Profile
          </button>
        </div>
      </form>
    </div>
  )
}

export default Profile
