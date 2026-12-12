
import { useMemo } from 'react'

function Reports() {
  const reportData = useMemo(() => {
    const students = JSON.parse(
      localStorage.getItem('demoStudents') || '[]'
    )

    const companies = JSON.parse(
      localStorage.getItem('demoCompanies') || '[]'
    )

    const jobs = JSON.parse(
      localStorage.getItem('demoJobs') || '[]'
    )

    const activeJobs = jobs.filter(
      (job) => job.status === 'Active'
    ).length

    const closedJobs = jobs.filter(
      (job) => job.status === 'Closed'
    ).length

    const industryCounts = {}

    companies.forEach((company) => {
      const industry = company.industry || 'Other'
      industryCounts[industry] = (industryCounts[industry] || 0) + 1
    })

    return {
      students,
      companies,
      jobs,
      activeJobs,
      closedJobs,
      industryCounts,
    }
  }, [])

  const downloadReport = () => {
    const rows = [
      ['Student Placement Portal Report'],
      ['Generated Date', new Date().toLocaleDateString('en-IN')],
      [],
      ['Category', 'Total'],
      ['Registered Students', reportData.students.length],
      ['Registered Companies', reportData.companies.length],
      ['Total Jobs', reportData.jobs.length],
      ['Active Jobs', reportData.activeJobs],
      ['Closed Jobs', reportData.closedJobs],
      [],
      ['Company Industry', 'Number of Companies'],
      ...Object.entries(reportData.industryCounts),
    ]

    const csvContent = rows
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n')

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'placement-portal-report.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  return (
    <div className="admin-reports-page">
      <div className="admin-page-heading">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Review registration and job posting statistics.</p>
        </div>

        <button
          className="admin-download-button"
          onClick={downloadReport}
        >
          ↓ Download CSV Report
        </button>
      </div>

      <div className="admin-report-cards">
        <div className="admin-report-card">
          <span>🎓</span>
          <p>Registered Students</p>
          <h2>{reportData.students.length}</h2>
        </div>

        <div className="admin-report-card">
          <span>🏢</span>
          <p>Registered Companies</p>
          <h2>{reportData.companies.length}</h2>
        </div>

        <div className="admin-report-card">
          <span>💼</span>
          <p>Total Jobs</p>
          <h2>{reportData.jobs.length}</h2>
        </div>

        <div className="admin-report-card">
          <span>🟢</span>
          <p>Active Jobs</p>
          <h2>{reportData.activeJobs}</h2>
        </div>
      </div>

      <div className="admin-report-grid">
        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Job Status Report</h2>
              <p>Current job posting status</p>
            </div>
          </div>

          <div className="admin-report-status">
            <div className="admin-report-status-item">
              <span>Active Jobs</span>
              <strong>{reportData.activeJobs}</strong>
            </div>

            <div className="admin-report-status-item">
              <span>Closed Jobs</span>
              <strong>{reportData.closedJobs}</strong>
            </div>

            <div className="admin-report-status-item">
              <span>Total Jobs</span>
              <strong>{reportData.jobs.length}</strong>
            </div>
          </div>
        </section>

        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Companies by Industry</h2>
              <p>Registered company distribution</p>
            </div>
          </div>

          {Object.keys(reportData.industryCounts).length === 0 ? (
            <div className="admin-report-empty">
              No company registrations available yet.
            </div>
          ) : (
            <div className="admin-industry-list">
              {Object.entries(reportData.industryCounts).map(
                ([industry, count]) => (
                  <div className="admin-industry-item" key={industry}>
                    <span>{industry}</span>
                    <strong>{count}</strong>
                  </div>
                )
              )}
            </div>
          )}
        </section>
      </div>

      <section className="admin-panel admin-report-note">
        <h2>Report Information</h2>
        <p>
          These reports use demonstration data saved in this browser.
          They do not represent live database records or verified
          placement outcomes.
        </p>
        <p>
          The CSV download includes registration counts, job status
          totals, and company industry summaries.
        </p>
      </section>
    </div>
  )
}

export default Reports
