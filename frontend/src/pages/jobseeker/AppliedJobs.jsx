import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import { FiBriefcase, FiClock, FiMapPin, FiXCircle } from 'react-icons/fi'
import toast from 'react-hot-toast'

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

export default function AppliedJobs() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    api.get('/applications').then(res => setApplications(res.data.applications || [])).finally(() => setLoading(false))
  }, [])

  const handleWithdraw = async (id) => {
    if (!confirm('Withdraw this application?')) return
    try {
      await api.delete(`/applications/${id}`)
      setApplications(prev => prev.map(a => a._id === id ? { ...a, status: 'withdrawn' } : a))
      toast.success('Application withdrawn')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error')
    }
  }

  const filtered = filter === 'all' ? applications : applications.filter(a => a.status === filter)
  const statuses = ['all', ...new Set(applications.map(a => a.status))]

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Applied Jobs</h1>
        <span className="badge bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm px-3 py-1">{applications.length} total</span>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {statuses.map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${filter === s ? 'bg-indigo-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-24 rounded-xl" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <FiBriefcase size={48} className="mx-auto text-gray-300 dark:text-gray-700 mb-3" />
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400">No applications found</h3>
          <Link to="/jobs" className="btn-primary inline-block mt-4">Browse Jobs</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(app => (
            <div key={app._id} className="card p-5 hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  {app.companyId?.logo?.url ? (
                    <img src={app.companyId.logo.url} alt="" className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 font-bold text-xl flex-shrink-0">
                      {app.companyId?.companyName?.charAt(0) || 'C'}
                    </div>
                  )}
                  <div className="min-w-0">
                    <Link to={`/jobs/${app.jobId?._id}`} className="font-semibold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                      {app.jobId?.title || 'Job Title'}
                    </Link>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{app.companyId?.companyName || 'Company'}</p>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-400">
                      {app.jobId?.location && <span className="flex items-center gap-1"><FiMapPin size={11} />{app.jobId.location}</span>}
                      <span className="flex items-center gap-1"><FiClock size={11} />Applied {new Date(app.appliedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <span className={`badge text-xs px-2.5 py-1 capitalize ${statusColors[app.status] || 'bg-gray-100 text-gray-600'}`}>{app.status}</span>
                  {app.status !== 'withdrawn' && app.status !== 'hired' && app.status !== 'rejected' && (
                    <button onClick={() => handleWithdraw(app._id)} className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1">
                      <FiXCircle size={13} /> Withdraw
                    </button>
                  )}
                </div>
              </div>
              {/* Status Timeline */}
              {app.statusHistory?.length > 1 && (
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Status History</p>
                  <div className="flex flex-wrap gap-2">
                    {app.statusHistory.map((h, i) => (
                      <div key={i} className="flex items-center gap-1 text-xs text-gray-400">
                        {i > 0 && <span>→</span>}
                        <span className={`badge ${statusColors[h.status] || ''} text-xs`}>{h.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
