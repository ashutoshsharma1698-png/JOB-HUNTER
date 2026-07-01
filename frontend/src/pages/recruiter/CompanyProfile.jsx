import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import api from '../../services/api'
import toast from 'react-hot-toast'
import { FiUpload, FiGlobe, FiMail, FiPhone } from 'react-icons/fi'

const sizes = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+']
const industries = ['Technology', 'Finance', 'Healthcare', 'Education', 'Marketing', 'Design', 'Manufacturing', 'Retail', 'Other']

export default function CompanyProfile() {
  const [company, setCompany] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingLogo, setUploadingLogo] = useState(false)
  const [isNew, setIsNew] = useState(false)

  const { register, handleSubmit, reset } = useForm()

  useEffect(() => {
    api.get('/company/me/profile')
      .then(res => { setCompany(res.data.company); reset(res.data.company) })
      .catch(() => setIsNew(true))
      .finally(() => setLoading(false))
  }, [reset])

  const onSubmit = async (data) => {
    setSaving(true)
    try {
      let res
      if (isNew) res = await api.post('/company', data)
      else res = await api.put('/company/me/profile', data)
      setCompany(res.data.company)
      setIsNew(false)
      toast.success('Company profile saved!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleLogoUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const formData = new FormData()
    formData.append('logo', file)
    setUploadingLogo(true)
    try {
      const res = await api.put('/company/me/logo', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      setCompany(prev => ({ ...prev, logo: res.data.logo }))
      toast.success('Logo updated!')
    } catch { toast.error('Logo upload failed') }
    finally { setUploadingLogo(false) }
  }

  if (loading) return <div className="space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>

  return (
    <div className="max-w-2xl mx-auto space-y-5 animate-fade-in">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        {isNew ? 'Set Up Company Profile' : 'Company Profile'}
      </h1>

      {isNew && (
        <div className="card p-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <p className="text-blue-700 dark:text-blue-300 text-sm">ℹ️ Create your company profile to start posting jobs.</p>
        </div>
      )}

      {/* Logo */}
      {!isNew && (
        <div className="card p-6 flex items-center gap-5">
          {company?.logo?.url ? (
            <img src={company.logo.url} alt="Company Logo" className="w-20 h-20 rounded-2xl object-cover border border-gray-200 dark:border-gray-700" />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-4xl font-bold text-indigo-600">
              {company?.companyName?.charAt(0)}
            </div>
          )}
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">{company?.companyName}</p>
            <label className="cursor-pointer btn-secondary flex items-center gap-2 text-sm mt-2 w-fit">
              <FiUpload size={14} /> {uploadingLogo ? 'Uploading...' : 'Upload Logo'}
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" disabled={uploadingLogo} />
            </label>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-4">
        <div>
          <label className="label">Company Name *</label>
          <input {...register('companyName', { required: true })} className="input-field" placeholder="Your Company Inc." />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Industry</label>
            <select {...register('industry')} className="input-field">
              <option value="">Select industry</option>
              {industries.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Company Size</label>
            <select {...register('companySize')} className="input-field">
              <option value="">Select size</option>
              {sizes.map(s => <option key={s} value={s}>{s} employees</option>)}
            </select>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Location</label>
            <input {...register('location')} className="input-field" placeholder="e.g. Bangalore, India" />
          </div>
          <div>
            <label className="label">Founded Year</label>
            <input {...register('foundedYear')} type="number" className="input-field" placeholder="e.g. 2010" />
          </div>
        </div>
        <div>
          <label className="label flex items-center gap-1"><FiGlobe size={14} /> Website</label>
          <input {...register('website')} className="input-field" placeholder="https://yourcompany.com" />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label flex items-center gap-1"><FiMail size={14} /> Contact Email</label>
            <input {...register('email')} type="email" className="input-field" placeholder="hr@company.com" />
          </div>
          <div>
            <label className="label flex items-center gap-1"><FiPhone size={14} /> Phone</label>
            <input {...register('phone')} className="input-field" placeholder="+91 ..." />
          </div>
        </div>
        <div>
          <label className="label">Company Description</label>
          <textarea {...register('description')} rows={5} className="input-field resize-none" placeholder="Tell candidates about your company culture, mission and values..." />
        </div>
        <button type="submit" disabled={saving} className="btn-primary w-full py-3">
          {saving ? 'Saving...' : isNew ? 'Create Company Profile' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}
