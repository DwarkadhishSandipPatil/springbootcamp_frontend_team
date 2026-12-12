
import { useState } from 'react'

function CompanyOverview() {
  const [stats] = useState([
    {
      title: 'Active Jobs',
      value: '12',
      icon: '💼',
      color: 'blue',
      change: '+2 this month',
    },
    {
      title: 'Total Applications',
      value: '248',
      icon: '📄',
      color: 'purple',
      change: '+18 this week',
    },
    {
      title: 'Shortlisted',
      value: '56',
      icon: '⭐',
      color: 'green',
      change: '+8 this week',
    },
    {
      title: 'Interviews Scheduled',
      value: '14',
      icon: '📅',
      color: 'orange',
      change: 'Upcoming interviews',
    },
  ])

  const recentJobs = [
    {
      title: 'Frontend Developer',
      department: 'Engineering',
      applications: 45,
      status: 'Active',
    },
    {
      title: 'Java Developer',
      department: 'Software Development',
      applications: 38,
      status: 'Active',
    },
    {
      title: 'Business Analyst',
      department: 'Business',
      applications: 27,
      status: 'Active',
    },
    {
      title: 'UI/UX Designer',
      department: 'Design',
      applications: 19,
      status: 'Closed',
    },
  ]

  const recentApplications = [
    {
      name: 'Rahul Sharma',
      role: 'Frontend Developer',
      date: '12 Dec 2026',
      status: 'Shortlisted',
    },
    {
      name: 'Priya Patil',
      role: 'Java Developer',
      date: '11 Dec 2026',
      status: 'Under Review',
    },
    {
      name: 'Amit Kumar',
      role: 'Business Analyst',
      date: '10 Dec 2026',
      status: 'Interview',
    },
    {
      name: 'Sneha Joshi',
      role: 'UI/UX Designer',
      date: '09 Dec 2026',
      status: 'Rejected',
    },
  ]

  return (
    <div className="company-overview">
      <div className="company-welcome-section">
        <div>
          <h2>Welcome back, Recruiter! 👋</h2>
          <p>Here is an overview of your recruitment activities.</p>
        </div>

        <span className="company-date">12 December 2026</span>
      </div>

      {/* Statistics Cards */}
      <div className="company-stats-grid">
        {stats.map((stat) => (
          <div className="company-stat-card" key={stat.title}>
            <div className={`company-stat-icon ${stat.color}`}>
              {stat.icon}
            </div>

            <div>
              <p>{stat.title}</p>
              <h3>{stat.value}</h3>
              <span>{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Jobs */}
      <section className="company-panel">
        <div className="company-panel-heading">
          <div>
            <h3>Recent Job Postings</h3>
            <p>Overview of your latest job openings</p>
          </div>

          <span className="company-panel-link">View All</span>
        </div>

        <div className="company-table-wrapper">
          <table className="company-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Department</th>
                <th>Applications</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentJobs.map((job) => (
                <tr key={job.title}>
                  <td><strong>{job.title}</strong></td>
                  <td>{job.department}</td>
                  <td>{job.applications}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Applications */}
      <section className="company-panel">
        <div className="company-panel-heading">
          <div>
            <h3>Recent Applications</h3>
            <p>Latest students who applied for your jobs</p>
          </div>

          <span className="company-panel-link">View All</span>
        </div>

        <div className="company-table-wrapper">
          <table className="company-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Applied For</th>
                <th>Application Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentApplications.map((application) => (
                <tr key={application.name}>
                  <td><strong>{application.name}</strong></td>
                  <td>{application.role}</td>
                  <td>{application.date}</td>
                  <td>
                    <span
                      className={`company-status ${application.status
                        .toLowerCase()
                        .replace(' ', '-')}`}
                    >
                      {application.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default CompanyOverview
