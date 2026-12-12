
import { useState } from 'react'

const sampleApplications = [
  {
    id: 1,
    studentName: 'Rahul Sharma',
    email: 'rahul@example.com',
    jobTitle: 'Frontend Developer',
    college: 'Pune University',
    appliedDate: '2026-12-10',
    status: 'Pending',
  },
  {
    id: 2,
    studentName: 'Priya Patil',
    email: 'priya@example.com',
    jobTitle: 'Java Developer',
    college: 'Mumbai University',
    appliedDate: '2026-12-09',
    status: 'Shortlisted',
  },
  {
    id: 3,
    studentName: 'Amit Kumar',
    email: 'amit@example.com',
    jobTitle: 'Business Analyst',
    college: 'Delhi University',
    appliedDate: '2026-12-08',
    status: 'Interview',
  },
  {
    id: 4,
    studentName: 'Sneha Joshi',
    email: 'sneha@example.com',
    jobTitle: 'UI/UX Designer',
    college: 'Savitribai Phule Pune University',
    appliedDate: '2026-12-07',
    status: 'Rejected',
  },
]

function Applications() {
  const [applications, setApplications] = useState(() =>
    JSON.parse(localStorage.getItem('demoApplications') || 'null') ||
    sampleApplications
  )

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedApplication, setSelectedApplication] = useState(null)

  const updateStatus = (id, status) => {
    const updatedApplications = applications.map((application) =>
      application.id === id
        ? { ...application, status }
        : application
    )

    setApplications(updatedApplications)

    localStorage.setItem(
      'demoApplications',
      JSON.stringify(updatedApplications)
    )

    setSelectedApplication(null)
  }

  const filteredApplications = applications.filter((application) => {
    const matchesSearch = (
      `${application.studentName} ${application.jobTitle} ${application.college}`
    )
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesStatus =
      filter === 'All' || application.status === filter

    return matchesSearch && matchesStatus
  })

  const statusClass = (status) =>
    status.toLowerCase().replace(/\s+/g, '-')

  const counts = {
    total: applications.length,
    pending: applications.filter((a) => a.status === 'Pending').length,
    shortlisted: applications.filter((a) => a.status === 'Shortlisted').length,
    interview: applications.filter((a) => a.status === 'Interview').length,
  }

  return (
    <div className="company-applications-page">
      <div className="company-page-heading">
        <h2>Student Applications</h2>
        <p>Review applications and manage your recruitment process.</p>
      </div>

      {/* Summary Cards */}
      <div className="company-application-stats">
        <div>
          <span>Total Applications</span>
          <h3>{counts.total}</h3>
        </div>

        <div>
          <span>Pending</span>
          <h3>{counts.pending}</h3>
        </div>

        <div>
          <span>Shortlisted</span>
          <h3>{counts.shortlisted}</h3>
        </div>

        <div>
          <span>Interviews</span>
          <h3>{counts.interview}</h3>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="company-application-toolbar">
        <input
          type="search"
          placeholder="Search student, college, or job..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Applications</option>
          <option value="Pending">Pending</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Applications Table */}
      <div className="company-panel">
        <div className="company-panel-heading">
          <div>
            <h3>Applications List</h3>
            <p>{filteredApplications.length} application(s) found</p>
          </div>
        </div>

        <div className="company-table-wrapper">
          <table className="company-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Job Position</th>
                <th>College</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((application) => (
                <tr key={application.id}>
                  <td>
                    <strong>{application.studentName}</strong>
                    <br />
                    <small>{application.email}</small>
                  </td>

                  <td>{application.jobTitle}</td>
                  <td>{application.college}</td>
                  <td>{application.appliedDate}</td>

                  <td>
                    <span
                      className={`company-status ${statusClass(application.status)}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="company-edit-button"
                      onClick={() => setSelectedApplication(application)}
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td colSpan="6" className="company-no-applications">
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Dialog */}
      {selectedApplication && (
        <div className="company-edit-overlay">
          <div className="company-application-modal">
            <h3>Review Application</h3>

            <div className="company-applicant-details">
              <p>
                <strong>Student:</strong>{' '}
                {selectedApplication.studentName}
              </p>

              <p>
                <strong>Email:</strong>{' '}
                {selectedApplication.email}
              </p>

              <p>
                <strong>Job:</strong>{' '}
                {selectedApplication.jobTitle}
              </p>

              <p>
                <strong>College:</strong>{' '}
                {selectedApplication.college}
              </p>

              <p>
                <strong>Current Status:</strong>{' '}
                {selectedApplication.status}
              </p>
            </div>

            <h4>Update Application Status</h4>

            <div className="company-application-actions">
              <button
                type="button"
                onClick={() => updateStatus(selectedApplication.id, 'Shortlisted')}
                className="company-shortlist-button"
              >
                Shortlist
              </button>

              <button
                type="button"
                onClick={() => updateStatus(selectedApplication.id, 'Interview')}
                className="company-interview-button"
              >
                Interview
              </button>

              <button
                type="button"
                onClick={() => updateStatus(selectedApplication.id, 'Rejected')}
                className="company-reject-button"
              >
                Reject
              </button>
            </div>

            <button
              type="button"
              className="company-cancel-button company-modal-close"
              onClick={() => setSelectedApplication(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Applications
