
import { useMemo, useState } from 'react'
import {
  Search,
  MapPin,
  Clock,
  CalendarDays,
  Filter,
  Users,
  X,
} from 'lucide-react'

type Faculty = {
  id: number
  name: string
  designation: string
  department: string
  subjects: string[]
  cabin: string
  status: 'Available' | 'Busy' | 'Estimated Available' | 'Estimated Busy'
  nextSlot: string
  updated: string
  initials: string
}

const facultyData: Faculty[] = [
  {
    id: 1,
    name: 'Dr. Ananya Rao',
    designation: 'Associate Professor',
    department: 'Computer Science',
    subjects: ['Artificial Intelligence', 'Machine Learning'],
    cabin: 'Block A · 204',
    status: 'Available',
    nextSlot: '11:30 AM',
    updated: '5 min ago',
    initials: 'AR',
  },
  {
    id: 2,
    name: 'Prof. Rahul Sharma',
    designation: 'Assistant Professor',
    department: 'Information Science',
    subjects: ['Data Structures', 'DBMS'],
    cabin: 'Block B · 112',
    status: 'Busy',
    nextSlot: '12:15 PM',
    updated: '10 min ago',
    initials: 'RS',
  },
  {
    id: 3,
    name: 'Dr. Priya Nair',
    designation: 'Professor',
    department: 'Computer Science',
    subjects: ['Cloud Computing', 'Computer Networks'],
    cabin: 'Block A · 310',
    status: 'Estimated Available',
    nextSlot: '1:00 PM',
    updated: '15 min ago',
    initials: 'PN',
  },
  {
    id: 4,
    name: 'Prof. Kiran Kumar',
    designation: 'Assistant Professor',
    department: 'Electronics',
    subjects: ['Digital Electronics', 'Microprocessors'],
    cabin: 'Block C · 105',
    status: 'Estimated Busy',
    nextSlot: '2:00 PM',
    updated: '20 min ago',
    initials: 'KK',
  },
  {
    id: 5,
    name: 'Dr. Meera Joshi',
    designation: 'Associate Professor',
    department: 'Mathematics',
    subjects: ['Engineering Mathematics', 'Statistics'],
    cabin: 'Block D · 210',
    status: 'Available',
    nextSlot: '12:00 PM',
    updated: '3 min ago',
    initials: 'MJ',
  },
]

const departments = [
  'All Departments',
  'Computer Science',
  'Information Science',
  'Electronics',
  'Mathematics',
]

const statusStyles: Record<Faculty['status'], string> = {
  Available: 'bg-green-100 text-green-700',
  Busy: 'bg-red-100 text-red-700',
  'Estimated Available': 'bg-blue-100 text-blue-700',
  'Estimated Busy': 'bg-amber-100 text-amber-700',
}

function FindFaculty() {
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All Departments')
  const [availability, setAvailability] = useState('All')
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null)

  const filteredFaculty = useMemo(() => {
    return facultyData.filter((person) => {
      const query = search.toLowerCase()

      const matchesSearch =
        `${person.name} ${person.department} ${person.subjects.join(' ')} ${person.cabin}`
          .toLowerCase()
          .includes(query)

      const matchesDepartment =
        department === 'All Departments' || person.department === department

      const matchesAvailability =
        availability === 'All' || person.status === availability

      return matchesSearch && matchesDepartment && matchesAvailability
    })
  }, [search, department, availability])

  return (
    <div className="min-h-screen bg-dashboard text-navy">
      {/* Page header */}
      <header className="border-b border-slate-200 bg-white px-5 py-4 md:px-8">
        <h1 className="text-lg font-bold">Find Faculty</h1>
        <p className="text-sm text-slate-500">
          PES College of Engineering · Student Portal
        </p>
      </header>

      <main className="mx-auto max-w-7xl space-y-7 p-5 md:p-8">
        <div>
          <p className="text-sm font-medium text-teal">
            STUDENT PORTAL / FACULTY
          </p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">
            Find Faculty
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Search faculty members and check their campus availability.
          </p>
        </div>

        {/* Search and filters */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative">
              <Search
                className="absolute left-3 top-3 text-slate-400"
                size={19}
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name, subject, cabin..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-teal"
              />
            </div>

            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-teal"
            >
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={availability}
              onChange={(event) => setAvailability(event.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-teal"
            >
              <option value="All">All Availability</option>
              <option value="Available">Available</option>
              <option value="Busy">Busy</option>
              <option value="Estimated Available">Estimated Available</option>
              <option value="Estimated Busy">Estimated Busy</option>
            </select>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <Filter size={15} />
            Filters update the faculty list automatically.
            <button
              onClick={() => {
                setSearch('')
                setDepartment('All Departments')
                setAvailability('All')
              }}
              className="ml-auto font-semibold text-teal hover:underline"
            >
              Clear filters
            </button>
          </div>
        </section>

        {/* Results heading */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold">Faculty Members</h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredFaculty.length} faculty members found
            </p>
          </div>

          <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
            <Users size={22} />
          </div>
        </div>

        {/* Faculty cards */}
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredFaculty.map((person) => (
            <article
              key={person.id}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-50 text-lg font-bold text-teal-700">
                  {person.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold">{person.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {person.designation}
                  </p>
                  <p className="mt-1 text-sm font-medium text-teal">
                    {person.department}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[person.status]}`}
                >
                  {person.status}
                </span>
              </div>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm text-slate-600">
                <p>
                  <span className="font-semibold text-navy">Subjects:</span>{' '}
                  {person.subjects.join(', ')}
                </p>

                <p className="flex items-center gap-2">
                  <MapPin size={16} /> {person.cabin}
                </p>

                <p className="flex items-center gap-2">
                  <Clock size={16} /> Next available slot: {person.nextSlot}
                </p>

                <p className="flex items-center gap-2 text-xs text-slate-400">
                  <CalendarDays size={14} /> Last updated: {person.updated}
                </p>
              </div>

              <button
                onClick={() => setSelectedFaculty(person)}
                className="mt-5 w-full rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal"
              >
                View Faculty Profile
              </button>
            </article>
          ))}
        </div>

        {filteredFaculty.length === 0 && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <Users className="mx-auto text-slate-300" size={36} />
            <h3 className="mt-3 font-bold">No faculty found</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </div>
        )}

        {/* Faculty profile modal */}
        {selectedFaculty && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
            onClick={() => setSelectedFaculty(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Faculty Profile</h2>
                <button
                  onClick={() => setSelectedFaculty(null)}
                  className="rounded-lg p-2 hover:bg-slate-100"
                  aria-label="Close profile"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 font-bold text-teal-700">
                  {selectedFaculty.initials}
                </div>
                <div>
                  <h3 className="font-bold">{selectedFaculty.name}</h3>
                  <p className="text-sm text-slate-500">
                    {selectedFaculty.designation}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm text-slate-600">
                <p>
                  <strong>Department:</strong> {selectedFaculty.department}
                </p>
                <p>
                  <strong>Subjects:</strong>{' '}
                  {selectedFaculty.subjects.join(', ')}
                </p>
                <p>
                  <strong>Cabin:</strong> {selectedFaculty.cabin}
                </p>
                <p>
                  <strong>Availability:</strong> {selectedFaculty.status}
                </p>
                <p>
                  <strong>Next available slot:</strong>{' '}
                  {selectedFaculty.nextSlot}
                </p>
              </div>

              <p className="mt-5 rounded-xl bg-blue-50 p-3 text-xs text-blue-700">
                Availability is sample data for this prototype. Estimated
                availability is based on timetable information, not live
                faculty confirmation.
              </p>

              <button
                onClick={() => setSelectedFaculty(null)}
                className="mt-5 w-full rounded-xl bg-teal px-4 py-3 text-sm font-semibold text-white hover:bg-teal-700"
              >
                Close Profile
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default FindFaculty
