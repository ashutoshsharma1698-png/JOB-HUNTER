import { Link } from 'react-router-dom'
import { FiBriefcase, FiTarget, FiHeart, FiZap } from 'react-icons/fi'

export function About() {
  return (
    <div className="pt-16 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20 px-4 text-center">
        <h1 className="text-4xl font-extrabold mb-4">About </h1>
        <p className="text-indigo-100 text-lg max-w-2xl mx-auto">We're on a mission to connect talented professionals with the world's best companies and opportunities.</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Why ?</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4"> was founded with a simple idea: job searching should be easy, transparent, and empowering. We built a platform where job seekers and recruiters can connect seamlessly.</p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">With thousands of job listings across all industries and experience levels, we're India's fastest-growing job portal.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: FiBriefcase, title: '50,000+', desc: 'Job Listings' },
              { icon: FiTarget, title: '5,000+', desc: 'Companies' },
              { icon: FiHeart, title: '10,000+', desc: 'Hires Monthly' },
              { icon: FiZap, title: '98%', desc: 'User Satisfaction' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={desc} className="card p-5 text-center">
                <Icon className="mx-auto mb-2 text-indigo-600" size={24} />
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{title}</p>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center card p-10 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-indigo-200 dark:border-indigo-800">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Ready to find your next opportunity?</h2>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/register" className="btn-primary px-6 py-2.5">Get Started</Link>
            <Link to="/jobs" className="btn-secondary px-6 py-2.5">Browse Jobs</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
