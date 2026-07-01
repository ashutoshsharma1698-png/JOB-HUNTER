import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { FiPlusCircle, FiTrash2 } from 'react-icons/fi'

const categories = ['Technology', 'Finance', 'Healthcare', 'Education', 'Marketing', 'Design', 'Sales', 'HR', 'Operations', 'Legal', 'Engineering', 'Other']
const jobTypes = ['full-time', 'part-time', 'contract', 'internship', 'freelance']
const expLevels = ['fresher', 'junior', 'mid', 'senior', 'lead', 'manager']

export default function CreateJob() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [requirements, setRequirements] = useState([''])
  const [skills, setSkills] = useState([''])
  const [skillInput, setSkillInput] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { isRemote: false, openings: 1, 'salary.currency': 'INR', 'salary.period': 'yearly' }
  })

  const onSubmit = async (data) => {
    const cleanReqs = requirements.filter(r => r.trim())
    const cleanSkills = skills.filter(s => s.trim())
    const payload = {
      ...data,
      requirements: cleanReqs,
      skills: cleanSkills,
      salary: { min: Number(data.salaryMin) || 0, max: Number(data.salaryMax) || 0, currency: 'INR', period: 'yearly' },
    }
    delete payload.salaryMin
    delete payload.salaryMax
    setLoading(true)
    try {
      await api.post('/jobs', payload)
      toast.success('Job posted successfully!')
      navigate('/recruiter/manage-jobs')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post job')
    } finally {
      setLoading(false)
    }
  }

  const addRow = (arr, setArr) => setArr([...arr, ''])
  const updateRow = (arr, setArr, i, val) => { const n = [...arr]; n[i] = val; setArr(n) }
  const removeRow = (arr, setArr, i) => setArr(arr.filter((_, idx) => idx !== i))

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Post a New Job</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Basic Info */}
        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-900 dark:text-white text-lg">Basic Information</h2>
          <div>
            <label className="label">Job Title *</label>
            <input {...register('title', { required: 'Title is required' })} placeholder="e.g. Senior React Developer" className="input-field" />
            {errors.title && <p className="error-msg">{errors.title.message}</p>}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Category *</label>
              <select {...register('category', { required: true })} className="input-field">
                <option value="">Select category</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <p className="error-msg">Required</p>}
            </div>
            <div>
              <label className="label">Job Type *</label>
              <select {...register('jobType', { required: true })} className="input-field">
                <option value="">Select type</option>
                {jobTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Experience Level *</label>
              <select {...register('experienceLevel', { required: true })} className="input-field">
                <option value="">Select level</option>
                {expLevels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Number of Openings</label>
              <input {...register('openings')} type="number" min="1" className="input-field" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Location *</label>
              <input {...register('location', { required: true })} placeholder="e.g. Bangalore, India" className="input-field" />
            </div>
            <div>
              <label className="label">Application Deadline</label>
              <input {...register('deadline')} type="date" className="input-field" />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" {...register('isRemote')} className="accent-indigo-600 w-4 h-4" />
            <span className="text-sm text-gray-700 dark:text-gray-300">This is a remote position</span>
          </label>
        </div>

        {/* Salary */}
        <div className="card p-6 space-y-4">
          <h2 className="font-semibold text-gray-900 dark:text-white text-lg">Salary (Annual in ₹)</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Minimum Salary</label>
              <input {...register('salaryMin')} type="number" placeholder="e.g. 500000" className="input-field" />
            </div>
            <div>
              <label className="label">Maximum Salary</label>
              <input {...register('salaryMax')} type="number" placeholder="e.g. 1200000" className="input-field" />
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="card p-6">
          <h2 className="font-semibold text-gray-900 dark:text-white text-lg mb-4">Job Description *</h2>
          <textarea {...register('description', { required: 'Description is required' })} rows={6} placeholder="Describe the role, responsibilities, and what you're looking for..." className="input-field resize-none" />
          {errors.description && <p className="error-msg">{errors.description.message}</p>}
        </div>

        {/* Requirements */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900 dark:text-white text-lg">Requirements</h2>
            <button type="button" onClick={() => addRow(requirements, setRequirements)} className="text-sm text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline">
              <FiPlusCircle size={15} /> Add
            </button>
          </div>
          <div className="space-y-3">
            {requirements.map((req, i) => (
              <div key={i} className="flex gap-2">
                <input value={req} onChange={e => updateRow(requirements, setRequirements, i, e.target.value)} placeholder={`Requirement ${i + 1}`} className="input-field flex-1" />
                {requirements.length > 1 && (
                  <button type="button" onClick={() => removeRow(requirements, setRequirements, i)} className="p-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><FiTrash2 size={16} /></button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900 dark:text-white text-lg">Required Skills</h2>
            <button type="button" onClick={() => addRow(skills, setSkills)} className="text-sm text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline">
              <FiPlusCircle size={15} /> Add
            </button>
          </div>
          <div className="space-y-3">
            {skills.map((skill, i) => (
              <div key={i} className="flex gap-2">
                <input value={skill} onChange={e => updateRow(skills, setSkills, i, e.target.value)} placeholder={`e.g. React, Node.js`} className="input-field flex-1" />
                {skills.length > 1 && (
                  <button type="button" onClick={() => removeRow(skills, setSkills, i)} className="p-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><FiTrash2 size={16} /></button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4 pb-6">
          <button type="submit" disabled={loading} className="btn-primary flex-1 py-3 text-base">
            {loading ? 'Publishing...' : '🚀 Publish Job'}
          </button>
          <button type="button" onClick={() => navigate('/recruiter/manage-jobs')} className="btn-secondary px-6">Cancel</button>
        </div>
      </form>
    </div>
  )
}
