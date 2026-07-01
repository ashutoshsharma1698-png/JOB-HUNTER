import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useForm } from 'react-hook-form'
import { updateProfile, updateUser } from '../../redux/slices/authSlice'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { FiUser, FiUpload, FiPlusCircle, FiTrash2, FiLock } from 'react-icons/fi'

export default function EditProfile() {
  const dispatch = useDispatch()
  const { user, loading } = useSelector(state => state.auth)
  const [uploading, setUploading] = useState({ image: false, resume: false })
  const [skills, setSkills] = useState(user?.skills || [])
  const [skillInput, setSkillInput] = useState('')
  const [activeTab, setActiveTab] = useState('basic')
  const [pwData, setPwData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      phone: user?.phone || '',
      headline: user?.headline || '',
      about: user?.about || '',
      location: user?.location || '',
      linkedIn: user?.linkedIn || '',
      github: user?.github || '',
      portfolio: user?.portfolio || '',
    }
  })

  useEffect(() => { reset({ name: user?.name, phone: user?.phone, headline: user?.headline, about: user?.about, location: user?.location, linkedIn: user?.linkedIn, github: user?.github, portfolio: user?.portfolio }) }, [user, reset])

  const onSubmit = async (data) => {
    await dispatch(updateProfile({ ...data, skills }))
    toast.success('Profile updated successfully!')
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const formData = new FormData()
    formData.append('image', file)
    setUploading(p => ({ ...p, image: true }))
    try {
      const res = await api.put('/users/profile-image', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      dispatch(updateUser({ profileImage: res.data.profileImage }))
      toast.success('Profile image updated!')
    } catch (err) {
      toast.error('Failed to upload image')
    } finally {
      setUploading(p => ({ ...p, image: false }))
    }
  }

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const formData = new FormData()
    formData.append('resume', file)
    setUploading(p => ({ ...p, resume: true }))
    try {
      const res = await api.put('/users/resume', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      dispatch(updateUser({ resume: res.data.resume }))
      toast.success('Resume uploaded!')
    } catch (err) {
      toast.error('Failed to upload resume')
    } finally {
      setUploading(p => ({ ...p, resume: false }))
    }
  }

  const addSkill = () => {
    const s = skillInput.trim()
    if (s && !skills.includes(s)) { setSkills([...skills, s]); setSkillInput('') }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (pwData.newPassword !== pwData.confirmPassword) return toast.error('Passwords do not match')
    try {
      await api.put('/users/change-password', { currentPassword: pwData.currentPassword, newPassword: pwData.newPassword })
      toast.success('Password changed!')
      setPwData({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed')
    }
  }

  const tabs = [{ id: 'basic', label: 'Basic Info' }, { id: 'uploads', label: 'Photo & Resume' }, { id: 'skills', label: 'Skills' }, { id: 'password', label: 'Password' }]

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-in">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Profile</h1>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${activeTab === t.id ? 'bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Basic Info */}
      {activeTab === 'basic' && (
        <div className="card p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="label">Full Name *</label>
                <input {...register('name', { required: true })} className="input-field" />
              </div>
              <div>
                <label className="label">Phone</label>
                <input {...register('phone')} placeholder="+91 9876543210" className="input-field" />
              </div>
            </div>
            <div>
              <label className="label">Professional Headline</label>
              <input {...register('headline')} placeholder="e.g. Senior React Developer" className="input-field" />
            </div>
            <div>
              <label className="label">About</label>
              <textarea {...register('about')} rows={4} placeholder="Tell recruiters about yourself..." className="input-field resize-none" />
            </div>
            <div>
              <label className="label">Location</label>
              <input {...register('location')} placeholder="e.g. Bangalore, India" className="input-field" />
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="label">LinkedIn</label>
                <input {...register('linkedIn')} placeholder="linkedin.com/in/..." className="input-field" />
              </div>
              <div>
                <label className="label">GitHub</label>
                <input {...register('github')} placeholder="github.com/..." className="input-field" />
              </div>
              <div>
                <label className="label">Portfolio</label>
                <input {...register('portfolio')} placeholder="yoursite.com" className="input-field" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      )}

      {/* Uploads */}
      {activeTab === 'uploads' && (
        <div className="card p-6 space-y-6">
          {/* Profile Image */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Profile Photo</h3>
            <div className="flex items-center gap-5">
              {user?.profileImage?.url ? (
                <img src={user.profileImage.url} alt="Profile" className="w-20 h-20 rounded-full object-cover border-2 border-indigo-200" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 text-3xl font-bold">
                  {user?.name?.charAt(0)}
                </div>
              )}
              <label className="cursor-pointer btn-secondary flex items-center gap-2">
                <FiUpload size={16} /> {uploading.image ? 'Uploading...' : 'Upload Photo'}
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={uploading.image} />
              </label>
            </div>
            <p className="text-xs text-gray-400 mt-2">JPG, PNG or WebP. Max 5MB.</p>
          </div>

          {/* Resume */}
          <div className="border-t border-gray-100 dark:border-gray-800 pt-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Resume / CV</h3>
            {user?.resume?.url && (
              <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg mb-4">
                <span className="text-2xl">📄</span>
                <div>
                  <p className="text-sm font-medium text-green-700 dark:text-green-300">{user.resume.fileName || 'Resume uploaded'}</p>
                  <a href={user.resume.url} target="_blank" rel="noopener noreferrer" className="text-xs text-green-600 dark:text-green-400 hover:underline">View Resume</a>
                </div>
              </div>
            )}
            <label className="cursor-pointer btn-secondary flex items-center gap-2 w-fit">
              <FiUpload size={16} /> {uploading.resume ? 'Uploading...' : 'Upload Resume'}
              <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} className="hidden" disabled={uploading.resume} />
            </label>
            <p className="text-xs text-gray-400 mt-2">PDF, DOC, or DOCX. Max 10MB.</p>
          </div>
        </div>
      )}

      {/* Skills */}
      {activeTab === 'skills' && (
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Skills</h3>
          <div className="flex gap-2 mb-4">
            <input value={skillInput} onChange={e => setSkillInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())} placeholder="e.g. React, Python, SQL" className="input-field flex-1" />
            <button onClick={addSkill} className="btn-primary px-4">Add</button>
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {skills.map((skill, i) => (
              <span key={i} className="flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 rounded-full text-sm">
                {skill}
                <button onClick={() => setSkills(skills.filter((_, idx) => idx !== i))} className="hover:text-red-500 transition-colors">
                  <FiTrash2 size={12} />
                </button>
              </span>
            ))}
          </div>
          <button onClick={() => dispatch(updateProfile({ skills })).then(() => toast.success('Skills saved!'))} className="btn-primary px-6">Save Skills</button>
        </div>
      )}

      {/* Password */}
      {activeTab === 'password' && (
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Change Password</h3>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            {['currentPassword', 'newPassword', 'confirmPassword'].map(field => (
              <div key={field}>
                <label className="label">{field === 'currentPassword' ? 'Current Password' : field === 'newPassword' ? 'New Password' : 'Confirm New Password'}</label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input type="password" value={pwData[field]} onChange={e => setPwData(p => ({ ...p, [field]: e.target.value }))} className="input-field pl-10" required />
                </div>
              </div>
            ))}
            <button type="submit" className="btn-primary w-full py-3">Update Password</button>
          </form>
        </div>
      )}
    </div>
  )
}
