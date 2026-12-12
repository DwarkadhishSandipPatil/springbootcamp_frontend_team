
import { useEffect, useState } from 'react'

const initialStats = [
  {
    title: 'Total Students',
    value: '1,250',
    change: '+12% this month',
    icon: '🎓',
    color: 'blue',
  },
  {
    title: 'Registered Companies',
    value: '85',
    change: '+8% this month',
    icon: '🏢',
    color: 'purple',
  },
  {
    title: 'Active Jobs',
    value: '124',
    change: '+15% this month',
    icon: '💼',
    color: 'green',
  },
  {
    title: 'Students Placed',
    value: '420',
    change: '+18% this month',
    icon: '🎯',
    color: 'orange',
  },
]

const recentActivities = [
  {
    name: 'Rahul Sharma',
    action: 'registered as a student',
    date: 'Today, 10:30 AM',
    icon: '🎓',
  },
  {
    name: 'Tech Solutions Pvt. Ltd.',
    action: 'registered as a company',
    date: 'Today, 09:45 AM',
    icon: '🏢',
  },
  {
    name: 'Frontend Developer',
    action: 'new job posted',
    date: 'Yesterday, 04:20 PM',
    icon: '💼',
  },
  {
    name: 'Priya Patil',
    action: 'was placed successfully',
    date: 'Yesterday, 02:15 PM',
    icon: '🎯',
  },
]

function AdminOverview() {
  const [registeredStudents, setRegisteredStudents] = useState(0)
  const [registeredCompanies, setRegisteredCompanies] = useState(0)
  const [postedJobs, setPostedJobs] = useState(0)

  useEffect(() => {
    const students = JSON.parse(
      localStorage.getItem('demoStudents') || '[]'
    )

    const companies = JSON.parse(
      localStorage.getItem('demoCompanies') || '[]'
    )

    const jobs = JSON.parse(
      localStorage.getItem('demoJobs') || '[]'
    )

    setRegisteredStudents(students.length)
    setRegisteredCompanies(companies.length)
    setPostedJobs(jobs.length)
  }, [])

  return (
    <div className="admin-overview">
      <div className="admin-welcome-section">
        <div>
          <h1>Welcome, Administrator! 👋</h1>
          <p>Here is an overview of your placement portal.</p>
        </div>

        <div className="admin-date">
          {new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </div>

      <div className="admin-stats-grid">
        {initialStats.map((stat) => {
          let value = stat.value

          if (stat.title === 'Total Students' && registeredStudents > 0) {
            value = registeredStudents.toLocaleString('en-IN')
          }

          if (
            stat.title === 'Registered Companies' &&
            registeredCompanies > 0
          ) {
            value = registeredCompanies.toLocaleString('en-IN')
          }

          if (stat.title === 'Active Jobs' && postedJobs > 0) {
            value = postedJobs.toLocaleString('en-IN')
          }

          return (
            <div className="admin-stat-card" key={stat.title}>
              <div className={`admin-stat-icon ${stat.color}`}>
                {stat.icon}
              </div>

              <div>
                <p>{stat.title}</p>
                <h2>{value}</h2>
                <span>{stat.change}</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="admin-overview-grid">
        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Placement Performance</h2>
              <p>Sample placement statistics</p>
            </div>
          </div>

          <div className="admin-performance">
            <div className="admin-performance-item">
              <div className="admin-performance-label">
                <span>Students Placed</span>
                <strong>420</strong>
              </div>
              <div className="admin-progress-track">
                <div className="admin-progress-fill placed"></div>
              </div>
            </div>

            <div className="admin-performance-item">
              <div className="admin-performance-label">
                <span>Students Seeking Jobs</span>
                <strong>580</strong>
              </div>
              <div className="admin-progress-track">
                <div className="admin-progress-fill seeking"></div>
              </div>
            </div>

            <div className="admin-performance-item">
              <div className="admin-performance-label">
                <span>Applications Under Review</span>
                <strong>250</strong>
              </div>
              <div className="admin-progress-track">
                <div className="admin-progress-fill review"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Registration Summary</h2>
              <p>Data saved in this browser</p>
            </div>
          </div>

          <div className="admin-summary-list">
            <div>
              <span>Student registrations</span>
              <strong>{registeredStudents}</strong>
            </div>

            <div>
              <span>Company registrations</span>
              <strong>{registeredCompanies}</strong>
            </div>

            <div>
              <span>Jobs posted</span>
              <strong>{postedJobs}</strong>
            </div>
          </div>
        </section>
      </div>

      <section className="admin-panel admin-activity-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Recent Activity</h2>
            <p>Latest placement portal activities (sample data)</p>
          </div>
        </div>

        <div className="admin-activity-list">
          {recentActivities.map((activity, index) => (
            <div className="admin-activity-item" key={index}>
              <div className="admin-activity-icon">
                {activity.icon}
              </div>

              <div className="admin-activity-details">
                <strong>{activity.name}</strong>
                <p>{activity.action}</p>
              </div>

              <span className="admin-activity-date">
                {activity.date}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AdminOverview
