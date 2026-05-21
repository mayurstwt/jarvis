'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Notification } from '@/features/notifications/notification.service'

export default function Navbar() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [showNotifs, setShowNotifs] = useState(false)

  const fetchNotifications = () => {
    fetch('/api/notifications')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setNotifications(data)
      })
      .catch(console.error)
  }

  useEffect(() => {
    fetchNotifications()
    const interval = setInterval(fetchNotifications, 30000)
    return () => clearInterval(interval)
  }, [])

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <nav className="border-b bg-white dark:bg-zinc-900 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <Link href="/" className="text-xl font-bold tracking-tighter">JARVIS</Link>
      <div className="flex gap-4 text-sm font-medium ml-8">
        <Link href="/" className="hover:text-indigo-600 transition-colors">Dashboard</Link>
        <Link href="/backtest" className="hover:text-indigo-600 transition-colors">Backtest</Link>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <button 
            onClick={() => setShowNotifs(!showNotifs)}
            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full relative"
          >
            🔔
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-900 border rounded-xl shadow-2xl p-4 max-h-96 overflow-y-auto">
              <h3 className="font-bold mb-3">Notifications</h3>
              {notifications.length === 0 ? (
                <p className="text-sm text-zinc-500 text-center py-4">No notifications</p>
              ) : (
                <div className="space-y-3">
                  {notifications.map(n => (
                    <div key={n.id} className="text-sm p-2 border-b last:border-0">
                      <p className="font-semibold">{n.title}</p>
                      <p className="text-zinc-600 dark:text-zinc-400">{n.message}</p>
                      <p className="text-[10px] text-zinc-400 mt-1">
                        {new Date(n.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        <button className="text-sm font-medium px-4 py-2 border rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800">
          Account
        </button>
      </div>
    </nav>
  )
}
