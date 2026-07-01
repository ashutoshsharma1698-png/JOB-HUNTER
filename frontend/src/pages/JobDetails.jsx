import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchJob } from '../redux/slices/jobSlice'
import { FiMapPin, FiBriefcase, FiClock, FiDollarSign, FiUsers, FiCalendar, FiExternalLink, FiBookmark, FiShare2 } from 'react-icons/fi'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function JobDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { currentJob: job, loading } = useSelector(state => state.jobs)
  const { user, token } = useSelector(state => state.auth)
  const [applying, setApplying] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [hasApplied, setHasApplied] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => { dispatch(fetchJob(id)) }, [id, dispatch])

  useEffect(() => {
    if (token && job) {
      checkApplicationStatus()
      checkSavedStatus()
    }
  }, [job, token])

  const checkApplicationStatus = async () => {
    try {
      const res = await api.get('/applications')
      const applied = res.data.applications?.some(a => a.jobId?._id === id || a.jobId === id)
      setHasApplied(applied)
    } catch {}
  }

  const checkSavedStatus = async () => {
    try {
      const res = await api.get('/saved-jobs')
      const saved = res.data.savedJobs?.some(s => s.jobId?._id === id || s.jobId === id)
      setIsSaved(saved)
    } catch {}
  }

  const handleApply = async () => {
    if (!token) return navigate('/login')
    if (user?.role !== 'jobseeker') return toast.error('Only job seekers can apply')
    if (!user?.resume?.url) return toast.error('Please upload your resume first from your profile')
    setShowApplyModal(true)
  }

  const submitApplication = async () => {
    setApplying(true)
    try {
      await api.post('/applications', { jobId: id, coverLetter })
      setHasApplied(true)
      setShowApplyModal(false)
      toast.success('Application submitted successfully!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Application failed')
    } finally {
      setApplying(false)
    }
  }

  const handleSave = async () => {
    if (!token) return navigate('/login')
    try {
      if (isSaved) {
        await api.delete(`/saved-jobs/${id}`)
        setIsSaved(false)
        toast.success('Job removed from saved')
      } else {
        await api.post('/saved-jobs', { jobId: id })
        setIsSaved(true)
        toast.success('Job saved!')
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error')
    }
  }

  if (loading) return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 card p-6 space-y-4">
          {[...Array(6)].map((_, i) => <div key={i} className={`skeleton h-4 ${i === 0 ? 'w-3/4' : 'w-full'}`} />)}
        </div>
        <div className="card p-6 space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-4 w-full" />)}
        </div>
      </div>
    </div>
  )

  if (!job) return (
    <div className="pt-20 text-center"><p className="text-gray-500">Job not found.</p></div>
  )

  const statusColors = { 'full-time': 'bg-blue-100 text-blue-700', 'part-time': 'bg-yellow-100 text-yellow-700', 'contract': 'bg-orange-100 text-orange-700', 'internship': 'bg-green-100 text-green-700', 'freelance': 'bg-purple-100 text-purple-700' }

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-5">
            {/* Header */}
            <div className="card p-6">
              <div className="flex items-start gap-4">
                {job.companyId?.logo?.url ? (
                  <img src={job.companyId.logo.url} alt={job.companyId.companyName} className="w-16 h-16 rounded-xl object-cover" />
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 font-bold text-2xl">
                    {job.companyId?.companyName?.charAt(0)}
                  </div>
                )}
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{job.title}</h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">{job.companyId?.companyName}</p>
                  <div className="flex flex-wrap gap-3 mt-3">
                    <span className="flex items-center gap-1 text-sm text-gray-500"><FiMapPin size={14} />{job.location}{job.isRemote && ' · Remote'}</span>
                    <span className={`badge dark:opacity-90 ${statusColors[job.jobType] || 'bg-gray-100 text-gray-700'}`}>{job.jobType}</span>
                    <span className="badge bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">{job.category}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                {hasApplied ? (
                  <button disabled className="btn-primary flex-1 py-3 opacity-70 cursor-not-allowed">✓ Applied</button>
                ) : (
                  <button onClick={handleApply} className="btn-primary flex-1 py-3">Apply Now</button>
                )}
                <button onClick={handleSave} className={`btn-secondary px-4 py-3 ${isSaved ? 'text-indigo-600 border-indigo-300' : ''}`}>
                  <FiBookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
                </button>
                <button onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!') }} className="btn-secondary px-4 py-3">
                  <FiShare2 size={18} />
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Job Description</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">{job.description}</p>
            </div>

            {/* Requirements */}
            {job.requirements?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Requirements</h2>
                <ul className="space-y-2">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                      <span className="text-indigo-500 mt-1">•</span> {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Skills */}
            {job.skills?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Required Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, i) => (
                    <span key={i} className="badge bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 text-sm">{skill}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Company Info */}
            {job.companyId && (
              <div className="card p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">About {job.companyId.companyName}</h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{job.companyId.description || 'No description available.'}</p>
                {job.companyId.website && (
                  <a href={job.companyId.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 text-sm mt-3 hover:underline">
                    Visit Website <FiExternalLink size={14} />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="card p-5">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Job Overview</h3>
              <div className="space-y-3">
                {[
                  { icon: FiBriefcase, label: 'Experience', value: job.experienceLevel },
                  { icon: FiUsers, label: 'Openings', value: `${job.openings || 1} positions` },
                  { icon: FiClock, label: 'Job Type', value: job.jobType },
                  { icon: FiMapPin, label: 'Location', value: job.location },
                  { icon: FiCalendar, label: 'Posted', value: new Date(job.createdAt).toLocaleDateString() },
                  ...(job.deadline ? [{ icon: FiCalendar, label: 'Deadline', value: new Date(job.deadline).toLocaleDateString() }] : []),
                  ...(job.salary?.min ? [{ icon: FiDollarSign, label: 'Salary', value: `₹${(job.salary.min/100000).toFixed(0)}-${(job.salary.max/100000).toFixed(0)} LPA` }] : []),
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                      <Icon size={15} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-5 bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800">
              <p className="text-sm text-indigo-800 dark:text-indigo-300 font-medium mb-1">👁 {job.views} views</p>
              <p className="text-sm text-indigo-700 dark:text-indigo-400">👥 {job.applicationsCount} applicants</p>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="card p-6 w-full max-w-md shadow-2xl animate-slide-up">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Apply for {job.title}</h3>
            <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-sm text-green-700 dark:text-green-300">✓ Resume: {user?.resume?.fileName || 'Uploaded'}</p>
            </div>
            <div className="mb-4">
              <label className="label">Cover Letter (optional)</label>
              <textarea
                value={coverLetter}
                onChange={e => setCoverLetter(e.target.value)}
                rows={5}
                placeholder="Tell the recruiter why you're a great fit..."
                className="input-field resize-none"
              />
            </div>
            <div className="flex gap-3">
              <button onClick={submitApplication} disabled={applying} className="btn-primary flex-1 py-2.5">
                {applying ? 'Submitting...' : 'Submit Application'}
              </button>
              <button onClick={() => setShowApplyModal(false)} className="btn-secondary px-5">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
