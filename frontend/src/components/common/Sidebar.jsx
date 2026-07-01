import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  FiHome, FiUser, FiFileText, FiBookmark, FiBell, FiEdit,
  FiBriefcase, FiPlusCircle, FiUsers, FiBarChart2, FiSettings, FiShield
} from 'react-icons/fi'

const seekerNav = [
  { to: '/dashboard', icon: FiHome, label: 'Dashboard' },
  { to: '/profile', icon: FiUser, label: 'My Profile' },
  { to: '/edit-profile', icon: FiEdit, label: 'Edit Profile' },
  { to: '/applied-jobs', icon: FiFileText, label: 'Applied Jobs' },
  { to: '/saved-jobs', icon: FiBookmark, label: 'Saved Jobs' },
  { to: '/notifications', icon: FiBell, label: 'Notifications' },
]

const recruiterNav = [
  { to: '/recruiter/dashboard', icon: FiBarChart2, label: 'Dashboard' },
  { to: '/recruiter/create-job', icon: FiPlusCircle, label: 'Post a Job' },
  { to: '/recruiter/manage-jobs', icon: FiBriefcase, label: 'Manage Jobs' },
  { to: '/recruiter/company', icon: FiSettings, label: 'Company Profile' },
]

const adminNav = [
  { to: '/admin/dashboard', icon: FiShield, label: 'Dashboard' },
  { to: '/admin/users', icon: FiUsers, label: 'Users' },
  { to: '/admin/jobs', icon: FiBriefcase, label: 'Jobs' },
]

export default function Sidebar() {
  const { user } = useSelector(state => state.auth)
  const { sidebarOpen } = useSelector(state => state.ui)
  const location = useLocation()

  const navItems = user?.role === 'recruiter' ? recruiterNav : user?.role === 'admin' ? adminNav : seekerNav

  const isActive = (path) => location.pathname === path

  return (
    <aside className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-20 transform transition-transform duration-300
      ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
      <div className="p-4">
        {/* User Info */}
        <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/30">
          {user?.profileImage?.url ? (
            <img src={user.profileImage.url} alt={user?.name} className="w-10 h-10 rounded-full object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user?.role}</p>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
                ${isActive(to)
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  )
}
