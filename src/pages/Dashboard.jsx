import React from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { CloudSun, Salad, Trophy, Leaf, MessageSquare, ArrowRight, RefreshCw, Smartphone } from 'lucide-react'
import './Dashboard.css'

const BMI_COLORS = {
  'Underweight': '#457B9D',
  'Normal weight': '#2D6A4F',
  'Overweight': '#E76F51',
  'Obese': '#C1121F',
}

const WEATHER_ICONS = { Sunny: '☀️', Cloudy: '☁️', Rain: '🌧️', Windy: '💨', Hot: '🌡️' }

export default function Dashboard() {
  const { user, profile, needsProfileUpdate } = useUser()

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  // Mock weather — replace with real API
  const weather = { condition: 'Sunny', temp: 32, rec: 'Outdoor Run or Cycling', icon: '☀️' }

  const bmiColor = BMI_COLORS[profile?.bmiCategory] || '#2D6A4F'
  const daysAgo = profile?.updatedAt
    ? Math.floor((Date.now() - new Date(profile.updatedAt)) / (1000 * 60 * 60 * 24))
    : 0

  const quickLinks = [
    { to: '/weather', icon: CloudSun, label: 'Weather Workouts', color: 'blue', sub: 'Today\'s adaptive plan' },
    { to: '/diet', icon: Salad, label: 'Diet & Fitness', color: 'green', sub: 'Personalised meals' },
    { to: '/challenges', icon: Trophy, label: 'Challenges', color: 'amber', sub: '2 active this week' },
    { to: '/eco', icon: Leaf, label: 'Eco Action', color: 'green', sub: 'Earn carbon credits' },
    { to: '/chatbot', icon: MessageSquare, label: 'AI Chatbot', color: 'blue', sub: 'Ask anything' },
  ]

  const handleSendSMS = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bmi: profile?.bmi || 'unknown',
          calories: '2400', // Example fixed or calculated
          goal: profile?.goal || 'Fitness'
        })
      })
      const data = await response.json()
      if (data.success) {
        alert('Sacred SMS Sent! Check your device, Mortal.')
      } else {
        alert('The Gods are silent. Error: ' + data.error)
      }
    } catch (err) {
      alert('Failed to connect to Mount Olympus (Backend).')
    }
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dash-header">
        <div>
          <h1 className="page-title">{greeting}, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="page-subtitle">Here's your fitness overview for today.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="btn-secondary" onClick={handleSendSMS} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Smartphone size={16} /> Send SMS Summary
          </button>
          {needsProfileUpdate() && (
            <Link to="/profile" className="update-banner">
              <RefreshCw size={14} />
              Time to update your metrics
            </Link>
          )}
        </div>
      </div>

      {/* Top stats row */}
      <div className="stats-row">
        {/* BMI Card */}
        <div className="card stat-card">
          <div className="stat-label">Your BMI</div>
          <div className="stat-value" style={{ color: bmiColor }}>{profile?.bmi}</div>
          <div className="stat-cat">{profile?.bmiCategory}</div>
          <div className="bmi-bar-wrap">
            <div className="bmi-scale">
              <span>Underweight</span>
              <span>Normal</span>
              <span>Overweight</span>
              <span>Obese</span>
            </div>
            <div className="bmi-track">
              <div
                className="bmi-needle"
                style={{ left: `${Math.min(Math.max(((profile?.bmi - 10) / 30) * 100, 0), 100)}%`, background: bmiColor }}
              />
            </div>
          </div>
          <div className="stat-updated">Updated {daysAgo === 0 ? 'today' : `${daysAgo}d ago`}</div>
        </div>

        {/* Weather Card */}
        <div className="card stat-card weather-card">
          <div className="stat-label">Today in {profile?.city}</div>
          <div className="weather-main">
            <span className="weather-emoji">{weather.icon}</span>
            <div>
              <div className="weather-temp">{weather.temp}°C</div>
              <div className="weather-cond">{weather.condition}</div>
            </div>
          </div>
          <div className="weather-rec-label">Recommended activity</div>
          <div className="weather-rec">{weather.rec}</div>
          <Link to="/weather" className="stat-link">See full plan <ArrowRight size={14} /></Link>
        </div>

        {/* Goal Card */}
        <div className="card stat-card">
          <div className="stat-label">Your Goal</div>
          <div className="stat-value goal-text">{profile?.goal}</div>
          <div className="stat-cat">{profile?.activityLevel?.split(' (')[0]}</div>
          <div className="divider" />
          <div className="goal-details">
            <div className="gd-row"><span>Age</span><strong>{profile?.age}</strong></div>
            <div className="gd-row"><span>Height</span><strong>{profile?.height} cm</strong></div>
            <div className="gd-row"><span>Weight</span><strong>{profile?.weight} kg</strong></div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <h2 className="section-title">Features</h2>
      <div className="quick-grid">
        {quickLinks.map(({ to, icon: Icon, label, color, sub }) => (
          <Link to={to} key={to} className="quick-card">
            <div className={`quick-icon icon-box icon-box-${color === 'amber' ? 'amber' : color === 'green' ? 'green' : 'blue'}`}>
              <Icon size={20} />
            </div>
            <div>
              <div className="quick-label">{label}</div>
              <div className="quick-sub">{sub}</div>
            </div>
            <ArrowRight size={16} className="quick-arrow" />
          </Link>
        ))}
      </div>

      {/* Daily tip */}
      <div className="card tip-card">
        <span className="tip-emoji">💡</span>
        <div>
          <div className="tip-title">Daily Tip</div>
          <div className="tip-body">
            {profile?.bmiCategory === 'Normal weight'
              ? 'Great BMI! Focus on maintaining your weight with consistent activity and balanced nutrition.'
              : profile?.bmiCategory === 'Underweight'
                ? 'Consider adding more calorie-dense nutritious foods. Check your personalized diet plan!'
                : profile?.bmiCategory === 'Overweight'
                  ? 'Small, sustainable changes add up. Try a 30-minute walk today — it\'s perfect weather for it!'
                  : 'Consult a healthcare professional for a tailored plan. Your chatbot can also help guide you.'}
          </div>
        </div>
      </div>
    </div>
  )
}
