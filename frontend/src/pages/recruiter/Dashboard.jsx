import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import api from '../../services/api'
import { FiBriefcase, FiUsers, FiEye, FiPlusCircle, FiArrowRight, FiClock } from 'react-icons/fi'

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

export default function RecruiterDashboard() {
  const { user } = useSelector(state => state.auth)
  const [jobs, setJobs] = useState([])
  const [company, setCompany] = useState(null)
  const [loading, setLoading] = useState(true)
  const [totalApplicants, setTotalApplicants] = useState(0)

  useEffect(() => {
    Promise.all([
      api.get('/jobs/my-jobs'),
      api.get('/company/me/profile').catch(() => ({ data: { company: null } })),
    ]).then(([jobsRes, companyRes]) => {
      setJobs(jobsRes.data.jobs || [])
      setCompany(companyRes.data.company)
      const total = (jobsRes.data.jobs || []).reduce((sum, j) => sum + (j.applicationsCount || 0), 0)
      setTotalApplicants(total)
    }).finally(() => setLoading(false))
  }, [])

  const activeJobs = jobs.filter(j => j.isActive).length
  const totalViews = jobs.reduce((sum, j) => sum + (j.views || 0), 0)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold">Recruiter Dashboard 🏢</h1>
            <p className="text-purple-100 mt-1">Manage your job postings and find top talent</p>
          </div>
          <Link to="/recruiter/create-job" className="bg-white text-purple-700 font-semibold px-5 py-2.5 rounded-lg hover:bg-purple-50 transition-colors text-sm flex items-center gap-2 whitespace-nowrap">
            <FiPlusCircle size={16} /> Post a Job
          </Link>
        </div>
      </div>

      {/* Company Setup Warning */}
      {!loading && !company && (
        <div className="card p-4 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-amber-800 dark:text-amber-300">⚠️ Set up your company profile</p>
            <p className="text-sm text-amber-700 dark:text-amber-400">You need a company profile to post jobs</p>
          </div>
          <Link to="/recruiter/company" className="btn-primary text-sm px-4 py-2 whitespace-nowrap">Setup Now</Link>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={FiBriefcase} label="Active Jobs" value={loading ? '...' : activeJobs} color="border-indigo-500" to="/recruiter/manage-jobs" />
        <StatCard icon={FiUsers} label="Total Applicants" value={loading ? '...' : totalApplicants} color="border-purple-500" to="/recruiter/manage-jobs" />
        <StatCard icon={FiEye} label="Total Views" value={loading ? '...' : totalViews} color="border-blue-500" to="/recruiter/manage-jobs" />
        <StatCard icon={FiBriefcase} label="Total Jobs" value={loading ? '...' : jobs.length} color="border-green-500" to="/recruiter/manage-jobs" />
      </div>

      {/* Recent Jobs */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">Recent Job Posts</h3>
          <Link to="/recruiter/manage-jobs" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">View all</Link>
        </div>
        {loading ? (
          <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-16 rounded-lg" />)}</div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-10">
            <FiBriefcase size={36} className="mx-auto text-gray-300 dark:text-gray-700 mb-2" />
            <p className="text-gray-500 text-sm">No jobs posted yet</p>
            <Link to="/recruiter/create-job" className="btn-primary inline-block mt-3 text-sm px-4 py-2">Post Your First Job</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {jobs.slice(0, 5).map(job => (
              <div key={job._id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800 gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{job.title}</p>
                  <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><FiUsers size={10} /> {job.applicationsCount || 0} applicants</span>
                    <span className="flex items-center gap-1"><FiEye size={10} /> {job.views || 0} views</span>
                    <span className="flex items-center gap-1"><FiClock size={10} /> {new Date(job.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`badge text-xs ${job.isActive ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' : 'bg-gray-100 text-gray-500'}`}>
                    {job.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <Link to={`/recruiter/applicants/${job._id}`} className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">View →</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
