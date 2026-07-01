import { Link } from 'react-router-dom'
import { FiBriefcase, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-400">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl mb-3">
              <FiBriefcase size={22} />
              <span></span>
            </Link>
            <p className="text-sm leading-relaxed">Your gateway to thousands of job opportunities. Connect with top companies and build your career.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">For Job Seekers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/jobs" className="hover:text-white transition-colors">Browse Jobs</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Create Account</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">For Recruiters</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/register" className="hover:text-white transition-colors">Post Jobs</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Why </Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">© 2024 . All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors"><FiGithub size={18} /></a>
            <a href="#" className="hover:text-white transition-colors"><FiLinkedin size={18} /></a>
            <a href="#" className="hover:text-white transition-colors"><FiTwitter size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
