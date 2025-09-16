import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/layout/Layout'
import LandingPage from './pages/LandingPage'
import JobsPage from './pages/JobsPage'
import JobDetailsPage from './pages/JobDetailsPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ProfilePage from './pages/seeker/ProfilePage'
import SeekerDashboardPage from './pages/seeker/DashboardPage'
import EmployerDashboardPage from './pages/employer/EmployerDashboardPage'
import PostJobPage from './pages/employer/PostJobPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<LandingPage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/jobs/:id" element={<JobDetailsPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/seeker" element={<SeekerDashboardPage />} />
        <Route path="/seeker/profile" element={<ProfilePage />} />
        <Route path="/employer" element={<EmployerDashboardPage />} />
        <Route path="/employer/post" element={<PostJobPage />} />
      </Route>
    </Routes>
  )
}

export default App
