import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { FiEdit, FiMapPin, FiPhone, FiMail, FiLinkedin, FiGithub, FiGlobe, FiDownload } from 'react-icons/fi'

export default function Profile() {
  const { user } = useSelector(state => state.auth)

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h1>
        <Link to="/edit-profile" className="btn-primary flex items-center gap-2"><FiEdit size={16} /> Edit Profile</Link>
      </div>

      {/* Header Card */}
      <div className="card p-6">
        <div className="flex items-start gap-5">
          {user?.profileImage?.url ? (
            <img src={user.profileImage.url} alt={user.name} className="w-24 h-24 rounded-full object-cover border-4 border-indigo-100 dark:border-indigo-900" />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold">
              {user?.name?.charAt(0)}
            </div>
          )}
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
            {user?.headline && <p className="text-indigo-600 dark:text-indigo-400 font-medium mt-0.5">{user.headline}</p>}
            <div className="flex flex-wrap gap-3 mt-3 text-sm text-gray-500 dark:text-gray-400">
              {user?.location && <span className="flex items-center gap-1"><FiMapPin size={14} />{user.location}</span>}
              {user?.phone && <span className="flex items-center gap-1"><FiPhone size={14} />{user.phone}</span>}
              <span className="flex items-center gap-1"><FiMail size={14} />{user?.email}</span>
            </div>
            <div className="flex gap-3 mt-3">
              {user?.linkedIn && <a href={user.linkedIn} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700"><FiLinkedin size={18} /></a>}
              {user?.github && <a href={user.github} target="_blank" rel="noopener noreferrer" className="text-gray-700 dark:text-gray-300 hover:text-gray-900"><FiGithub size={18} /></a>}
              {user?.portfolio && <a href={user.portfolio} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-700"><FiGlobe size={18} /></a>}
            </div>
          </div>
          {user?.resume?.url && (
            <a href={user.resume.url} target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2 text-sm">
              <FiDownload size={16} /> Resume
            </a>
          )}
        </div>
        {user?.about && (
          <div className="mt-5 pt-5 border-t border-gray-100 dark:border-gray-800">
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{user.about}</p>
          </div>
        )}
      </div>

      {/* Skills */}
      {user?.skills?.length > 0 && (
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {user.skills.map((skill, i) => (
              <span key={i} className="badge bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 text-sm">{skill}</span>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {user?.experience?.length > 0 && (
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Experience</h3>
          <div className="space-y-4">
            {user.experience.map((exp, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 flex-shrink-0 font-bold">{exp.company?.charAt(0)}</div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{exp.jobTitle}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{exp.company} · {exp.location}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {exp.startDate ? new Date(exp.startDate).getFullYear() : ''} – {exp.currentlyWorking ? 'Present' : exp.endDate ? new Date(exp.endDate).getFullYear() : ''}
                  </p>
                  {exp.description && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{exp.description}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {user?.education?.length > 0 && (
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Education</h3>
          <div className="space-y-4">
            {user.education.map((edu, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 flex-shrink-0">🎓</div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{edu.degree} in {edu.fieldOfStudy}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{edu.institution}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{edu.startYear} – {edu.endYear}</p>
                  {edu.grade && <p className="text-xs text-gray-400">Grade: {edu.grade}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {(!user?.skills?.length && !user?.experience?.length && !user?.education?.length) && (
        <div className="card p-8 text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-3">Your profile looks a bit empty.</p>
          <Link to="/edit-profile" className="btn-primary">Complete Your Profile</Link>
        </div>
      )}
    </div>
  )
}
