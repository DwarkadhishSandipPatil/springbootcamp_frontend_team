
import { Routes, Route, Navigate } from 'react-router-dom'

// Authentication pages
import LoginSelection from './auth/pages/LoginSelection'
import StudentLogin from './auth/pages/StudentLogin'
import StudentRegister from './auth/pages/StudentRegister'
import CompanyLogin from './auth/pages/CompanyLogin'
import CompanyRegister from './auth/pages/CompanyRegister'
import AdminLogin from './auth/pages/AdminLogin'

// Student Dashboard
import StudentDashboardRoutes from './student-dashboard/StudentDashboardRoutes'

// Company Dashboard
import CompanyLayout from './company-dashboard/components/CompanyLayout'
import CompanyOverview from './company-dashboard/pages/CompanyOverview'
import CompanyProfile from './company-dashboard/pages/CompanyProfile'
import PostJob from './company-dashboard/pages/PostJob'
import ManageJobs from './company-dashboard/pages/ManageJobs'
import Applications from './company-dashboard/pages/Applications'

// Admin Dashboard
import AdminLayout from './admin-dashboard/components/AdminLayout'
import AdminOverview from './admin-dashboard/pages/AdminOverview'
import ManageStudents from './admin-dashboard/pages/ManageStudents'
import ManageCompanies from './admin-dashboard/pages/ManageCompanies'
import AdminManageJobs from './admin-dashboard/pages/ManageJobs'
import Reports from './admin-dashboard/pages/Reports'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Login */}
      <Route path="/login" element={<LoginSelection />} />
      <Route path="/login/student" element={<StudentLogin />} />
      <Route path="/register/student" element={<StudentRegister />} />
      <Route path="/login/company" element={<CompanyLogin />} />
      <Route path="/register/company" element={<CompanyRegister />} />
      <Route path="/login/admin" element={<AdminLogin />} />

      {/* Student Dashboard */}
      <Route path="/student/*" element={<StudentDashboardRoutes />} />

      {/* Company Dashboard */}
      <Route path="/company-dashboard" element={<CompanyLayout />}>
        <Route index element={<CompanyOverview />} />
        <Route path="profile" element={<CompanyProfile />} />
        <Route path="post-job" element={<PostJob />} />
        <Route path="jobs" element={<ManageJobs />} />
        <Route path="applications" element={<Applications />} />
      </Route>

      {/* Admin Dashboard */}
      <Route path="/admin-dashboard" element={<AdminLayout />}>
        <Route index element={<AdminOverview />} />
        <Route path="students" element={<ManageStudents />} />
        <Route path="companies" element={<ManageCompanies />} />
        <Route path="jobs" element={<AdminManageJobs />} />
        <Route path="reports" element={<Reports />} />
      </Route>

      {/* Unknown page */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
