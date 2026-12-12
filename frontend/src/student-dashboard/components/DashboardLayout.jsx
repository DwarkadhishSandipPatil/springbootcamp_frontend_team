
import { NavLink, Outlet } from 'react-router-dom'
import '../styles/dashboard.css'

const navigation = [
  {
    title: 'MAIN MENU',
    items: [
      { name: 'Overview', path: '/student', icon: '⌂', end: true },
      { name: 'My Profile', path: '/student/profile', icon: '♙' },
      { name: 'My Skills', path: '/student/skills', icon: '✧' },
    ],
  },
  {
    title: 'PLACEMENTS',
    items: [
      { name: 'Find Jobs', path: '/student/jobs', icon: '⌕' },
      { name: 'Applications', path: '/student/applications', icon: '▤' },
      { name: 'Saved Jobs', path: '/student/saved-jobs', icon: '♡' },
      { name: 'Skill Gap', path: '/student/skill-gap', icon: '▥' },
    ],
  },
]

function DashboardLayout() {
  return (
    <div className="dashboard-container">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">SP</div>
          <div>
            <h2>PlaceMate</h2>
            <p>Student Portal</p>
          </div>
        </div>

        <div className="sidebar-menu">
          {navigation.map((section) => (
            <div className="nav-section" key={section.title}>
              <p className="nav-heading">{section.title}</p>

              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="help-icon">?</div>
          <div>
            <strong>Need Help?</strong>
            <p>Contact placement support</p>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <h2>Student Dashboard</h2>
            <p>Manage your placement journey</p>
          </div>

          <div className="topbar-user">
            <div className="notification-icon">♧</div>
            <div className="user-avatar">SP</div>
            <div className="user-details">
              <strong>Student Name</strong>
              <span>Student</span>
            </div>
          </div>
        </header>

        <section className="dashboard-content">
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export default DashboardLayout
