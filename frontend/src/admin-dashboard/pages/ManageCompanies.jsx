
import { useState } from 'react'

function ManageCompanies() {
  const [companies, setCompanies] = useState(() =>
    JSON.parse(localStorage.getItem('demoCompanies') || '[]')
  )

  const [search, setSearch] = useState('')
  const [selectedCompany, setSelectedCompany] = useState(null)

  const filteredCompanies = companies.filter((company) => {
    const searchText = search.toLowerCase()

    return (
      company.companyName?.toLowerCase().includes(searchText) ||
      company.recruiterName?.toLowerCase().includes(searchText) ||
      company.email?.toLowerCase().includes(searchText) ||
      company.industry?.toLowerCase().includes(searchText)
    )
  })

  const deleteCompany = (email) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this company?'
    )

    if (!confirmDelete) return

    const updatedCompanies = companies.filter(
      (company) => company.email !== email
    )

    setCompanies(updatedCompanies)

    localStorage.setItem(
      'demoCompanies',
      JSON.stringify(updatedCompanies)
    )

    if (selectedCompany?.email === email) {
      setSelectedCompany(null)
    }
  }

  return (
    <div className="admin-manage-page">
      <div className="admin-page-heading">
        <div>
          <h1>Manage Companies</h1>
          <p>View and manage registered companies.</p>
        </div>

        <div className="admin-total-count">
          Total Companies: <strong>{companies.length}</strong>
        </div>
      </div>

      <section className="admin-panel">
        <div className="admin-student-toolbar">
          <input
            type="text"
            placeholder="Search by company, recruiter, email or industry..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {filteredCompanies.length === 0 ? (
          <div className="admin-empty-state">
            <span>🏢</span>
            <h3>No companies found</h3>
            <p>
              {companies.length === 0
                ? 'Company registrations will appear here.'
                : 'Try searching with a different keyword.'}
            </p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Company Name</th>
                  <th>Recruiter</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Industry</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCompanies.map((company, index) => (
                  <tr key={company.email || index}>
                    <td>
                      <strong>{company.companyName}</strong>
                    </td>
                    <td>{company.recruiterName}</td>
                    <td>{company.email}</td>
                    <td>{company.phone}</td>
                    <td>{company.industry}</td>
                    <td>
                      <div className="admin-table-actions">
                        <button
                          className="admin-view-button"
                          onClick={() => setSelectedCompany(company)}
                        >
                          View
                        </button>

                        <button
                          className="admin-delete-button"
                          onClick={() => deleteCompany(company.email)}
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

      {selectedCompany && (
        <div
          className="admin-modal-overlay"
          onClick={() => setSelectedCompany(null)}
        >
          <div
            className="admin-student-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-modal-heading">
              <h2>Company Details</h2>

              <button
                onClick={() => setSelectedCompany(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="admin-student-details">
              <div>
                <span>Company Name</span>
                <strong>{selectedCompany.companyName}</strong>
              </div>

              <div>
                <span>Recruiter Name</span>
                <strong>{selectedCompany.recruiterName}</strong>
              </div>

              <div>
                <span>Email Address</span>
                <strong>{selectedCompany.email}</strong>
              </div>

              <div>
                <span>Phone Number</span>
                <strong>{selectedCompany.phone}</strong>
              </div>

              <div>
                <span>Industry</span>
                <strong>{selectedCompany.industry}</strong>
              </div>

              <div>
                <span>Website</span>
                <strong>{selectedCompany.website || 'Not provided'}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManageCompanies
