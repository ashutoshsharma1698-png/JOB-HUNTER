import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import { FiBookmark, FiMapPin, FiBriefcase, FiTrash2 } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/saved-jobs').then(res => setSavedJobs(res.data.savedJobs || [])).finally(() => setLoading(false))
  }, [])

  const handleRemove = async (jobId) => {
    try {
      await api.delete(`/saved-jobs/${jobId}`)
      setSavedJobs(prev => prev.filter(s => s.jobId?._id !== jobId))
      toast.success('Removed from saved')
    } catch { toast.error('Error removing job') }
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Saved Jobs</h1>
        <span className="badge bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm px-3 py-1">{savedJobs.length} saved</span>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-36 rounded-xl" />)}</div>
      ) : savedJobs.length === 0 ? (
        <div className="card p-12 text-center">
          <FiBookmark size={48} className="mx-auto text-gray-300 dark:text-gray-700 mb-3" />
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400">No saved jobs yet</h3>
          <p className="text-gray-400 dark:text-gray-600 text-sm mt-1">Save jobs to apply later</p>
          <Link to="/jobs" className="btn-primary inline-block mt-4">Browse Jobs</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {savedJobs.map(({ _id, jobId }) => (
            jobId && (
              <div key={_id} className="card p-5 hover:shadow-md transition-all group">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    {jobId.companyId?.logo?.url ? (
                      <img src={jobId.companyId.logo.url} alt="" className="w-11 h-11 rounded-xl object-cover flex-shrink-0" />
                    ) : (
                      <div className="w-11 h-11 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 font-bold flex-shrink-0">
                        {jobId.companyId?.companyName?.charAt(0) || 'C'}
                      </div>
                    )}
                    <div className="min-w-0">
                      <Link to={`/jobs/${jobId._id}`} className="font-semibold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors line-clamp-1">
                        {jobId.title}
                      </Link>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{jobId.companyId?.companyName}</p>
                    </div>
                  </div>
                  <button onClick={() => handleRemove(jobId._id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors flex-shrink-0">
                    <FiTrash2 size={16} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="flex items-center gap-1 text-xs text-gray-400"><FiMapPin size={11} />{jobId.location}</span>
                  <span className="flex items-center gap-1 text-xs text-gray-400"><FiBriefcase size={11} />{jobId.jobType}</span>
                </div>
                <div className="flex gap-2 mt-4">
                  <Link to={`/jobs/${jobId._id}`} className="btn-primary flex-1 text-center py-2 text-sm">View Job</Link>
                </div>
              </div>
            )
          ))}
        </div>
      )}
    </div>
  )
}
