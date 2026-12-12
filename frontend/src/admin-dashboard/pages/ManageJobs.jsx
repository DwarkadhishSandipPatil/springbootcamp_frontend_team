
import { useState } from 'react'

function ManageJobs() {
  const [jobs, setJobs] = useState(() =>
    JSON.parse(localStorage.getItem('demoJobs') || '[]')
  )

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      job.title?.toLowerCase().includes(searchText) ||
      job.department?.toLowerCase().includes(searchText) ||
      job.location?.toLowerCase().includes(searchText)

    const matchesFilter =
      filter === 'All' || job.status === filter

    return matchesSearch && matchesFilter
  })

  const saveJobs = (updatedJobs) => {
    setJobs(updatedJobs)
    localStorage.setItem('demoJobs', JSON.stringify(updatedJobs))
  }

  const toggleJobStatus = (id) => {
    const updatedJobs = jobs.map((job) => {
      if (job.id !== id) return job

      return {
        ...job,
        status: job.status === 'Active' ? 'Closed' : 'Active',
      }
    })

    saveJobs(updatedJobs)
  }

  const deleteJob = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this job?'
    )

    if (!confirmDelete) return

    const updatedJobs = jobs.filter((job) => job.id !== id)
    saveJobs(updatedJobs)
  }

  const activeJobs = jobs.filter(
    (job) => job.status === 'Active'
  ).length

  const closedJobs = jobs.filter(
    (job) => job.status === 'Closed'
  ).length

  return (
    <div className="admin-manage-page">
      <div className="admin-page-heading">
        <div>
          <h1>Manage Jobs</h1>
          <p>Monitor and manage job postings across the portal.</p>
        </div>

        <div className="admin-total-count">
          Total Jobs: <strong>{jobs.length}</strong>
        </div>
      </div>

      <div className="admin-job-summary">
        <div className="admin-job-summary-card">
          <span>All Jobs</span>
          <strong>{jobs.length}</strong>
        </div>

        <div className="admin-job-summary-card">
          <span>Active Jobs</span>
          <strong>{activeJobs}</strong>
        </div>

        <div className="admin-job-summary-card">
          <span>Closed Jobs</span>
          <strong>{closedJobs}</strong>
        </div>
      </div>

      <section className="admin-panel">
        <div className="admin-job-toolbar">
          <input
            type="text"
            placeholder="Search by job title, department or location..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Jobs</option>
            <option value="Active">Active</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="admin-empty-state">
            <span>💼</span>
            <h3>No jobs found</h3>
            <p>
              {jobs.length === 0
                ? 'Jobs posted by companies will appear here.'
                : 'Try changing your search or filter.'}
            </p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Department</th>
                  <th>Location</th>
                  <th>Job Type</th>
                  <th>Vacancies</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredJobs.map((job, index) => (
                  <tr key={job.id || index}>
                    <td>
                      <strong>{job.title}</strong>
                    </td>
                    <td>{job.department}</td>
                    <td>{job.location}</td>
                    <td>{job.jobType}</td>
                    <td>{job.vacancies}</td>
                    <td>
                      <span
                        className={`admin-job-status ${
                          job.status === 'Active' ? 'active' : 'closed'
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>
                    <td>
                      <div className="admin-table-actions">
                        <button
                          className="admin-toggle-job-button"
                          onClick={() => toggleJobStatus(job.id)}
                        >
                          {job.status === 'Active' ? 'Close' : 'Reopen'}
                        </button>

                        <button
                          className="admin-delete-button"
                          onClick={() => deleteJob(job.id)}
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
      </section>
    </div>
  )
}

export default ManageJobs

