import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import './Auth.css'

const GOD_PHOTOS = [
  { img: '/assets/stormy_face.png', name: 'Zeus', title: 'The King of Gods' },
  { img: '/assets/sunny_face.png', name: 'Helios', title: 'The Sun God' },
  { img: '/assets/windy_face.png', name: 'Aeolus', title: 'Keeper of Winds' },
  { img: '/assets/winter_face.png', name: 'Demeter', title: 'Goddess of Harvest' },
]

export default function Login() {
  const { login } = useUser()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [splashIndex, setSplashIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSplashIndex(prev => (prev + 1) % GOD_PHOTOS.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)
    setTimeout(() => {
      const stored = localStorage.getItem('wf_accounts')
      const accounts = stored ? JSON.parse(stored) : []
      const found = accounts.find(a => a.email === form.email && a.password === form.password)

      if (!found) {
        setError('Incorrect email or password.')
        setLoading(false)
        return
      }

      login({ name: found.name, email: found.email })
      setLoading(false)

      const profile = localStorage.getItem('wf_profile')
      navigate(profile ? '/' : '/setup')
    }, 600)
  }

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <div className="auth-brand">
          <span className="auth-leaf">🌿</span>
          <h1>WeatherFit</h1>
          <p>Your personalized weather-adaptive fitness companion</p>
        </div>

        <form onSubmit={submit}>
          <h2 className="auth-title">Welcome back</h2>

          <div className="form-group">
            <label>Email address</label>
            <input
              type="email" name="email"
              value={form.email} onChange={handle}
              placeholder="you@example.com"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password" name="password"
              value={form.password} onChange={handle}
              placeholder="••••••••"
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Create one</Link>
          </p>
        </form>
      </div>

      <div className="auth-visual" style={{ padding: 0, position: 'relative' }}>
        {GOD_PHOTOS.map((god, i) => (
          <div
            key={god.name}
            className={`splash-slide ${i === splashIndex ? 'active' : ''}`}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url(${god.img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transition: 'opacity 1s ease-in-out',
              opacity: i === splashIndex ? 1 : 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '40px',
              color: '#fff'
            }}
          >
            <div style={{
              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
              padding: '40px',
              borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
              width: '100%',
              position: 'absolute',
              bottom: 0,
              left: 0
            }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '8px', fontFamily: 'var(--font-display)' }}>{god.name}</h2>
              <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>{god.title}</p>
            </div>
          </div>
        ))}

        {/* Overlay cards (Optional, can keep them if they look good over the slides) */}

      </div>
    </div>
  )
}
