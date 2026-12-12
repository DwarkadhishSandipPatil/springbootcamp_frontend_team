
import { Routes, Route, Navigate } from 'react-router-dom'

import DashboardLayout from './components/DashboardLayout'

import Overview from './pages/Overview'
import Profile from './pages/Profile'
import Skills from './pages/Skills'
import Jobs from './pages/Jobs'
import JobDetails from './pages/JobDetails'

function StudentDashboardRoutes() {
  return (
    <Routes>
      <Route path="/student" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="profile" element={<Profile />} />
        <Route path="skills" element={<Skills />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="jobs/:id" element={<JobDetails />} />
      </Route>

      <Route path="*" element={<Navigate to="/student" replace />} />
    </Routes>
  )
}

export default StudentDashboardRoutes
