
import { useState } from 'react'

function PostJob() {
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    jobType: 'Full Time',
    location: '',
    salary: '',
    vacancies: 1,
    eligibility: '',
    skills: '',
    description: '',
    deadline: '',
  })

  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const existingJobs = JSON.parse(
      localStorage.getItem('demoJobs') || '[]'
    )

    const newJob = {
      id: Date.now(),
      ...formData,
      vacancies: Number(formData.vacancies),
      status: 'Active',
      postedDate: new Date().toISOString(),
    }

    localStorage.setItem(
      'demoJobs',
      JSON.stringify([newJob, ...existingJobs])
    )

    setMessage('Job posted successfully!')

    setFormData({
      title: '',
      department: '',
      jobType: 'Full Time',
      location: '',
      salary: '',
      vacancies: 1,
      eligibility: '',
      skills: '',
      description: '',
      deadline: '',
    })
  }

  return (
    <div className="company-page">
      <div className="company-page-header">
        <div>
          <h1>Post a New Job</h1>
          <p>Create and publish a new job opportunity.</p>
        </div>
      </div>

      {message && (
        <p role="status" className="success-message">
          {message}
        </p>
      )}

      <form className="company-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Job Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Software Developer"
            required
          />
        </div>

        <div className="form-group">
          <label>Department *</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="e.g. Engineering"
            required
          />
        </div>

        <div className="form-group">
          <label>Job Type *</label>
          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
            required
          >
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Internship</option>
            <option>Contract</option>
          </select>
        </div>

        <div className="form-group">
          <label>Job Location *</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Pune"
            required
          />
        </div>

        <div className="form-group">
          <label>Salary / Stipend *</label>
          <input
            type="text"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="e.g. 4-6 LPA"
            required
          />
        </div>

        <div className="form-group">
          <label>Number of Vacancies *</label>
          <input
            type="number"
            name="vacancies"
            min="1"
            value={formData.vacancies}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Eligibility Criteria *</label>
          <input
            type="text"
            name="eligibility"
            value={formData.eligibility}
            onChange={handleChange}
            placeholder="e.g. B.Tech, minimum 60%"
            required
          />
        </div>

        <div className="form-group">
          <label>Required Skills *</label>
          <input
            type="text"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="e.g. Java, React, SQL"
            required
          />
        </div>

        <div className="form-group">
          <label>Application Deadline *</label>
          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div className="form-group">
          <label>Job Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the role and responsibilities..."
            rows="5"
            required
          />
        </div>

        <button type="submit" className="company-primary-btn">
          Publish Job
        </button>
      </form>
    </div>
  )
}

export default PostJob

