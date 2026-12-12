
const student = {
  name: 'Alex Johnson',
  course: 'Computer Science',
  department: 'Engineering',
  year: 'Final Year',
}

const statistics = [
  {
    title: 'Available Jobs',
    value: '124',
    description: 'Opportunities available',
    icon: '▣',
    color: 'blue',
  },
  {
    title: 'Applications',
    value: '08',
    description: 'Jobs applied for',
    icon: '▤',
    color: 'purple',
  },
  {
    title: 'Shortlisted',
    value: '03',
    description: 'You are shortlisted',
    icon: '✓',
    color: 'green',
  },
  {
    title: 'Interviews',
    value: '02',
    description: 'Upcoming interviews',
    icon: '◷',
    color: 'orange',
  },
]

const applications = [
  {
    company: 'Infosys',
    role: 'Software Developer',
    date: '10 Dec 2026',
    status: 'Shortlisted',
  },
  {
    company: 'TCS',
    role: 'Graduate Trainee',
    date: '08 Dec 2026',
    status: 'Under Review',
  },
  {
    company: 'Wipro',
    role: 'Frontend Developer',
    date: '05 Dec 2026',
    status: 'Applied',
  },
]

const recommendedJobs = [
  {
    company: 'Accenture',
    role: 'Associate Software Engineer',
    location: 'Pune',
    type: 'Full Time',
  },
  {
    company: 'Capgemini',
    role: 'Junior Developer',
    location: 'Mumbai',
    type: 'Full Time',
  },
  {
    company: 'Tech Mahindra',
    role: 'Web Developer',
    location: 'Bengaluru',
    type: 'Full Time',
  },
]

function Overview() {
  return (
    <div className="overview-page">
      <section className="welcome-section">
        <div>
          <p className="welcome-label">STUDENT OVERVIEW</p>
          <h1>Welcome back, {student.name}!</h1>
          <p>
            Here is an overview of your placement activities
            and career progress.
          </p>
          <div className="student-course">
            {student.course} · {student.year}
          </div>
        </div>

        <div className="welcome-illustration">🎓</div>
      </section>

      <section className="statistics-grid">
        {statistics.map((item) => (
          <div className="stat-card" key={item.title}>
            <div className={`stat-icon ${item.color}`}>
              {item.icon}
            </div>

            <div>
              <p className="stat-title">{item.title}</p>
              <h2>{item.value}</h2>
              <p className="stat-description">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="overview-grid">
        <div className="overview-card profile-progress">
          <div className="section-heading">
            <div>
              <h2>Profile Completion</h2>
              <p>Complete your profile to improve visibility</p>
            </div>
            <span className="completion-number">75%</span>
          </div>

          <div className="progress-track">
            <div className="progress-fill" style={{ width: '75%' }} />
          </div>

          <div className="profile-checklist">
            <p><span>✓</span> Personal information</p>
            <p><span>✓</span> Education details</p>
            <p><span>✓</span> Contact information</p>
            <p><span className="pending">○</span> Upload resume</p>
          </div>

          <button className="primary-button" type="button">
            Complete Profile
          </button>
        </div>

        <div className="overview-card">
          <div className="section-heading">
            <div>
              <h2>Upcoming Interviews</h2>
              <p>Prepare for your next opportunity</p>
            </div>
          </div>

          <div className="interview-item">
            <div className="interview-date">
              <strong>18</strong>
              <span>DEC</span>
            </div>
            <div>
              <strong>Technical Interview</strong>
              <p>Infosys · 10:30 AM</p>
            </div>
          </div>

          <div className="interview-item">
            <div className="interview-date">
              <strong>22</strong>
              <span>DEC</span>
            </div>
            <div>
              <strong>HR Interview</strong>
              <p>TCS · 02:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      <section className="overview-card table-card">
        <div className="section-heading">
          <div>
            <h2>Recent Applications</h2>
            <p>Track the latest updates on your applications</p>
          </div>
          <span className="view-label">Recent activity</span>
        </div>

        <div className="table-wrapper">
          <table className="application-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Job Role</th>
                <th>Applied Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {applications.map((application) => (
                <tr key={application.company}>
                  <td><strong>{application.company}</strong></td>
                  <td>{application.role}</td>
                  <td>{application.date}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        application.status === 'Shortlisted'
                          ? 'status-success'
                          : application.status === 'Under Review'
                            ? 'status-warning'
                            : 'status-info'
                      }`}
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

      <section className="overview-card recommended-section">
        <div className="section-heading">
          <div>
            <h2>Recommended Jobs</h2>
            <p>Explore opportunities matching your profile</p>
          </div>
        </div>

        <div className="recommended-grid">
          {recommendedJobs.map((job) => (
            <div className="recommended-job" key={job.company}>
              <div className="company-avatar">
                {job.company.charAt(0)}
              </div>

              <h3>{job.role}</h3>
              <p>{job.company}</p>

              <div className="job-meta">
                <span>📍 {job.location}</span>
                <span>{job.type}</span>
              </div>

              <button className="outline-button" type="button">
                View Opportunity
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Overview
