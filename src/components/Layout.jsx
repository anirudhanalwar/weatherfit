import React, { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import {
  LayoutDashboard, CloudSun, Salad, Trophy, Leaf,
  MessageSquare, User, LogOut, Menu, X, Apple
} from 'lucide-react'
import './Layout.css'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/weather', label: 'Weather Workouts', icon: CloudSun },
  { to: '/diet', label: 'Diet & Fitness', icon: Salad },
  { to: '/fruits', label: 'Seasonal Fruits', icon: Apple },
  { to: '/challenges', label: 'Challenges', icon: Trophy },
  { to: '/eco', label: 'Eco Action', icon: Leaf },
  { to: '/chatbot', label: 'AI Chatbot', icon: MessageSquare },
  { to: '/profile', label: 'My Profile', icon: User },
]

export default function Layout() {
  const { user, logout } = useUser()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="layout">
      {/* Mobile header */}
      <header className="mobile-header">
        <div className="logo-sm">
          <span className="logo-leaf">🌿</span>
          <span>WeatherFit</span>
        </div>
        <button className="hamburger" onClick={() => setOpen(o => !o)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Overlay */}
      {open && <div className="overlay" onClick={() => setOpen(false)} />}

      {/* Sidebar */}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <span className="logo-leaf">🌿</span>
          <div>
            <span className="logo-name">WeatherFit</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-pill">
            <div className="user-avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div>
            <div>
              <div className="user-name">{user?.name || 'User'}</div>
              <div className="user-email">{user?.email}</div>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
