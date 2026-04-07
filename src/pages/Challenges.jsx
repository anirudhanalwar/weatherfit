import React, { useState, useEffect } from 'react'
import { useUser } from '../context/UserContext'
import './Pages.css'

const INITIAL_CHALLENGES = [
  {
    id: 'c1', icon: '⚡', name: "Zeus' Thunder Strike", god: 'Zeus', type: 'Weekly',
    desc: 'Perform a high-intensity bodyweight circuit for 20 mins to channel the power of the sky.',
    points: 150, badge: 'green', daysLeft: 2, completed: false
  },
  {
    id: 'c2', icon: '☀️', name: "Helios' Golden Path", god: 'Helios', type: 'Daily',
    desc: "Complete 10,000 steps while the sun is high to honor the Sun God's daily journey.",
    points: 80, badge: 'blue', daysLeft: 1, completed: false
  },
  {
    id: 'c3', icon: '💨', name: "Aeolus' Swiftness", god: 'Aeolus', type: 'Weekly',
    desc: 'Complete three 5km runs this week. Be as swift as the winds themselves.',
    points: 120, badge: 'green', daysLeft: 3, completed: false
  },
  {
    id: 'c4', icon: '🌾', name: "Demeter's Sacred Harvest", god: 'Demeter', type: 'Daily',
    desc: 'Eat a purely plant-based diet for 24 hours to gain favor with the Goddess of Harvest.',
    points: 50, badge: 'blue', daysLeft: 0, completed: true
  },
]

const LEADERBOARD = [
  { rank: 1, name: 'Arjun K.', points: 1240, medal: '🥇' },
  { rank: 2, name: 'Priya S.', points: 980, medal: '🥈' },
  { rank: 3, name: 'Rahul M.', points: 840, medal: '🥉' },
  { rank: 4, name: 'Sneha R.', points: 670, medal: null },
  { rank: 5, name: 'Dev P.', points: 520, medal: null },
]

export default function Challenges() {
  const { user } = useUser()
  const [filter, setFilter] = useState('All')
  const [challenges, setChallenges] = useState(INITIAL_CHALLENGES)
  const [userPoints, setUserPoints] = useState(450)

  const toggleComplete = (id) => {
    setChallenges(prev => prev.map(ch => {
      if (ch.id === id) {
        const newState = !ch.completed
        if (newState) setUserPoints(p => p + ch.points)
        else setUserPoints(p => p - ch.points)
        return { ...ch, completed: newState }
      }
      return ch
    }))
  }

  const filtered = filter === 'All' ? challenges : challenges.filter(c => c.type === filter)

  return (
    <div className="page">
      <h1 className="page-title">Divine Oaths & Challenges</h1>
      <p className="page-subtitle">Complete the tasks set by the Gods to earn their favor and climb the leaderboard.</p>

      {/* Filter */}
      <div className="cond-tabs" style={{ marginBottom: 20 }}>
        {['All', 'Daily', 'Weekly'].map(f => (
          <button
            key={f}
            className={`cond-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Challenge cards */}
      <div className="challenge-grid">
        {filtered.map(ch => (
          <div key={ch.id} className={`card challenge-card ${ch.completed ? 'completed' : ''}`}>
            <div className="ch-header">
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                 <span className="ch-icon">{ch.icon}</span>
                 <div>
                    <div className="ch-name" style={{ marginBottom: 0 }}>{ch.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600 }}>Gift from {ch.god}</div>
                 </div>
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <input 
                   type="checkbox" 
                   checked={ch.completed} 
                   onChange={() => toggleComplete(ch.id)}
                   className="task-checkbox"
                />
              </div>
            </div>
            <div className="ch-desc" style={{ marginTop: 12 }}>{ch.desc}</div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 15, alignItems: 'center' }}>
              <div className="ch-points">+{ch.points} favor</div>
              <span className={`badge badge-${ch.badge}`}>{ch.type}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Leaderboard */}
      <h2 className="section-heading">🏆 Celestial Leaderboard</h2>
      <div className="card" style={{ padding: '8px 20px' }}>
        {LEADERBOARD.map(lb => (
          <div key={lb.rank} className="lb-row">
            <div className={`lb-rank ${lb.rank <= 3 ? 'top' : ''}`}>
              {lb.medal || lb.rank}
            </div>
            <div className="lb-avatar">{lb.name[0]}</div>
            <div className="lb-name">
              {lb.name}
              {lb.name === (user?.name?.split(' ')[0] + ' ' + (user?.name?.split(' ')[1]?.[0] || '') + '.') && (
                <span className="badge badge-green" style={{ marginLeft: 6 }}>You</span>
              )}
            </div>
            <div className="lb-points">{lb.points.toLocaleString()} pts</div>
          </div>
        ))}
      </div>

      {/* My points summary */}
      <div className="card" style={{ marginTop: 16, background: 'var(--accent-bg)', borderColor: 'rgba(45,106,79,0.2)', display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ fontSize: '2rem' }}>🌩️</div>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 2 }}>Your Total Favor</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Prove your worth to the Gods and rise in their ranks.</div>
        </div>
        <div style={{ marginLeft: 'auto', fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--accent)' }}>
          {userPoints} pts
        </div>
      </div>
    </div>
  )
}
