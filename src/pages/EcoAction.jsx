import React, { useState } from 'react'
import './Pages.css'

const INITIAL_ECO = [
  {
    id: 'e1', icon: '🚴', name: "Aeolus' Breeze Ride", god: 'Aeolus',
    desc: 'Replace your commute with cycling for 5 days to keep the air pure.',
    credits: 20, progress: 67, completed: false
  },
  {
    id: 'e2', icon: '🌳', name: "Demeter's New Growth", god: 'Demeter',
    desc: 'Join a community planting event this weekend to honor the earth.',
    credits: 30, progress: 0, completed: false
  },
  {
    id: 'e3', icon: '♻️', name: "Demeter's Purity Oath", god: 'Demeter',
    desc: 'Avoid single-use plastics for 7 days to preserve the sacred land.',
    credits: 25, progress: 40, completed: false
  },
  {
    id: 'e4', icon: '🚶', name: "Aeolus' Humble Steps", god: 'Aeolus',
    desc: 'Walk for all trips under 2 km this week. Travel light as the wind.',
    credits: 15, progress: 80, completed: false
  },
  {
    id: 'e5', icon: '🥗', name: "Demeter's Verdant Feast", god: 'Demeter',
    desc: 'Eat fully plant-based meals for 3 days from our harvest.',
    credits: 18, progress: 33, completed: false
  },
  {
    id: 'e6', icon: '☀️', name: "Helios' Sacred Eternal Light", god: 'Helios',
    desc: 'Reduce screen time & unplug devices when the sun sets.',
    credits: 10, progress: 100, completed: true
  },
]

const COMMUNITY = [
  { name: 'Chennai Green Team', members: 128, credits: 3200 },
  { name: 'Mumbai Eco Runners', members: 94, credits: 2480 },
  { name: 'Delhi Cyclists Club', members: 76, credits: 1900 },
]

export default function EcoAction() {
  const [joined, setJoined] = useState({})
  const [ecoTasks, setEcoTasks] = useState(INITIAL_ECO)

  const toggleComplete = (id) => {
    setEcoTasks(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, completed: !t.completed, progress: !t.completed ? 100 : 0 }
      }
      return t
    }))
  }

  const totalCredits = ecoTasks.reduce((acc, c) => {
    return acc + (c.completed ? c.credits : Math.floor((c.progress / 100) * c.credits))
  }, 0)

  return (
    <div className="page">
      <h1 className="page-title">Sacred Earth (Eco Action)</h1>
      <p className="page-subtitle">Earn carbon credits by taking actions blessed by the Gods. Fitness meets sustainability.</p>

      {/* Stats */}
      <div className="eco-stats">
        <div className="card eco-stat">
          <div className="eco-stat-icon">🌿</div>
          <div className="eco-stat-val">{totalCredits}</div>
          <div className="eco-stat-label">God's Favor (Credits)</div>
        </div>
        <div className="card eco-stat">
          <div className="eco-stat-icon">💨</div>
          <div className="eco-stat-val">12 km</div>
          <div className="eco-stat-label">CO₂ Emissions Saved</div>
        </div>
        <div className="card eco-stat">
          <div className="eco-stat-icon">👑</div>
          <div className="eco-stat-val">{ecoTasks.filter(t => t.completed).length}</div>
          <div className="eco-stat-label">Oaths Completed</div>
        </div>
      </div>

      {/* Eco challenges */}
      <h2 className="section-heading">Blessings & Tasks</h2>
      <div className="eco-challenges">
        {ecoTasks.map(ch => (
          <div key={ch.id} className={`eco-ch ${ch.completed ? 'completed' : ''}`}>
            <div className="eco-ch-icon">{ch.icon}</div>
            <div className="eco-ch-info">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <div>
                    <div className="eco-ch-name">{ch.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600 }}>Command of {ch.god}</div>
                 </div>
                 <input 
                   type="checkbox" 
                   checked={ch.completed} 
                   onChange={() => toggleComplete(ch.id)}
                   className="task-checkbox"
                 />
              </div>
              <div className="eco-ch-desc" style={{ marginTop: 8 }}>{ch.desc}</div>
              <div className="progress-bar-wrap" style={{ margin: '12px 0 6px' }}>
                <div className="progress-bar" style={{ width: `${ch.progress}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="eco-ch-credits">🌿 {ch.credits} credits granted</div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>{ch.progress}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Community groups */}
      <h2 className="section-heading" style={{ marginTop: 28 }}>Divine Covens (Groups)</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {COMMUNITY.map(g => (
          <div key={g.name} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px' }}>
            <div style={{ fontSize: '1.4rem' }}>🏛️</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 2 }}>{g.name}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {g.members} members · {g.credits.toLocaleString()} total credits
              </div>
            </div>
            <button
              className={joined[g.name] ? 'btn-secondary' : 'btn-primary'}
              style={{ width: 'auto', padding: '8px 18px', fontSize: '0.84rem' }}
              onClick={() => setJoined(j => ({ ...j, [g.name]: !j[g.name] }))}
            >
              {joined[g.name] ? 'Joined ✓' : 'Join'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
