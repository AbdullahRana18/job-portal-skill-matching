import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg">
          JobMatch
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <NavLink to="/jobs" className={({ isActive }) => (isActive ? 'text-blue-600' : 'text-gray-700')}>Jobs</NavLink>
          {user?.role === 'employer' && (
            <>
              <NavLink to="/employer" className={({ isActive }) => (isActive ? 'text-blue-600' : 'text-gray-700')}>
                Dashboard
              </NavLink>
              <NavLink to="/employer/post" className={({ isActive }) => (isActive ? 'text-blue-600' : 'text-gray-700')}>
                Post Job
              </NavLink>
            </>
          )}
          {user?.role === 'seeker' && (
            <>
              <NavLink to="/seeker" className={({ isActive }) => (isActive ? 'text-blue-600' : 'text-gray-700')}>
                Dashboard
              </NavLink>
              <NavLink to="/seeker/profile" className={({ isActive }) => (isActive ? 'text-blue-600' : 'text-gray-700')}>
                Profile
              </NavLink>
            </>
          )}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm text-gray-600 hidden sm:inline">{user.name}</span>
              <motion.button whileTap={{ scale: 0.95 }} onClick={logout} className="px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200 text-sm">
                Logout
              </motion.button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="px-3 py-1.5 rounded hover:bg-gray-100 text-sm">
                Login
              </Link>
              <Link to="/auth/register" className="px-3 py-1.5 rounded bg-blue-600 text-white text-sm">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}


