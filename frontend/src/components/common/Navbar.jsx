import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../../redux/slices/authSlice'
import { toggleDarkMode, toggleSidebar } from '../../redux/slices/uiSlice'
import { FiBriefcase, FiMoon, FiSun, FiMenu, FiLogOut, FiUser, FiBell } from 'react-icons/fi'
import { useState } from 'react'

export default function Navbar() {
  const { user, token } = useSelector(state => state.auth)
  const { darkMode } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const getDashboardPath = () => {
    if (!user) return '/login'
    if (user.role === 'recruiter') return '/recruiter/dashboard'
    if (user.role === 'admin') return '/admin/dashboard'
    return '/dashboard'
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
    setMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 h-16">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          {token && (
            <button onClick={() => dispatch(toggleSidebar())} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              <FiMenu size={20} />
            </button>
          )}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600 dark:text-indigo-400">
            <FiBriefcase size={24} />
            <span>Job Hunter</span>
          </Link>
        </div>

        {/* Nav Links - Desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-400">
          <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home</Link>
          <Link to="/jobs" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Find Jobs</Link>
          <Link to="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</Link>
          <Link to="/contact" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button onClick={() => dispatch(toggleDarkMode())} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          {token && user ? (
            <div className="relative">
              <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                {user.profileImage?.url ? (
                  <img src={user.profileImage.url} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-indigo-600 font-semibold text-sm">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="hidden md:block text-sm font-medium max-w-24 truncate">{user.name}</span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-52 card py-2 shadow-lg animate-fade-in">
                  <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800">
                    <p className="text-sm font-medium truncate">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    <span className="badge bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 mt-1">{user.role}</span>
                  </div>
                  <Link to={getDashboardPath()} onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <FiUser size={16} /> Dashboard
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                    <FiLogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="btn-secondary text-sm px-4 py-2">Login</Link>
              <Link to="/register" className="btn-primary text-sm px-4 py-2">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
