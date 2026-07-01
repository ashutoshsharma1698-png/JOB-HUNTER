import { Outlet } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { closeSidebar } from '../redux/slices/uiSlice'
import Navbar from '../components/common/Navbar'
import Sidebar from '../components/common/Sidebar'

export default function DashboardLayout() {
  const { sidebarOpen } = useSelector(state => state.ui)
  const dispatch = useDispatch()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />
      <div className="flex">
        {/* Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={() => dispatch(closeSidebar())} />
        )}
        <Sidebar />
        <main className="flex-1 lg:ml-64 p-6 mt-16 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
