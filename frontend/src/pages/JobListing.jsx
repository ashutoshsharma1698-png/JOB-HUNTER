import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchJobs } from '../redux/slices/jobSlice'
import { FiSearch, FiMapPin, FiFilter, FiBriefcase, FiClock, FiDollarSign, FiBookmark, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import api from '../services/api'
import toast from 'react-hot-toast'

const categories = ['Technology', 'Finance', 'Healthcare', 'Education', 'Marketing', 'Design', 'Sales', 'HR', 'Operations', 'Legal', 'Engineering', 'Other']
const jobTypes = ['full-time', 'part-time', 'contract', 'internship', 'freelance']
const expLevels = ['fresher', 'junior', 'mid', 'senior', 'lead', 'manager']

function JobCard({ job, onSave, savedIds }) {
  const isSaved = savedIds.includes(job._id)
  const { token } = useSelector(state => state.auth)

  return (
    <div className="card p-5 hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-700 transition-all group">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {job.companyId?.logo?.url ? (
            <img src={job.companyId.logo.url} alt={job.companyId.companyName} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xl flex-shrink-0">
              {job.companyId?.companyName?.charAt(0) || 'C'}
            </div>
          )}
          <div className="min-w-0">
            <Link to={`/jobs/${job._id}`} className="font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
              {job.title}
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{job.companyId?.companyName || 'Company'}</p>
          </div>
        </div>
        {token && (
          <button onClick={() => onSave(job._id)} title={isSaved ? 'Saved' : 'Save job'} className={`p-2 rounded-lg transition-colors flex-shrink-0 ${isSaved ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30' : 'text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30'}`}>
            <FiBookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
          <FiMapPin size={12} /> {job.location} {job.isRemote && '· Remote'}
        </span>
        <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
          <FiBriefcase size={12} /> {job.experienceLevel}
        </span>
        <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
          <FiClock size={12} /> {new Date(job.createdAt).toLocaleDateString()}
        </span>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
        <div className="flex gap-2">
          <span className="badge bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">{job.jobType}</span>
          <span className="badge bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">{job.category}</span>
        </div>
        {job.salary?.min && (
          <span className="text-sm font-semibold text-green-600 dark:text-green-400">
            ₹{(job.salary.min / 100000).toFixed(0)}-{(job.salary.max / 100000).toFixed(0)} LPA
          </span>
        )}
      </div>
    </div>
  )
}

export default function JobListing() {
  const [searchParams, setSearchParams] = useSearchParams()
  const dispatch = useDispatch()
  const { jobs, loading, total, pages } = useSelector(state => state.jobs)
  const { token, user } = useSelector(state => state.auth)
  const [savedIds, setSavedIds] = useState([])
  const [showFilters, setShowFilters] = useState(false)

  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    location: searchParams.get('location') || '',
    category: searchParams.get('category') || '',
    jobType: '',
    experienceLevel: '',
    isRemote: false,
    page: 1
  })

  useEffect(() => {
    const params = {}
    Object.entries(filters).forEach(([k, v]) => { if (v) params[k] = v })
    dispatch(fetchJobs(params))
    if (token) fetchSaved()
  }, [filters, dispatch])

  const fetchSaved = async () => {
    try {
      const res = await api.get('/saved-jobs')
      setSavedIds(res.data.savedJobs.map(s => s.jobId?._id))
    } catch {}
  }

  const handleSave = async (jobId) => {
    if (!token) return toast.error('Please login to save jobs')
    try {
      if (savedIds.includes(jobId)) {
        await api.delete(`/saved-jobs/${jobId}`)
        setSavedIds(prev => prev.filter(id => id !== jobId))
        toast.success('Job removed from saved')
      } else {
        await api.post('/saved-jobs', { jobId })
        setSavedIds(prev => [...prev, jobId])
        toast.success('Job saved!')
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error')
    }
  }

  const update = (key, val) => setFilters(prev => ({ ...prev, [key]: val, page: 1 }))

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Search Header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-6">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex items-center gap-2 flex-1 input-field">
              <FiSearch className="text-gray-400 flex-shrink-0" />
              <input value={filters.keyword} onChange={e => update('keyword', e.target.value)} placeholder="Job title or keyword" className="flex-1 bg-transparent outline-none text-sm" />
            </div>
            <div className="flex items-center gap-2 flex-1 md:max-w-xs input-field">
              <FiMapPin className="text-gray-400 flex-shrink-0" />
              <input value={filters.location} onChange={e => update('location', e.target.value)} placeholder="Location" className="flex-1 bg-transparent outline-none text-sm" />
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary flex items-center gap-2">
              <FiFilter size={16} /> Filters
            </button>
          </div>

          {showFilters && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 animate-fade-in">
              <select value={filters.category} onChange={e => update('category', e.target.value)} className="input-field text-sm">
                <option value="">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={filters.jobType} onChange={e => update('jobType', e.target.value)} className="input-field text-sm">
                <option value="">All Types</option>
                {jobTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <select value={filters.experienceLevel} onChange={e => update('experienceLevel', e.target.value)} className="input-field text-sm">
                <option value="">All Levels</option>
                {expLevels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <label className="flex items-center gap-2 cursor-pointer input-field">
                <input type="checkbox" checked={filters.isRemote} onChange={e => update('isRemote', e.target.checked)} className="accent-indigo-600" />
                <span className="text-sm">Remote Only</span>
              </label>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-5">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            {loading ? 'Loading...' : <><strong className="text-gray-900 dark:text-white">{total}</strong> jobs found</>}
          </p>
          <select className="input-field w-auto text-sm" onChange={e => update('sort', e.target.value)}>
            <option value="-createdAt">Newest First</option>
            <option value="createdAt">Oldest First</option>
          </select>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card p-5 space-y-3">
                <div className="skeleton h-4 w-3/4" />
                <div className="skeleton h-3 w-1/2" />
                <div className="skeleton h-3 w-full" />
              </div>
            ))}
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-20">
            <FiBriefcase size={48} className="mx-auto text-gray-300 dark:text-gray-700 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400">No jobs found</h3>
            <p className="text-gray-400 dark:text-gray-600 text-sm mt-1">Try adjusting your search filters</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {jobs.map(job => (
              <JobCard key={job._id} job={job} onSave={handleSave} savedIds={savedIds} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button onClick={() => update('page', filters.page - 1)} disabled={filters.page === 1} className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-800">
              <FiChevronLeft />
            </button>
            {[...Array(pages)].map((_, i) => (
              <button key={i} onClick={() => update('page', i + 1)} className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${filters.page === i + 1 ? 'bg-indigo-600 text-white' : 'border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                {i + 1}
              </button>
            ))}
            <button onClick={() => update('page', filters.page + 1)} disabled={filters.page === pages} className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-gray-800">
              <FiChevronRight />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
