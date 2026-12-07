
import { useState } from 'react'
import {
  UserRound,
  Mail,
  Phone,
  GraduationCap,
  Building2,
  Hash,
  MapPin,
  Pencil,
  Save,
  X,
  ShieldCheck,
  BookOpen,
} from 'lucide-react'

type StudentProfile = {
  name: string
  email: string
  phone: string
  usn: string
  department: string
  year: string
  semester: string
  section: string
  college: string
  address: string
  interests: string
}

const initialProfile: StudentProfile = {
  name: 'Gowthami Mahesha',
  email: 'gowthami@example.com',
  phone: '+91 98765 43210',
  usn: 'PES23CS001',
  department: 'Computer Science and Engineering',
  year: '3rd Year',
  semester: '5th Semester',
  section: 'A',
  college: 'PES College of Engineering',
  address: 'Mandya, Karnataka',
  interests: 'Artificial Intelligence, Web Development, Data Science',
}

function MyProfile() {
  const [profile, setProfile] = useState(initialProfile)
  const [editedProfile, setEditedProfile] = useState(initialProfile)
  const [isEditing, setIsEditing] = useState(false)
  const [savedMessage, setSavedMessage] = useState('')

  const handleEdit = () => {
    setEditedProfile(profile)
    setIsEditing(true)
    setSavedMessage('')
  }

  const handleChange = (field: keyof StudentProfile, value: string) => {
    setEditedProfile((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  const handleSave = () => {
    if (!editedProfile.name.trim() || !editedProfile.email.trim()) {
      setSavedMessage('Name and email are required.')
      return
    }

    setProfile(editedProfile)
    setIsEditing(false)
    setSavedMessage('Your profile has been updated successfully!')
  }

  const handleCancel = () => {
    setEditedProfile(profile)
    setIsEditing(false)
    setSavedMessage('')
  }

  const fields: {
    label: string
    key: keyof StudentProfile
    icon: React.ElementType
  }[] = [
    { label: 'Full Name', key: 'name', icon: UserRound },
    { label: 'Email Address', key: 'email', icon: Mail },
    { label: 'Phone Number', key: 'phone', icon: Phone },
    { label: 'USN / Student ID', key: 'usn', icon: Hash },
    { label: 'Department', key: 'department', icon: GraduationCap },
    { label: 'Academic Year', key: 'year', icon: BookOpen },
    { label: 'Current Semester', key: 'semester', icon: BookOpen },
    { label: 'Section', key: 'section', icon: Building2 },
    { label: 'College', key: 'college', icon: Building2 },
    { label: 'Location', key: 'address', icon: MapPin },
  ]

  return (
    <div className="min-h-screen bg-dashboard text-navy">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
            <GraduationCap size={22} />
          </div>
          <div>
            <h1 className="text-lg font-bold">CampusConnect</h1>
            <p className="text-xs text-slate-500">Student Portal</p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2">
          <UserRound size={17} />
          <span className="hidden text-sm font-semibold sm:block">
            Student Account
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8 md:px-8">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-teal">
            STUDENT PORTAL / MY PROFILE
          </p>
          <h2 className="text-3xl font-bold tracking-tight">My Profile</h2>
          <p className="mt-2 text-sm text-slate-500">
            View and manage your student information.
          </p>
        </div>

        <section className="mb-6 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="h-28 bg-gradient-to-r from-navy via-[#1C456A] to-teal" />

          <div className="px-6 pb-6">
            <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-teal text-3xl font-bold text-white shadow-sm">
                  {profile.name
                    .split(' ')
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase()}
                </div>

                <div className="pb-1">
                  <h3 className="text-xl font-bold">{profile.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {profile.department}
                  </p>
                  <div className="mt-2 flex items-center gap-1 text-xs font-medium text-teal">
                    <ShieldCheck size={14} />
                    Student Account
                  </div>
                </div>
              </div>

              {!isEditing && (
                <button
                  onClick={handleEdit}
                  className="flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#203F63]"
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </section>

        {savedMessage && (
          <div
            className={`mb-5 rounded-xl px-4 py-3 text-sm font-medium ${
              savedMessage.includes('successfully')
                ? 'bg-green-50 text-green-700'
                : 'bg-red-50 text-red-600'
            }`}
          >
            {savedMessage}
          </div>
        )}

        <section className="mb-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
              <UserRound size={20} />
            </div>
            <div>
              <h3 className="font-bold">Personal & Academic Information</h3>
              <p className="text-xs text-slate-500">
                Your registered student details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {fields.map(({ label, key, icon: Icon }) => (
              <div key={key}>
                <label className="mb-2 block text-xs font-semibold text-slate-500">
                  {label}
                </label>

                <div className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3">
                  <Icon size={17} className="shrink-0 text-slate-400" />

                  {isEditing ? (
                    <input
                      value={editedProfile[key]}
                      onChange={(event) =>
                        handleChange(key, event.target.value)
                      }
                      className="w-full bg-transparent py-3 text-sm font-medium text-navy outline-none"
                      type={key === 'email' ? 'email' : 'text'}
                    />
                  ) : (
                    <span className="py-3 text-sm font-medium text-navy">
                      {profile[key] || 'Not provided'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-xs font-semibold text-slate-500">
              Academic Interests
            </label>

            {isEditing ? (
              <textarea
                rows={3}
                value={editedProfile.interests}
                onChange={(event) =>
                  handleChange('interests', event.target.value)
                }
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none focus:border-teal"
              />
            ) : (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                {profile.interests || 'No interests added yet.'}
              </div>
            )}
          </div>

          {isEditing && (
            <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                <X size={16} />
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="flex items-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#108575]"
              >
                <Save size={16} />
                Save Changes
              </button>
            </div>
          )}
        </section>

        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-blue-600" />
          <div>
            <h4 className="text-sm font-semibold text-blue-900">
              Your information is important
            </h4>
            <p className="mt-1 text-xs leading-5 text-blue-700">
              Keep your contact and academic details updated so faculty can
              identify you and respond to your appointment requests.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default MyProfile
