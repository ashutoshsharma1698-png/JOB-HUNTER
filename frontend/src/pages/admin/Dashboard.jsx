import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import { FiUsers, FiBriefcase, FiFileText, FiHome, FiTrendingUp, FiArrowRight } from 'react-icons/fi'

function StatCard({ icon: Icon, label, value, color, to }) {
  return (
    <Link to={to} className={`card p-5 flex items-center gap-4 hover:shadow-md transition-all group border-l-4 ${color}`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${color.replace('border-', 'bg-')}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value ?? '...'}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      </div>
      <FiArrowRight className="ml-auto text-gray-400 group-hover:text-indigo-600 transition-colors" />
    </Link>
  )
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [recentUsers, setRecentUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/admin/dashboard').then(res => {
      setStats(res.data.stats)
      setRecentUsers(res.data.recentUsers || [])
    }).finally(() => setLoading(false))
  }, [])

  const roleColors = { jobseeker: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300', recruiter: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300', admin: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">Admin Dashboard 🛡️</h1>
        <p className="text-gray-400 mt-1">Full platform overview and management</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={FiUsers} label="Total Users" value={loading ? null : stats?.totalUsers} color="border-indigo-500" to="/admin/users" />
        <StatCard icon={FiBriefcase} label="Total Jobs" value={loading ? null : stats?.totalJobs} color="border-purple-500" to="/admin/jobs" />
        <StatCard icon={FiFileText} label="Applications" value={loading ? null : stats?.totalApplications} color="border-green-500" to="/admin/users" />
        <StatCard icon={FiHome} label="Companies" value={loading ? null : stats?.totalCompanies} color="border-amber-500" to="/admin/users" />
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <div className="card p-5">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">User Breakdown</h3>
          {loading ? <div className="skeleton h-32 rounded" /> : (
            <div className="space-y-3">
              {[
                { label: 'Job Seekers', value: stats?.jobSeekers, color: 'bg-blue-500', total: stats?.totalUsers },
                { label: 'Recruiters', value: stats?.recruiters, color: 'bg-purple-500', total: stats?.totalUsers },
                { label: 'Active Jobs', value: stats?.activeJobs, color: 'bg-green-500', total: stats?.totalJobs },
              ].map(({ label, value, color, total }) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-400">{label}</span>
                    <span className="font-medium text-gray-900 dark:text-white">{value}</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2">
                    <div className={`${color} h-2 rounded-full transition-all`} style={{ width: total ? `${Math.min(100, (value / total) * 100)}%` : '0%' }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="md:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Recent Registrations</h3>
            <Link to="/admin/users" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">Manage →</Link>
          </div>
          {loading ? (
            <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-12 rounded-lg" />)}</div>
          ) : (
            <div className="space-y-3">
              {recentUsers.map(u => (
                <div key={u._id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 font-bold text-sm flex-shrink-0">
                    {u.name?.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{u.name}</p>
                    <p className="text-xs text-gray-400 truncate">{u.email}</p>
                  </div>
                  <span className={`badge text-xs ${roleColors[u.role]}`}>{u.role}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
