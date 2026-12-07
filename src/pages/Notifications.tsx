
import { useState } from 'react'
import {
  Bell,
  CheckCheck,
  CalendarDays,
  UserRound,
  Clock,
  AlertCircle,
  CheckCircle2,
  Info,
  Trash2,
} from 'lucide-react'

type NotificationType = 'appointment' | 'faculty' | 'system'

type NotificationItem = {
  id: number
  title: string
  message: string
  time: string
  type: NotificationType
  read: boolean
}

const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    title: 'Appointment Approved',
    message: 'Dr. Ananya Rao has approved your project discussion request.',
    time: '10 minutes ago',
    type: 'appointment',
    read: false,
  },
  {
    id: 2,
    title: 'Appointment Reminder',
    message: 'Your meeting with Prof. Rahul Sharma is scheduled for tomorrow at 12:15 PM.',
    time: '1 hour ago',
    type: 'appointment',
    read: false,
  },
  {
    id: 3,
    title: 'Faculty Availability Updated',
    message: 'Dr. Priya Nair has updated her availability for today.',
    time: '3 hours ago',
    type: 'faculty',
    read: false,
  },
  {
    id: 4,
    title: 'Appointment Request Pending',
    message: 'Your appointment request is waiting for faculty confirmation.',
    time: 'Yesterday',
    type: 'appointment',
    read: true,
  },
  {
    id: 5,
    title: 'Welcome to CampusConnect',
    message: 'Stay connected with faculty and manage your appointments in one place.',
    time: '2 days ago',
    type: 'system',
    read: true,
  },
]

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications)
  const [activeFilter, setActiveFilter] = useState('All')

  const unreadCount = notifications.filter((item) => !item.read).length

  const filteredNotifications = notifications.filter((item) => {
    if (activeFilter === 'Unread') return !item.read
    if (activeFilter === 'Read') return item.read
    return true
  })

  const markAllRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true })),
    )
  }

  const markRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item,
      ),
    )
  }

  const deleteNotification = (id: number) => {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id),
    )
  }

  const getIcon = (type: NotificationType) => {
    if (type === 'appointment') return <CalendarDays size={20} />
    if (type === 'faculty') return <UserRound size={20} />
    return <Info size={20} />
  }

  const getIconStyle = (type: NotificationType) => {
    if (type === 'appointment') return 'bg-teal/10 text-teal'
    if (type === 'faculty') return 'bg-blue-100 text-blue-600'
    return 'bg-purple-100 text-purple-600'
  }

  return (
    <div className="min-h-screen bg-dashboard text-navy">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white">
            <Bell size={21} />
          </div>
          <div>
            <h1 className="text-lg font-bold">CampusConnect</h1>
            <p className="text-xs text-slate-500">Student Portal</p>
          </div>
        </div>

        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
          <Bell size={19} />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8 md:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-teal">
              STUDENT PORTAL / NOTIFICATIONS
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              Notifications
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Stay updated with your appointments and faculty activity.
            </p>
          </div>

          <button
            onClick={markAllRead}
            disabled={unreadCount === 0}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-navy transition hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={17} />
            Mark all as read
          </button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Bell size={20} />
            </div>
            <p className="text-sm text-slate-500">Total Notifications</p>
            <p className="mt-1 text-2xl font-bold">{notifications.length}</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <AlertCircle size={20} />
            </div>
            <p className="text-sm text-slate-500">Unread Notifications</p>
            <p className="mt-1 text-2xl font-bold">{unreadCount}</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <CheckCircle2 size={20} />
            </div>
            <p className="text-sm text-slate-500">Read Notifications</p>
            <p className="mt-1 text-2xl font-bold">
              {notifications.length - unreadCount}
            </p>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold">Recent Activity</h3>
              <p className="mt-1 text-xs text-slate-500">
                Your latest updates and alerts
              </p>
            </div>

            <div className="flex gap-2">
              {['All', 'Unread', 'Read'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    activeFilter === filter
                      ? 'bg-navy text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div>
            {filteredNotifications.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <Bell className="mx-auto mb-3 text-slate-300" size={36} />
                <h4 className="font-semibold">No notifications found</h4>
                <p className="mt-1 text-sm text-slate-500">
                  You're all caught up!
                </p>
              </div>
            ) : (
              filteredNotifications.map((item) => (
                <div
                  key={item.id}
                  className={`flex gap-3 border-b border-slate-100 px-5 py-5 transition hover:bg-slate-50 sm:gap-4 ${
                    !item.read ? 'bg-teal/[0.035]' : 'bg-white'
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getIconStyle(item.type)}`}
                  >
                    {getIcon(item.type)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-bold">{item.title}</h4>
                      {!item.read && (
                        <span className="h-2 w-2 rounded-full bg-teal" />
                      )}
                    </div>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {item.message}
                    </p>

                    <div className="mt-3 flex items-center gap-1 text-xs text-slate-400">
                      <Clock size={13} />
                      {item.time}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-3">
                    {!item.read && (
                      <button
                        onClick={() => markRead(item.id)}
                        title="Mark as read"
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-teal/10 hover:text-teal"
                      >
                        <CheckCircle2 size={17} />
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(item.id)}
                      title="Delete notification"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="flex items-center justify-center gap-2 bg-slate-50 px-5 py-4 text-xs text-slate-500">
            <CheckCircle2 size={14} className="text-teal" />
            You're viewing your latest notifications
          </div>
        </section>
      </main>
    </div>
  )
}

export default Notifications
