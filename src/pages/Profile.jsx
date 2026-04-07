import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import { CheckCircle } from 'lucide-react'
import './Pages.css'

export default function Profile() {
  const { user, profile, updateProfile, calculateBMI } = useUser()
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    age: profile?.age || '',
    gender: profile?.gender || '',
    height: profile?.height || '',
    weight: profile?.weight || '',
    goal: profile?.goal || '',
    activityLevel: profile?.activityLevel || '',
    city: profile?.city || '',
  })

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const save = () => {
    updateProfile({
      age: +form.age,
      gender: form.gender,
      height: +form.height,
      weight: +form.weight,
      goal: form.goal,
      activityLevel: form.activityLevel,
      city: form.city,
    })
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const bmiPreview = form.height && form.weight
    ? calculateBMI(+form.weight, +form.height)
    : null

  const daysAgo = profile?.updatedAt
    ? Math.floor((Date.now() - new Date(profile.updatedAt)) / (1000 * 60 * 60 * 24))
    : 0

  return (
    <div className="page">
      <h1 className="page-title">My Profile</h1>
      <p className="page-subtitle">View and update your personal metrics. We recommend updating every 30 days.</p>

      {saved && (
        <div className="card" style={{ background: 'var(--accent-bg)', borderColor: 'rgba(45,106,79,0.2)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, padding: '14px 20px' }}>
          <CheckCircle size={18} color="var(--accent)" />
          <span style={{ fontSize: '0.9rem', color: 'var(--accent)', fontWeight: 500 }}>
            Profile updated! Your plans have been recalculated.
          </span>
        </div>
      )}

      <div className="profile-grid">
        {/* Avatar card */}
        <div className="card profile-avatar-card">
          <div className="pa-circle">{user?.name?.[0]?.toUpperCase()}</div>
          <div className="pa-name">{user?.name}</div>
          <div className="pa-email">{user?.email}</div>
          <div className="divider" />
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            <div>BMI: <strong style={{ color: 'var(--accent)' }}>{profile?.bmi}</strong></div>
            <div>Category: <strong>{profile?.bmiCategory}</strong></div>
            <div>Last updated: <strong>{daysAgo === 0 ? 'today' : `${daysAgo} days ago`}</strong></div>
          </div>
          {daysAgo >= 30 && (
            <div style={{ marginTop: 14, padding: '10px', background: 'var(--amber-bg)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', color: 'var(--amber)' }}>
              ⚠️ Metrics are 30+ days old. Please update!
            </div>
          )}
          {!editing && (
            <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => setEditing(true)}>
              Update Metrics
            </button>
          )}
        </div>

        {/* Details / Edit form */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ fontSize: '1.2rem' }}>{editing ? 'Update Your Metrics' : 'Your Metrics'}</h2>
            {editing && (
              <button className="btn-secondary" style={{ width: 'auto', padding: '8px 16px', fontSize: '0.85rem' }} onClick={() => setEditing(false)}>
                Cancel
              </button>
            )}
          </div>

          {editing ? (
            <>
              <div className="grid-2">
                <div className="form-group">
                  <label>Age</label>
                  <input type="number" name="age" value={form.age} onChange={handle} />
                </div>
                <div className="form-group">
                  <label>Gender</label>
                  <select name="gender" value={form.gender} onChange={handle}>
                    <option>Male</option><option>Female</option>
                    <option>Non-binary</option><option>Prefer not to say</option>
                  </select>
                </div>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label>Height (cm)</label>
                  <input type="number" name="height" value={form.height} onChange={handle} />
                </div>
                <div className="form-group">
                  <label>Weight (kg)</label>
                  <input type="number" name="weight" value={form.weight} onChange={handle} />
                </div>
              </div>

              {bmiPreview && (
                <div style={{ background: 'var(--accent-bg)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', marginBottom: 16, display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--accent)' }}>{bmiPreview.value}</span>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>New BMI → <strong>{bmiPreview.category}</strong></span>
                </div>
              )}

              <div className="form-group">
                <label>Fitness Goal</label>
                <select name="goal" value={form.goal} onChange={handle}>
                  <option>Lose Weight</option><option>Maintain Weight</option>
                  <option>Gain Muscle</option><option>Improve Stamina</option><option>Stay Active</option>
                </select>
              </div>
              <div className="form-group">
                <label>Activity Level</label>
                <select name="activityLevel" value={form.activityLevel} onChange={handle}>
                  <option>Sedentary (little or no exercise)</option>
                  <option>Lightly active (1–3 days/week)</option>
                  <option>Moderately active (3–5 days/week)</option>
                  <option>Very active (6–7 days/week)</option>
                </select>
              </div>
              <div className="form-group">
                <label>City</label>
                <input type="text" name="city" value={form.city} onChange={handle} />
              </div>
              <button className="btn-primary" onClick={save}>Save Changes</button>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {[
                { label: 'Age', value: `${profile?.age} years` },
                { label: 'Gender', value: profile?.gender },
                { label: 'Height', value: `${profile?.height} cm` },
                { label: 'Weight', value: `${profile?.weight} kg` },
                { label: 'BMI', value: `${profile?.bmi} — ${profile?.bmiCategory}` },
                { label: 'Goal', value: profile?.goal },
                { label: 'Activity Level', value: profile?.activityLevel },
                { label: 'City', value: profile?.city },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{row.label}</span>
                  <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{row.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
