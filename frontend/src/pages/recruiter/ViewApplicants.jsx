import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { FiDownload, FiMail, FiPhone, FiUser } from 'react-icons/fi'

const statuses = ['pending', 'reviewed', 'shortlisted', 'interview', 'offered', 'hired', 'rejected']
const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
  reviewed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  shortlisted: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  interview: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
  offered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  hired: 'bg-green-200 text-green-800',
  rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
}

export default function ViewApplicants() {
  const { jobId } = useParams()
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [jobTitle, setJobTitle] = useState('')

  useEffect(() => {
    api.get(`/applications/job/${jobId}`).then(res => {
      setApplications(res.data.applications || [])
    }).catch(err => toast.error(err.response?.data?.message || 'Error')).finally(() => setLoading(false))
    api.get(`/jobs/${jobId}`).then(res => setJobTitle(res.data.job?.title || '')).catch(() => {})
  }, [jobId])

  const updateStatus = async (appId, status) => {
    try {
      await api.put(`/applications/${appId}`, { status })
      setApplications(prev => prev.map(a => a._id === appId ? { ...a, status } : a))
      if (selected?._id === appId) setSelected(s => ({ ...s, status }))
      toast.success('Status updated')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed')
    }
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Applicants</h1>
          {jobTitle && <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">for: {jobTitle}</p>}
        </div>
        <span className="badge bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm px-3 py-1">{applications.length} total</span>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}</div>
      ) : applications.length === 0 ? (
        <div className="card p-12 text-center">
          <FiUser size={48} className="mx-auto text-gray-300 dark:text-gray-700 mb-3" />
          <p className="text-gray-500 dark:text-gray-400">No applicants yet</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-5 gap-5">
          {/* List */}
          <div className="md:col-span-2 space-y-3">
            {applications.map(app => (
              <div key={app._id} onClick={() => setSelected(app)} className={`card p-4 cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-700 transition-all ${selected?._id === app._id ? 'border-indigo-400 dark:border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/10' : ''}`}>
                <div className="flex items-center gap-3">
                  {app.userId?.profileImage?.url ? (
                    <img src={app.userId.profileImage.url} alt="" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 font-bold flex-shrink-0">
                      {app.userId?.name?.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-900 dark:text-white truncate">{app.userId?.name}</p>
                    <p className="text-xs text-gray-400 truncate">{app.userId?.email}</p>
                  </div>
                  <span className={`badge text-xs flex-shrink-0 ${statusColors[app.status] || ''}`}>{app.status}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Detail */}
          <div className="md:col-span-3">
            {selected ? (
              <div className="card p-6 space-y-5 sticky top-20">
                <div className="flex items-start gap-4">
                  {selected.userId?.profileImage?.url ? (
                    <img src={selected.userId.profileImage.url} alt="" className="w-16 h-16 rounded-full object-cover" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 text-2xl font-bold">
                      {selected.userId?.name?.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{selected.userId?.name}</h3>
                    {selected.userId?.headline && <p className="text-sm text-indigo-600 dark:text-indigo-400">{selected.userId.headline}</p>}
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><FiMail size={11} />{selected.userId?.email}</span>
                      {selected.userId?.phone && <span className="flex items-center gap-1"><FiPhone size={11} />{selected.userId.phone}</span>}
                    </div>
                  </div>
                </div>

                {selected.userId?.skills?.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {selected.userId.skills.map((s, i) => (
                        <span key={i} className="badge bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs">{s}</span>
                      ))}
                    </div>
                  </div>
                )}

                {selected.coverLetter && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cover Letter</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg leading-relaxed">{selected.coverLetter}</p>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  {selected.userId?.resume?.url && (
                    <a href={selected.userId.resume.url} target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2 text-sm py-2">
                      <FiDownload size={15} /> Download Resume
                    </a>
                  )}
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Update Status</p>
                  <div className="flex flex-wrap gap-2">
                    {statuses.map(s => (
                      <button key={s} onClick={() => updateStatus(selected._id, s)} className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors border ${selected.status === s ? statusColors[s] + ' border-transparent' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-indigo-300'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-gray-400">Applied: {new Date(selected.appliedDate).toLocaleString()}</p>
              </div>
            ) : (
              <div className="card p-12 text-center">
                <FiUser size={40} className="mx-auto text-gray-300 dark:text-gray-700 mb-3" />
                <p className="text-gray-500 dark:text-gray-400 text-sm">Select an applicant to view details</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
