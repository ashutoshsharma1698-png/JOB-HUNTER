import { useEffect, useState } from 'react'
import api from '../../services/api'
import { FiBell, FiCheck, FiCheckCircle } from 'react-icons/fi'
import toast from 'react-hot-toast'

const typeIcons = { application: '📋', status: '🔄', job: '💼', system: '⚙️', alert: '🔔' }

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/notifications').then(res => setNotifications(res.data.notifications || [])).finally(() => setLoading(false))
  }, [])

  const markRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`)
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, readStatus: true } : n))
    } catch {}
  }

  const markAllRead = async () => {
    try {
      await api.put('/notifications/mark-all-read')
      setNotifications(prev => prev.map(n => ({ ...n, readStatus: true })))
      toast.success('All marked as read')
    } catch {}
  }

  const unread = notifications.filter(n => !n.readStatus).length

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
          {unread > 0 && <span className="badge bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm px-2.5 py-0.5">{unread} new</span>}
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="btn-secondary flex items-center gap-2 text-sm py-2">
            <FiCheckCircle size={15} /> Mark all read
          </button>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
      ) : notifications.length === 0 ? (
        <div className="card p-12 text-center">
          <FiBell size={48} className="mx-auto text-gray-300 dark:text-gray-700 mb-3" />
          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400">No notifications</h3>
          <p className="text-gray-400 text-sm mt-1">You're all caught up!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map(notif => (
            <div key={notif._id} className={`card p-4 flex items-start gap-3 transition-all ${!notif.readStatus ? 'border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-900/10' : ''}`}>
              <span className="text-xl flex-shrink-0 mt-0.5">{typeIcons[notif.type] || '🔔'}</span>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${!notif.readStatus ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                  {notif.message}
                </p>
                <p className="text-xs text-gray-400 mt-1">{new Date(notif.createdAt).toLocaleString()}</p>
              </div>
              {!notif.readStatus && (
                <button onClick={() => markRead(notif._id)} className="p-1.5 text-indigo-600 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 rounded-lg flex-shrink-0" title="Mark as read">
                  <FiCheck size={15} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
