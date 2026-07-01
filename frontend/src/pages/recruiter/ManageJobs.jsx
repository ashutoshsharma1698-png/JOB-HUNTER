import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import { FiEdit, FiTrash2, FiUsers, FiEye, FiPlusCircle } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function ManageJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/jobs/my-jobs').then(res => setJobs(res.data.jobs || [])).finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id) => {
    if (!confirm('Delete this job? This cannot be undone.')) return
    try {
      await api.delete(`/jobs/${id}`)
      setJobs(prev => prev.filter(j => j._id !== id))
      toast.success('Job deleted')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed')
    }
  }

  const toggleStatus = async (job) => {
    try {
      await api.put(`/jobs/${job._id}`, { isActive: !job.isActive })
      setJobs(prev => prev.map(j => j._id === job._id ? { ...j, isActive: !j.isActive } : j))
      toast.success(`Job ${!job.isActive ? 'activated' : 'deactivated'}`)
    } catch {
      toast.error('Failed to update status')
    }
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Jobs</h1>
        <Link to="/recruiter/create-job" className="btn-primary flex items-center gap-2"><FiPlusCircle size={16} /> Post Job</Link>
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-24 rounded-xl" />)}</div>
      ) : jobs.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">No jobs posted yet</p>
          <Link to="/recruiter/create-job" className="btn-primary">Post Your First Job</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map(job => (
            <div key={job._id} className="card p-5 hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{job.title}</h3>
                    <span className={`badge text-xs ${job.isActive ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' : 'bg-gray-100 text-gray-500'}`}>
                      {job.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
                    <span className="badge bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">{job.jobType}</span>
                    <span className="badge bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">{job.category}</span>
                    <span>📍 {job.location}</span>
                    <span>📅 {new Date(job.createdAt).toLocaleDateString()}</span>
                    {job.deadline && <span>⏰ Deadline: {new Date(job.deadline).toLocaleDateString()}</span>}
                  </div>
                  <div className="flex gap-4 mt-3 text-sm">
                    <span className="flex items-center gap-1 text-gray-500"><FiUsers size={14} /> {job.applicationsCount || 0} applicants</span>
                    <span className="flex items-center gap-1 text-gray-500"><FiEye size={14} /> {job.views || 0} views</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link to={`/recruiter/applicants/${job._id}`} className="btn-secondary flex items-center gap-1.5 text-sm py-2 px-3">
                    <FiUsers size={14} /> Applicants
                  </Link>
                  <button onClick={() => toggleStatus(job)} className={`text-xs px-3 py-2 rounded-lg font-medium transition-colors ${job.isActive ? 'bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-900/30 dark:text-amber-300' : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300'}`}>
                    {job.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                  <button onClick={() => handleDelete(job._id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
