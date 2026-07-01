import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { FiSearch, FiMapPin, FiBriefcase, FiUsers, FiTrendingUp, FiArrowRight, FiCheckCircle } from 'react-icons/fi'

const stats = [
  { label: 'Jobs Posted', value: '50,000+', icon: FiBriefcase },
  { label: 'Companies', value: '5,000+', icon: FiUsers },
  { label: 'Hired Monthly', value: '10,000+', icon: FiTrendingUp },
]

const categories = [
  { name: 'Technology', count: '12,500+', emoji: '💻' },
  { name: 'Finance', count: '4,200+', emoji: '💰' },
  { name: 'Healthcare', count: '3,800+', emoji: '🏥' },
  { name: 'Marketing', count: '5,600+', emoji: '📈' },
  { name: 'Design', count: '3,200+', emoji: '🎨' },
  { name: 'Education', count: '2,900+', emoji: '📚' },
  { name: 'Engineering', count: '8,100+', emoji: '⚙️' },
  { name: 'Sales', count: '6,300+', emoji: '🤝' },
]

const featuredJobs = [
  { title: 'Senior React Developer', company: 'TechCorp India', location: 'Bangalore', type: 'Full-time', salary: '₹20-30 LPA', logo: '🏢' },
  { title: 'Product Manager', company: 'StartupHub', location: 'Mumbai', type: 'Full-time', salary: '₹25-35 LPA', logo: '🚀' },
  { title: 'UI/UX Designer', company: 'DesignStudio', location: 'Remote', type: 'Contract', salary: '₹15-22 LPA', logo: '🎨' },
  { title: 'Data Scientist', company: 'Analytics Pro', location: 'Hyderabad', type: 'Full-time', salary: '₹18-28 LPA', logo: '📊' },
]

export default function Home() {
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (keyword) params.set('keyword', keyword)
    if (location) params.set('location', location)
    navigate(`/jobs?${params.toString()}`)
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative max-w-5xl mx-auto px-4 py-24 text-center">
          <span className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            🚀 India's #1 Job Portal
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Find Your Dream Job <br />
            <span className="text-yellow-300">Today</span>
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Connect with top companies, discover opportunities that match your skills, and take the next step in your career.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="bg-white rounded-2xl p-2 shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto">
            <div className="flex items-center gap-3 flex-1 px-4 py-2">
              <FiSearch className="text-gray-400 flex-shrink-0" size={20} />
              <input
                type="text"
                value={keyword}
                onChange={e => setKeyword(e.target.value)}
                placeholder="Job title, keywords, or company"
                className="flex-1 text-gray-900 placeholder-gray-400 outline-none text-sm"
              />
            </div>
            <div className="hidden md:block w-px bg-gray-200" />
            <div className="flex items-center gap-3 flex-1 px-4 py-2">
              <FiMapPin className="text-gray-400 flex-shrink-0" size={20} />
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="City or remote"
                className="flex-1 text-gray-900 placeholder-gray-400 outline-none text-sm"
              />
            </div>
            <button type="submit" className="btn-primary px-8 py-3 text-base whitespace-nowrap">
              Search Jobs
            </button>
          </form>

          <p className="mt-5 text-indigo-200 text-sm">
            Popular: <span className="text-white font-medium">React Developer, Python, Data Science, Product Manager, DevOps</span>
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-4 py-10">
          <div className="grid grid-cols-3 gap-6 text-center">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <Icon size={24} />
                </div>
                <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Browse by Category</h2>
          <p className="text-gray-500 dark:text-gray-400">Explore opportunities across various industries</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(({ name, count, emoji }) => (
            <Link
              key={name}
              to={`/jobs?category=${name}`}
              className="card p-5 text-center hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-md transition-all duration-200 group"
            >
              <div className="text-3xl mb-3">{emoji}</div>
              <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{count} jobs</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Featured Jobs</h2>
              <p className="text-gray-500 dark:text-gray-400">Hand-picked opportunities from top companies</p>
            </div>
            <Link to="/jobs" className="hidden md:flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-medium hover:gap-3 transition-all">
              View all jobs <FiArrowRight />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {featuredJobs.map((job, i) => (
              <Link to="/jobs" key={i} className="card p-5 hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-700 transition-all group">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{job.logo}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{job.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{job.company}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-3">
                      <span className="flex items-center gap-1 text-xs text-gray-500"><FiMapPin size={12} />{job.location}</span>
                      <span className="badge bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">{job.type}</span>
                      <span className="text-sm font-medium text-green-600 dark:text-green-400">{job.salary}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">How  Works</h2>
          <p className="text-gray-500 dark:text-gray-400">Three simple steps to your next opportunity</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: '01', title: 'Create Your Profile', desc: 'Sign up and build your professional profile with your skills, experience, and resume.', icon: '👤' },
            { step: '02', title: 'Discover Jobs', desc: 'Browse thousands of jobs or let our smart search find the perfect match for you.', icon: '🔍' },
            { step: '03', title: 'Apply & Get Hired', desc: 'Apply with one click, track your applications, and land your dream job.', icon: '🎯' },
          ].map(({ step, title, desc, icon }) => (
            <div key={step} className="text-center">
              <div className="text-4xl mb-4">{icon}</div>
              <div className="inline-block bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-bold px-3 py-1 rounded-full mb-3">
                Step {step}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="max-w-5xl mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-indigo-100 text-lg mb-8">Join thousands of professionals who found their dream jobs through .</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="bg-white text-indigo-700 font-semibold px-8 py-3 rounded-lg hover:bg-indigo-50 transition-colors">
              Get Started Free
            </Link>
            <Link to="/jobs" className="border border-white/50 text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors">
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
