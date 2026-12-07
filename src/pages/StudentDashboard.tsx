
import { useState } from 'react'
import {
  Search,
  Bell,
  Clock,
  Users,
  CheckCircle2,
  ArrowUpRight,
  MapPin,
  ChevronRight,
  CalendarDays,
} from 'lucide-react'

type StudentDashboardProps = {
  onNavigate?: (page: string) => void
}

const faculty = [
  {
    name: 'Dr. Ananya Rao',
    designation: 'Associate Professor',
    department: 'Computer Science',
    subjects: 'AI, Machine Learning',
    cabin: 'Block A · 204',
    status: 'Available',
    initials: 'AR',
    color: 'bg-teal-100 text-teal-800',
    updated: '5 min ago',
    nextSlot: '11:30 AM',
  },
  {
    name: 'Prof. Rahul Sharma',
    designation: 'Assistant Professor',
    department: 'Information Science',
    subjects: 'Data Structures, DBMS',
    cabin: 'Block B · 112',
    status: 'Busy',
    initials: 'RS',
    color: 'bg-blue-100 text-blue-800',
    updated: '10 min ago',
    nextSlot: '12:15 PM',
  },
  {
    name: 'Dr. Priya Nair',
    designation: 'Professor',
    department: 'Computer Science',
    subjects: 'Cloud Computing, Networks',
    cabin: 'Block A · 310',
    status: 'Estimated Available',
    initials: 'PN',
    color: 'bg-purple-100 text-purple-800',
    updated: '15 min ago',
    nextSlot: '1:00 PM',
  },
]

function StudentDashboard({ onNavigate }: StudentDashboardProps) {
  const [search, setSearch] = useState('')

  const filteredFaculty = faculty.filter((person) =>
    `${person.name} ${person.department} ${person.subjects}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-dashboard text-navy">
      {/* Page Header */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-8">
        <div>
          <h2 className="text-lg font-bold">Overview</h2>
          <p className="text-sm text-slate-500">
            PES College of Engineering
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate?.('Notifications')}
            className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100"
          >
            <Bell size={21} />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
          </button>

          <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-800">
              GM
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold">Gowthami</p>
              <p className="text-xs text-slate-500">Student</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-7 p-5 md:p-8">
        {/* Welcome */}
        <section className="rounded-2xl bg-gradient-to-r from-navy to-[#205477] p-7 text-white shadow-sm md:p-9">
          <p className="text-sm text-blue-100">Student Dashboard</p>

          <h2 className="mt-2 text-2xl font-bold md:text-3xl">
            Welcome back, Gowthami! 👋
          </h2>

          <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
            Find your faculty, check their availability and schedule
            appointments easily from one place.
          </p>

          <button
            onClick={() => onNavigate?.('Find Faculty')}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Find Faculty <ArrowUpRight size={17} />
          </button>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: 'Total Faculty',
              value: '48',
              icon: Users,
              color: 'bg-blue-50 text-blue-700',
            },
            {
              label: 'Available Now',
              value: '12',
              icon: CheckCircle2,
              color: 'bg-teal-50 text-teal-700',
            },
            {
              label: 'Upcoming Meetings',
              value: '02',
              icon: CalendarDays,
              color: 'bg-purple-50 text-purple-700',
            },
            {
              label: 'Pending Requests',
              value: '01',
              icon: Clock,
              color: 'bg-amber-50 text-amber-700',
            },
          ].map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <div className={`rounded-xl p-2.5 ${stat.color}`}>
                    <Icon size={20} />
                  </div>
                </div>

                <p className="mt-4 text-3xl font-bold">{stat.value}</p>
              </div>
            )
          })}
        </section>

        {/* Faculty Availability */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold">Faculty Availability</h3>
              <p className="mt-1 text-sm text-slate-500">
                Check who is available on campus
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                className="absolute left-3 top-3 text-slate-400"
                size={18}
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search faculty or department..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-teal"
              />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {filteredFaculty.map((person) => (
              <div
                key={person.name}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-bold ${person.color}`}
                  >
                    {person.initials}
                  </div>

                  <div>
                    <h4 className="font-semibold">{person.name}</h4>
                    <p className="text-sm text-slate-500">
                      {person.designation} · {person.department}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {person.subjects}
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin size={13} /> {person.cabin}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                  <div>
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        person.status === 'Available'
                          ? 'bg-green-100 text-green-700'
                          : person.status === 'Busy'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {person.status}
                    </span>

                    <p className="mt-2 text-xs text-slate-500">
                      Next slot: {person.nextSlot}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Updated {person.updated}
                    </p>
                  </div>

                  <button
                    onClick={() => onNavigate?.('Find Faculty')}
                    className="flex items-center gap-1 rounded-lg border border-teal px-3 py-2 text-xs font-semibold text-teal hover:bg-teal-50"
                  >
                    View details <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            ))}

            {filteredFaculty.length === 0 && (
              <p className="py-8 text-center text-sm text-slate-500">
                No faculty found.
              </p>
            )}
          </div>
        </section>

        <footer className="pb-4 text-center text-xs text-slate-400">
          CampusConnect · Student Portal · PES College of Engineering
        </footer>
      </div>
    </div>
  )
}

export default StudentDashboard
