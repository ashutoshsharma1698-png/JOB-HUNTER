import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FiBriefcase, FiBookmark, FiFileText, FiBell, FiUser, FiTrendingUp, FiClock, FiArrowRight } from 'react-icons/fi'
import api from '../../services/api'

function StatCard({ icon: Icon, label, value, color, to }) {
  return (
    <Link to={to} className={`card p-5 flex items-center gap-4 hover:shadow-md transition-all group border-l-4 ${color}`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${color.replace('border-', 'bg-')}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      </div>
      <FiArrowRight className="ml-auto text-gray-400 group-hover:text-indigo-600 transition-colors" />
    </Link>
  )
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
  reviewed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  shortlisted: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  interview: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
  offered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  hired: 'bg-green-200 text-green-800 dark:bg-green-900/50 dark:text-green-200',
  rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  withdrawn: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
}

export default function SeekerDashboard() {
  const { user } = useSelector(state => state.auth)
  const [applications, setApplications] = useState([])
  const [savedJobs, setSavedJobs] = useState([])
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/applications'),
      api.get('/saved-jobs'),
      api.get('/notifications'),
    ]).then(([appRes, savedRes, notifRes]) => {
      setApplications(appRes.data.applications || [])
      setSavedJobs(savedRes.data.savedJobs || [])
      setNotifications(notifRes.data.notifications?.filter(n => !n.readStatus) || [])
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const profileCompletion = () => {
    let score = 0
    if (user?.name) score += 20
    if (user?.profileImage?.url) score += 15
    if (user?.resume?.url) score += 25
    if (user?.skills?.length > 0) score += 15
    if (user?.experience?.length > 0) score += 15
    if (user?.education?.length > 0) score += 10
    return score
  }

  const completion = profileCompletion()

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-indigo-100 mt-1">Your next opportunity is just a click away.</p>
          </div>
          <Link to="/jobs" className="bg-white text-indigo-700 font-semibold px-5 py-2.5 rounded-lg hover:bg-indigo-50 transition-colors text-sm whitespace-nowrap">
            Browse Jobs
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={FiFileText} label="Applications" value={loading ? '...' : applications.length} color="border-indigo-500" to="/applied-jobs" />
        <StatCard icon={FiBookmark} label="Saved Jobs" value={loading ? '...' : savedJobs.length} color="border-purple-500" to="/saved-jobs" />
        <StatCard icon={FiBell} label="Unread Alerts" value={loading ? '...' : notifications.length} color="border-amber-500" to="/notifications" />
        <StatCard icon={FiTrendingUp} label="Profile Score" value={`${completion}%`} color="border-green-500" to="/edit-profile" />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Completion */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Profile Completion</h3>
          <div className="relative pt-1 mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-indigo-600">{completion}% complete</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${completion}%` }} />
            </div>
          </div>
          <ul className="space-y-2 text-sm mt-4">
            {[
              { label: 'Basic Info', done: !!user?.name },
              { label: 'Profile Photo', done: !!user?.profileImage?.url },
              { label: 'Resume', done: !!user?.resume?.url },
              { label: 'Skills Added', done: user?.skills?.length > 0 },
              { label: 'Work Experience', done: user?.experience?.length > 0 },
            ].map(({ label, done }) => (
              <li key={label} className={`flex items-center gap-2 ${done ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}`}>
                <span>{done ? '✓' : '○'}</span> {label}
              </li>
            ))}
          </ul>
          <Link to="/edit-profile" className="btn-primary w-full text-center py-2 mt-4 text-sm block">
            Complete Profile
          </Link>
        </div>

        {/* Recent Applications */}
        <div className="md:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Recent Applications</h3>
            <Link to="/applied-jobs" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">View all</Link>
          </div>
          {loading ? (
            <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-14 rounded-lg" />)}</div>
          ) : applications.length === 0 ? (
            <div className="text-center py-10">
              <FiBriefcase size={36} className="mx-auto text-gray-300 dark:text-gray-700 mb-2" />
              <p className="text-gray-500 dark:text-gray-400 text-sm">No applications yet</p>
              <Link to="/jobs" className="btn-primary inline-block mt-3 text-sm px-4 py-2">Find Jobs</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {applications.slice(0, 5).map(app => (
                <div key={app._id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{app.jobId?.title || 'Job'}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-1">
                      <FiClock size={10} /> {new Date(app.appliedDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`badge text-xs ${statusColors[app.status] || 'bg-gray-100 text-gray-600'}`}>{app.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
