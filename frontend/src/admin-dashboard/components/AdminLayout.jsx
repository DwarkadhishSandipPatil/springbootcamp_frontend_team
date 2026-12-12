
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import '../styles/admin.css'

function AdminLayout() {
  const navigate = useNavigate()

  const menuItems = [
    { name: 'Overview', path: '/admin-dashboard', icon: '📊' },
    { name: 'Manage Students', path: '/admin-dashboard/students', icon: '🎓' },
    { name: 'Manage Companies', path: '/admin-dashboard/companies', icon: '🏢' },
    { name: 'Manage Jobs', path: '/admin-dashboard/jobs', icon: '💼' },
    { name: 'Reports', path: '/admin-dashboard/reports', icon: '📈' },
  ]

  const handleLogout = () => {
    localStorage.removeItem('demoUser')
    navigate('/login')
  }

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <div className="admin-brand-icon">SP</div>
          <div>
            <h2>Placement Portal</h2>
            <p>Administration</p>
          </div>
        </div>

        <div className="admin-menu-label">ADMIN MENU</div>

        <nav className="admin-navigation">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin-dashboard'}
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <span className="admin-nav-icon">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <button
          className="admin-logout-button"
          onClick={handleLogout}
        >
          <span>↪</span> Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h2>Admin Dashboard</h2>
            <p>Manage your placement portal</p>
          </div>

          <div className="admin-user-info">
            <div className="admin-user-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <p>Portal Admin</p>
            </div>
          </div>
        </header>

        <section className="admin-content">
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export default AdminLayout
