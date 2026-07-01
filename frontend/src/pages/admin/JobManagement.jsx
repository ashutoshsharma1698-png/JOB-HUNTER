import { useEffect, useState } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { FiTrash2, FiSearch, FiMapPin, FiEye, FiUsers } from 'react-icons/fi'

export default function JobManagement() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [total, setTotal] = useState(0)

  useEffect(() => { fetchJobs() }, [])

  const fetchJobs = () => {
    setLoading(true)
    api.get('/admin/jobs', { params: { search } })
      .then(res => { setJobs(res.data.jobs || []); setTotal(res.data.total || 0) })
      .finally(() => setLoading(false))
  }

  const deleteJob = async (id) => {
    if (!confirm('Delete this job permanently?')) return
    try {
      await api.delete(`/admin/jobs/${id}`)
      setJobs(prev => prev.filter(j => j._id !== id))
      toast.success('Job deleted')
    } catch (err) { toast.error(err.response?.data?.message || 'Error') }
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Job Management</h1>
        <span className="text-sm text-gray-500">{total} total jobs</span>
      </div>

      <div className="card p-4">
        <form onSubmit={e => { e.preventDefault(); fetchJobs() }} className="flex gap-2">
          <div className="flex items-center gap-2 input-field flex-1">
            <FiSearch className="text-gray-400" size={16} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search jobs..." className="bg-transparent outline-none flex-1 text-sm" />
          </div>
          <button type="submit" className="btn-primary px-4">Search</button>
        </form>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Job</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">Company</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden lg:table-cell">Stats</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>{[...Array(5)].map((__, j) => <td key={j} className="px-5 py-4"><div className="skeleton h-4 rounded" /></td>)}</tr>
                ))
              ) : jobs.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-10 text-gray-400">No jobs found</td></tr>
              ) : jobs.map(job => (
                <tr key={job._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-900 dark:text-white">{job.title}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5"><FiMapPin size={10} />{job.location}</p>
                    <span className="badge text-xs bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 mt-1">{job.jobType}</span>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <p className="text-sm text-gray-700 dark:text-gray-300">{job.companyId?.companyName || '—'}</p>
                    <p className="text-xs text-gray-400">{job.recruiterId?.name || '—'}</p>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <div className="flex flex-col gap-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><FiEye size={11} /> {job.views || 0} views</span>
                      <span className="flex items-center gap-1"><FiUsers size={11} /> {job.applicationsCount || 0} applicants</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`badge text-xs ${job.isActive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' : 'bg-gray-100 text-gray-500'}`}>
                      {job.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button onClick={() => deleteJob(job._id)} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                      <FiTrash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
