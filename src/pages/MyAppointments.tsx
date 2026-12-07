
import { useState } from 'react'
import {
  CalendarDays,
  Clock,
  MapPin,
  Search,
  XCircle,
  CheckCircle2,
  AlertCircle,
  Plus,
} from 'lucide-react'

type Appointment = {
  id: number
  faculty: string
  department: string
  date: string
  time: string
  purpose: string
  location: string
  status: 'Pending' | 'Approved' | 'Rejected' | 'Rescheduled' | 'Completed' | 'Cancelled'
}

const initialAppointments: Appointment[] = [
  {
    id: 1,
    faculty: 'Dr. Ananya Rao',
    department: 'Computer Science',
    date: '2026-12-09',
    time: '11:30 AM',
    purpose: 'Project discussion',
    location: 'Block A · 204',
    status: 'Approved',
  },
  {
    id: 2,
    faculty: 'Prof. Rahul Sharma',
    department: 'Information Science',
    date: '2026-12-10',
    time: '12:15 PM',
    purpose: 'Doubt clarification',
    location: 'Block B · 112',
    status: 'Pending',
  },
  {
    id: 3,
    faculty: 'Dr. Priya Nair',
    department: 'Computer Science',
    date: '2026-12-05',
    time: '10:00 AM',
    purpose: 'Academic guidance',
    location: 'Block A · 310',
    status: 'Completed',
  },
  {
    id: 4,
    faculty: 'Prof. Kiran Kumar',
    department: 'Electronics',
    date: '2026-12-04',
    time: '2:00 PM',
    purpose: 'Subject discussion',
    location: 'Block C · 105',
    status: 'Rejected',
  },
]

const statusStyles: Record<Appointment['status'], string> = {
  Pending: 'bg-amber-100 text-amber-700',
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
  Rescheduled: 'bg-blue-100 text-blue-700',
  Completed: 'bg-purple-100 text-purple-700',
  Cancelled: 'bg-slate-100 text-slate-600',
}

function MyAppointments() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [cancelId, setCancelId] = useState<number | null>(null)

  const filters = ['All', 'Pending', 'Approved', 'Rejected', 'Rescheduled', 'Completed', 'Cancelled']

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesStatus =
      activeFilter === 'All' || appointment.status === activeFilter

    const matchesSearch =
      `${appointment.faculty} ${appointment.department} ${appointment.purpose}`
        .toLowerCase()
        .includes(search.toLowerCase())

    return matchesStatus && matchesSearch
  })

  const updateStatus = (id: number, status: Appointment['status']) => {
    setAppointments((previous) =>
      previous.map((appointment) =>
        appointment.id === id ? { ...appointment, status } : appointment,
      ),
    )
    setCancelId(null)
  }

  const counts = {
    All: appointments.length,
    Pending: appointments.filter((a) => a.status === 'Pending').length,
    Approved: appointments.filter((a) => a.status === 'Approved').length,
    Completed: appointments.filter((a) => a.status === 'Completed').length,
  }

  return (
    <div className="min-h-screen space-y-7 bg-dashboard p-5 text-navy md:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">Student Portal / Appointments</p>
          <h1 className="mt-2 text-2xl font-bold md:text-3xl">My Appointments</h1>
          <p className="mt-2 text-sm text-slate-500">
            View and manage your faculty meeting requests.
          </p>
        </div>

        <button
          onClick={() => alert('You can book an appointment from the Find Faculty page.')}
          className="flex items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
        >
          <Plus size={18} /> New Appointment
        </button>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total Appointments', value: counts.All, icon: CalendarDays },
          { label: 'Pending Requests', value: counts.Pending, icon: Clock },
          { label: 'Approved Meetings', value: counts.Approved, icon: CheckCircle2 },
          { label: 'Completed Meetings', value: counts.Completed, icon: CheckCircle2 },
        ].map((item) => {
          const Icon = item.icon
          return (
            <div key={item.label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{item.label}</p>
                <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700">
                  <Icon size={20} />
                </div>
              </div>
              <p className="mt-4 text-3xl font-bold">{item.value}</p>
            </div>
          )
        })}
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-lg font-bold">Appointment History</h2>
            <p className="mt-1 text-sm text-slate-500">
              Track the status of all your appointment requests.
            </p>
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search size={18} className="absolute left-3 top-3 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search appointments..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-teal"
            />
          </div>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition ${
                activeFilter === filter
                  ? 'bg-navy text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-4">
          {filteredAppointments.map((appointment) => (
            <article
              key={appointment.id}
              className="rounded-xl border border-slate-100 p-4 md:p-5"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <h3 className="font-bold">{appointment.faculty}</h3>
                  <p className="mt-1 text-sm text-slate-500">{appointment.department}</p>
                  <p className="mt-3 text-sm text-slate-700">
                    Purpose: {appointment.purpose}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <CalendarDays size={14} /> {appointment.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {appointment.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> {appointment.location}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[appointment.status]}`}>
                    {appointment.status}
                  </span>

                  {['Pending', 'Approved', 'Rescheduled'].includes(appointment.status) && (
                    <button
                      onClick={() => setCancelId(appointment.id)}
                      className="flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      <XCircle size={15} /> Cancel
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}

          {filteredAppointments.length === 0 && (
            <div className="py-12 text-center">
              <AlertCircle className="mx-auto text-slate-300" size={35} />
              <h3 className="mt-3 font-semibold">No appointments found</h3>
              <p className="mt-1 text-sm text-slate-500">
                Try another search or status filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {cancelId !== null && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-bold">Cancel appointment?</h3>
            <p className="mt-2 text-sm text-slate-500">
              Are you sure you want to cancel this appointment?
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setCancelId(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold"
              >
                Keep
              </button>
              <button
                onClick={() => updateStatus(cancelId, 'Cancelled')}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MyAppointments
