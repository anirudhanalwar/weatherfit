import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import './Auth.css'

export default function Register() {
  const { login } = useUser()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setError('')

    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError('Please fill in all fields.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    setTimeout(() => {
      const stored = localStorage.getItem('wf_accounts')
      const accounts = stored ? JSON.parse(stored) : []

      if (accounts.find(a => a.email === form.email)) {
        setError('An account with this email already exists.')
        setLoading(false)
        return
      }

      accounts.push({ name: form.name, email: form.email, password: form.password })
      localStorage.setItem('wf_accounts', JSON.stringify(accounts))

      login({ name: form.name, email: form.email })
      setLoading(false)
      navigate('/setup')
    }, 600)
  }

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <div className="auth-brand">
          <span className="auth-leaf">🌿</span>
          <h1>WeatherFit</h1>
          <p>Start your personalized fitness journey today</p>
        </div>

        <form onSubmit={submit}>
          <h2 className="auth-title">Create your account</h2>

          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="name" value={form.name} onChange={handle} placeholder="Priya Sharma" />
          </div>

          <div className="form-group">
            <label>Email address</label>
            <input type="email" name="email" value={form.email} onChange={handle} placeholder="you@example.com" />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label>Password</label>
              <input type="password" name="password" value={form.password} onChange={handle} placeholder="••••••••" />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" name="confirm" value={form.confirm} onChange={handle} placeholder="••••••••" />
            </div>
          </div>

          {error && <p className="error-text">{error}</p>}

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>

      <div className="auth-visual">
        <div className="visual-content">
          <div className="visual-card">
            <div className="vc-icon">🌦️</div>
            <div>
              <div className="vc-label">Smart Adaptation</div>
              <div className="vc-value">Weather-aware plans</div>
              <div className="vc-sub">Updates daily with local conditions</div>
            </div>
          </div>
          <div className="visual-card">
            <div className="vc-icon">🥗</div>
            <div>
              <div className="vc-label">Personalized Diet</div>
              <div className="vc-value">BMI-based nutrition</div>
              <div className="vc-sub">Tailored meals for your goals</div>
            </div>
          </div>
          <div className="visual-card">
            <div className="vc-icon">🌱</div>
            <div>
              <div className="vc-label">Eco Challenges</div>
              <div className="vc-value">Earn carbon credits</div>
              <div className="vc-sub">Fitness meets sustainability</div>
            </div>
          </div>
        </div>
        <div className="visual-tagline">
          <h2>Fitness that adapts to your world</h2>
          <p>Join thousands building healthier, greener habits</p>
        </div>
      </div>
    </div>
  )
}
