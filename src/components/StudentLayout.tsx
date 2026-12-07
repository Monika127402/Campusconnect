
import { useState } from 'react'
import {
  LayoutDashboard,
  Search,
  CalendarDays,
  Bell,
  UserRound,
  Menu,
  X,
  LogOut,
  GraduationCap,
} from 'lucide-react'

import StudentDashboard from '../pages/StudentDashboard'
import FindFaculty from '../pages/FindFaculty'
import MyAppointments from '../pages/MyAppointments'
import Notifications from '../pages/Notifications'
import MyProfile from '../pages/MyProfile'

type Page =
  | 'Overview'
  | 'Find Faculty'
  | 'My Appointments'
  | 'Notifications'
  | 'My Profile'

const navigation = [
  { name: 'Overview' as Page, icon: LayoutDashboard },
  { name: 'Find Faculty' as Page, icon: Search },
  { name: 'My Appointments' as Page, icon: CalendarDays },
  { name: 'Notifications' as Page, icon: Bell },
  { name: 'My Profile' as Page, icon: UserRound },
]

function StudentLayout() {
  const [activePage, setActivePage] = useState<Page>('Overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavigation = (page: string) => {
    if (navigation.some((item) => item.name === page)) {
      setActivePage(page as Page)
      setMobileMenuOpen(false)
    }
  }

  const renderPage = () => {
    switch (activePage) {
      case 'Overview':
        return <StudentDashboard onNavigate={handleNavigation} />

      case 'Find Faculty':
        return <FindFaculty />

      case 'My Appointments':
        return <MyAppointments />

      case 'Notifications':
        return <Notifications />

      case 'My Profile':
        return <MyProfile />

      default:
        return <StudentDashboard onNavigate={handleNavigation} />
    }
  }

  const handleLogout = () => {
    alert('Logout functionality will be connected with Firebase authentication.')
  }

  return (
    <div className="min-h-screen bg-[#F4F7FB]">

      {/* Mobile Header */}
      <header className="fixed top-0 z-40 flex w-full items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#159B8A]">
            <GraduationCap size={24} className="text-white" />
          </div>

          <div>
            <h1 className="text-lg font-bold text-[#142B49]">
              CampusConnect
            </h1>
            <p className="text-xs text-slate-500">
              Student Portal
            </p>
          </div>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-[#142B49] hover:bg-slate-100"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#142B49] text-white transition-transform duration-300 ${
          mobileMenuOpen
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >

        {/* Original CampusConnect Branding */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#159B8A]">
            <GraduationCap size={26} className="text-white" />
          </div>

          <div>
            <h1 className="text-xl font-bold text-white">
              CampusConnect
            </h1>
            <p className="text-xs text-blue-200">
              Student Portal
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.name

            return (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.name)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#159B8A] text-white shadow-lg shadow-black/10'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            )
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-white/10 p-4">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#159B8A]">
              <GraduationCap size={21} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                Student Account
              </p>
              <p className="text-xs text-slate-400">
                CampusConnect
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-red-500/10 hover:text-red-300"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen pt-16 lg:ml-72 lg:pt-0">
        <div className="min-h-screen p-4 sm:p-6 lg:p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  )
}

export default StudentLayout
