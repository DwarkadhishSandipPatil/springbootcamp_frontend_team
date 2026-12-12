
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import '../styles/company.css'

function CompanyLayout() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('demoUser')
    navigate('/login')
  }

  const menuItems = [
    { name: 'Overview', path: '/company-dashboard', icon: '📊' },
    { name: 'Company Profile', path: '/company-dashboard/profile', icon: '🏢' },
    { name: 'Post a Job', path: '/company-dashboard/post-job', icon: '➕' },
    { name: 'Manage Jobs', path: '/company-dashboard/jobs', icon: '💼' },
    { name: 'Applications', path: '/company-dashboard/applications', icon: '📄' },
  ]

  return (
    <div className="company-dashboard">
      <aside className="company-sidebar">
        <div className="company-sidebar-brand">
          <div className="company-brand-icon">SP</div>
          <div>
            <h2>Placement Portal</h2>
            <span>Company Panel</span>
          </div>
        </div>

        <div className="company-menu-label">MAIN MENU</div>

        <nav className="company-navigation">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/company-dashboard'}
              className={({ isActive }) =>
                isActive ? 'company-nav-link active' : 'company-nav-link'
              }
            >
              <span className="company-nav-icon">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <button className="company-logout-button" onClick={handleLogout}>
          <span>↪</span>
          Logout
        </button>
      </aside>

      <div className="company-main">
        <header className="company-topbar">
          <div>
            <h1>Company Dashboard</h1>
            <p>Manage your recruitment activities</p>
          </div>

          <div className="company-user-info">
            <div className="company-user-avatar">C</div>
            <div>
              <strong>Company Account</strong>
              <span>Recruiter</span>
            </div>
          </div>
        </header>

        <main className="company-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default CompanyLayout

