
import { useMemo, useState } from 'react'

const initialJobs = [
  {
    id: 1,
    company: 'Infosys',
    role: 'Systems Engineer',
    location: 'Pune',
    type: 'Full Time',
    package: '₹4.5 LPA',
    category: 'Software Development',
    experience: 'Fresher',
    description: 'Work on enterprise software solutions and application development.',
    skills: ['Java', 'SQL', 'Problem Solving'],
    lastDate: '20 Dec 2026',
  },
  {
    id: 2,
    company: 'TCS',
    role: 'Graduate Trainee',
    location: 'Mumbai',
    type: 'Full Time',
    package: '₹3.8 LPA',
    category: 'Software Development',
    experience: 'Fresher',
    description: 'Join a technology team and develop software solutions for clients.',
    skills: ['Java', 'Python', 'Communication'],
    lastDate: '22 Dec 2026',
  },
  {
    id: 3,
    company: 'Accenture',
    role: 'Associate Software Engineer',
    location: 'Bengaluru',
    type: 'Full Time',
    package: '₹4.6 LPA',
    category: 'Software Development',
    experience: 'Fresher',
    description: 'Build and maintain modern digital applications.',
    skills: ['JavaScript', 'React', 'SQL'],
    lastDate: '25 Dec 2026',
  },
  {
    id: 4,
    company: 'Wipro',
    role: 'Frontend Developer',
    location: 'Hyderabad',
    type: 'Internship',
    package: '₹20,000/month',
    category: 'Web Development',
    experience: 'Fresher',
    description: 'Create responsive and user-friendly web applications.',
    skills: ['HTML', 'CSS', 'React'],
    lastDate: '28 Dec 2026',
  },
  {
    id: 5,
    company: 'Capgemini',
    role: 'Junior Developer',
    location: 'Pune',
    type: 'Full Time',
    package: '₹4 LPA',
    category: 'Web Development',
    experience: 'Fresher',
    description: 'Contribute to application development and testing.',
    skills: ['JavaScript', 'MySQL', 'Git'],
    lastDate: '30 Dec 2026',
  },
  {
    id: 6,
    company: 'Tech Mahindra',
    role: 'Software Intern',
    location: 'Mumbai',
    type: 'Internship',
    package: '₹15,000/month',
    category: 'Software Development',
    experience: 'Fresher',
    description: 'Learn software development through practical projects.',
    skills: ['Python', 'SQL', 'Problem Solving'],
    lastDate: '31 Dec 2026',
  },
]

function Jobs() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('All Locations')
  const [jobType, setJobType] = useState('All Types')
  const [category, setCategory] = useState('All Categories')
  const [savedJobs, setSavedJobs] = useState([])
  const [message, setMessage] = useState('')

  const filteredJobs = useMemo(() => {
    return initialJobs.filter((job) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        job.role.toLowerCase().includes(searchText) ||
        job.company.toLowerCase().includes(searchText) ||
        job.skills.some((skill) =>
          skill.toLowerCase().includes(searchText)
        )

      const matchesLocation =
        location === 'All Locations' || job.location === location

      const matchesType =
        jobType === 'All Types' || job.type === jobType

      const matchesCategory =
        category === 'All Categories' || job.category === category

      return (
        matchesSearch &&
        matchesLocation &&
        matchesType &&
        matchesCategory
      )
    })
  }, [search, location, jobType, category])

  const toggleSave = (jobId) => {
    setSavedJobs((previous) => {
      if (previous.includes(jobId)) {
        setMessage('Job removed from saved jobs.')
        return previous.filter((id) => id !== jobId)
      }

      setMessage('Job added to saved jobs.')
      return [...previous, jobId]
    })
  }

  const clearFilters = () => {
    setSearch('')
    setLocation('All Locations')
    setJobType('All Types')
    setCategory('All Categories')
    setMessage('')
  }

  return (
    <div className="jobs-page">
      <div className="page-heading">
        <div>
          <h1>Find Jobs</h1>
          <p>Discover placement opportunities and start your career.</p>
        </div>
        <div className="jobs-count">
          {filteredJobs.length} Jobs Found
        </div>
      </div>

      <section className="jobs-banner">
        <div>
          <span>YOUR CAREER STARTS HERE</span>
          <h2>Find the right opportunity for your future.</h2>
          <p>Explore jobs and internships matching your interests.</p>
        </div>
        <div className="jobs-banner-icon">💼</div>
      </section>

      <section className="profile-card jobs-filter-card">
        <div className="filter-heading">
          <h2>Search Opportunities</h2>
          <button
            type="button"
            className="clear-filter-button"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>

        <div className="jobs-filter-grid">
          <div className="form-group">
            <label htmlFor="jobSearch">Search Jobs</label>
            <input
              id="jobSearch"
              type="search"
              placeholder="Job title, company or skill"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="jobLocation">Location</label>
            <select
              id="jobLocation"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            >
              <option>All Locations</option>
              <option>Pune</option>
              <option>Mumbai</option>
              <option>Bengaluru</option>
              <option>Hyderabad</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="jobType">Job Type</label>
            <select
              id="jobType"
              value={jobType}
              onChange={(event) => setJobType(event.target.value)}
            >
              <option>All Types</option>
              <option>Full Time</option>
              <option>Internship</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="jobCategory">Category</label>
            <select
              id="jobCategory"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option>All Categories</option>
              <option>Software Development</option>
              <option>Web Development</option>
            </select>
          </div>
        </div>
      </section>

      {message && (
        <p className="profile-message" role="status">
          {message}
        </p>
      )}

      <section className="jobs-results">
        <div className="jobs-results-heading">
          <div>
            <h2>Available Opportunities</h2>
            <p>Explore jobs posted by companies.</p>
          </div>
          <span>{filteredJobs.length} Results</span>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="empty-jobs">
            <span>⌕</span>
            <h3>No jobs found</h3>
            <p>Try changing your search or filters.</p>
            <button
              type="button"
              className="primary-button"
              onClick={clearFilters}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="jobs-list">
            {filteredJobs.map((job) => (
              <article className="job-card" key={job.id}>
                <div className="job-card-top">
                  <div className="job-company-logo">
                    {job.company.charAt(0)}
                  </div>

                  <div className="job-title-details">
                    <h3>{job.role}</h3>
                    <p>{job.company}</p>
                  </div>

                  <button
                    type="button"
                    className={`save-job-button ${
                      savedJobs.includes(job.id) ? 'saved' : ''
                    }`}
                    onClick={() => toggleSave(job.id)}
                    aria-label={`${
                      savedJobs.includes(job.id) ? 'Unsave' : 'Save'
                    } ${job.role}`}
                  >
                    {savedJobs.includes(job.id) ? '♥' : '♡'}
                  </button>
                </div>

                <p className="job-description">{job.description}</p>

                <div className="job-details-tags">
                  <span>📍 {job.location}</span>
                  <span>◷ {job.type}</span>
                  <span>₹ {job.package}</span>
                  <span>{job.experience}</span>
                </div>

                <div className="job-skills">
                  {job.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="job-card-footer">
                  <p>Last date: {job.lastDate}</p>
                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => {
                      setMessage(
                        `You selected ${job.role} at ${job.company}. Job details and applications will be connected next.`
                      )
                    }}
                  >
                    View Details →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Jobs
