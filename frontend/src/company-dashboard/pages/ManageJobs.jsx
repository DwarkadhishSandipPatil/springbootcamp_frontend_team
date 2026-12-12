
import { useState } from 'react'

function ManageJobs() {
  const [jobs, setJobs] = useState(() =>
    JSON.parse(localStorage.getItem('demoJobs') || '[]')
  )

  const [search, setSearch] = useState('')
  const [editingJob, setEditingJob] = useState(null)

  const saveJobs = (updatedJobs) => {
    setJobs(updatedJobs)
    localStorage.setItem('demoJobs', JSON.stringify(updatedJobs))
  }

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this job?'
    )

    if (!confirmed) return

    saveJobs(jobs.filter((job) => job.id !== id))
  }

  const handleStatusChange = (id) => {
    const updatedJobs = jobs.map((job) =>
      job.id === id
        ? {
            ...job,
            status: job.status === 'Active' ? 'Closed' : 'Active',
          }
        : job
    )

    saveJobs(updatedJobs)
  }

  const handleEditChange = (e) => {
    const { name, value } = e.target

    setEditingJob((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleEditSubmit = (e) => {
    e.preventDefault()

    const updatedJobs = jobs.map((job) =>
      job.id === editingJob.id
        ? {
            ...editingJob,
            salary: Number(editingJob.salary),
            vacancies: Number(editingJob.vacancies),
          }
        : job
    )

    saveJobs(updatedJobs)
    setEditingJob(null)
  }

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.department} ${job.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="company-manage-jobs">
      <div className="company-page-heading">
        <h2>Manage Jobs</h2>
        <p>View, update, and manage your company's job postings.</p>
      </div>

      <div className="company-jobs-summary">
        <div>
          <span>Total Jobs</span>
          <h3>{jobs.length}</h3>
        </div>

        <div>
          <span>Active Jobs</span>
          <h3>{jobs.filter((job) => job.status === 'Active').length}</h3>
        </div>

        <div>
          <span>Closed Jobs</span>
          <h3>{jobs.filter((job) => job.status === 'Closed').length}</h3>
        </div>
      </div>

      <div className="company-jobs-toolbar">
        <input
          type="search"
          placeholder="Search by job title, department, or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="company-panel">
        <div className="company-panel-heading">
          <div>
            <h3>All Job Postings</h3>
            <p>{filteredJobs.length} job(s) found</p>
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="company-empty-jobs">
            <span>💼</span>
            <h3>No jobs found</h3>
            <p>
              You have not posted any jobs yet, or your search returned
              no results.
            </p>
          </div>
        ) : (
          <div className="company-table-wrapper">
            <table className="company-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Department</th>
                  <th>Location</th>
                  <th>Vacancies</th>
                  <th>Salary (INR)</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredJobs.map((job) => (
                  <tr key={job.id}>
                    <td><strong>{job.title}</strong></td>
                    <td>{job.department}</td>
                    <td>{job.location}</td>
                    <td>{job.vacancies}</td>
                    <td>
                      {Number(job.salary).toLocaleString('en-IN')}
                    </td>
                    <td>
                      <span
                        className={
                          job.status === 'Active'
                            ? 'company-status active'
                            : 'company-status closed'
                        }
                      >
                        {job.status}
                      </span>
                    </td>
                    <td>
                      <div className="company-job-actions">
                        <button
                          type="button"
                          className="company-edit-button"
                          onClick={() => setEditingJob({ ...job })}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="company-toggle-button"
                          onClick={() => handleStatusChange(job.id)}
                        >
                          {job.status === 'Active' ? 'Close' : 'Activate'}
                        </button>

                        <button
                          type="button"
                          className="company-delete-button"
                          onClick={() => handleDelete(job.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {editingJob && (
        <div className="company-edit-overlay">
          <form
            className="company-edit-form"
            onSubmit={handleEditSubmit}
          >
            <h3>Edit Job Details</h3>

            <label htmlFor="editTitle">Job Title</label>
            <input
              id="editTitle"
              name="title"
              value={editingJob.title || ''}
              onChange={handleEditChange}
              required
            />

            <label htmlFor="editDepartment">Department</label>
            <input
              id="editDepartment"
              name="department"
              value={editingJob.department || ''}
              onChange={handleEditChange}
              required
            />

            <label htmlFor="editLocation">Location</label>
            <input
              id="editLocation"
              name="location"
              value={editingJob.location || ''}
              onChange={handleEditChange}
              required
            />

            <label htmlFor="editSalary">Annual Salary (INR)</label>
            <input
              id="editSalary"
              name="salary"
              type="number"
              min="1"
              value={editingJob.salary ?? ''}
              onChange={handleEditChange}
              required
            />

            <label htmlFor="editVacancies">Vacancies</label>
            <input
              id="editVacancies"
              name="vacancies"
              type="number"
              min="1"
              value={editingJob.vacancies ?? ''}
              onChange={handleEditChange}
              required
            />

            <div className="company-edit-actions">
              <button
                type="button"
                className="company-cancel-button"
                onClick={() => setEditingJob(null)}
              >
                Cancel
              </button>

              <button type="submit" className="company-save-button">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default ManageJobs
