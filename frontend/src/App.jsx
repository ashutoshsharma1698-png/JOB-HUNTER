import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

// Layouts
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'

// Public Pages
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import JobListing from './pages/JobListing'
import JobDetails from './pages/JobDetails'

// Auth Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'

// JobSeeker Pages
import SeekerDashboard from './pages/jobseeker/Dashboard'
import Profile from './pages/jobseeker/Profile'
import EditProfile from './pages/jobseeker/EditProfile'
import AppliedJobs from './pages/jobseeker/AppliedJobs'
import SavedJobs from './pages/jobseeker/SavedJobs'
import Notifications from './pages/jobseeker/Notifications'

// Recruiter Pages
import RecruiterDashboard from './pages/recruiter/Dashboard'
import CreateJob from './pages/recruiter/CreateJob'
import ManageJobs from './pages/recruiter/ManageJobs'
import ViewApplicants from './pages/recruiter/ViewApplicants'
import CompanyProfile from './pages/recruiter/CompanyProfile'

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
import UserManagement from './pages/admin/UserManagement'
import JobManagement from './pages/admin/JobManagement'

// Route Guards
const PrivateRoute = ({ children, roles }) => {
  const { user, token } = useSelector(state => state.auth)
  if (!token || !user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

const PublicOnlyRoute = ({ children }) => {
  const { token } = useSelector(state => state.auth)
  return token ? <Navigate to="/" replace /> : children
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/jobs" element={<JobListing />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
        </Route>

        {/* Auth Routes */}
        <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
        <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* Job Seeker Routes */}
        <Route element={<PrivateRoute roles={['jobseeker']}><DashboardLayout /></PrivateRoute>}>
          <Route path="/dashboard" element={<SeekerDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/applied-jobs" element={<AppliedJobs />} />
          <Route path="/saved-jobs" element={<SavedJobs />} />
          <Route path="/notifications" element={<Notifications />} />
        </Route>

        {/* Recruiter Routes */}
        <Route element={<PrivateRoute roles={['recruiter']}><DashboardLayout /></PrivateRoute>}>
          <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
          <Route path="/recruiter/create-job" element={<CreateJob />} />
          <Route path="/recruiter/manage-jobs" element={<ManageJobs />} />
          <Route path="/recruiter/applicants/:jobId" element={<ViewApplicants />} />
          <Route path="/recruiter/company" element={<CompanyProfile />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<PrivateRoute roles={['admin']}><DashboardLayout /></PrivateRoute>}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/jobs" element={<JobManagement />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
