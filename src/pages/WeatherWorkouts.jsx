import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import { Thermometer, Droplets, Wind, Sun } from 'lucide-react'
import './Pages.css'

const CONDITIONS = [
  {
    id: 'sunny',
    label: 'Sunny',
    icon: '☀️',
    temp: '28–36°C',
    desc: 'Clear skies, high UV. Stay hydrated.',
    workouts: [
      { name: 'Outdoor Run', duration: '30 min', intensity: 'Moderate', icon: '🏃', tips: 'Early morning best. Carry water.' },
      { name: 'Cycling', duration: '45 min', intensity: 'Moderate', icon: '🚴', tips: 'Use helmet, stay shaded where possible.' },
      { name: 'Yoga in Park', duration: '40 min', intensity: 'Low', icon: '🧘', tips: 'Find a shaded spot. Focus on breath.' },
    ],
  },
  {
    id: 'rain',
    label: 'Rainy',
    icon: '🌧️',
    temp: '20–26°C',
    desc: 'Wet conditions. Stay safe indoors.',
    workouts: [
      { name: 'Indoor Yoga', duration: '40 min', intensity: 'Low', icon: '🧘', tips: 'Great for flexibility and calm.' },
      { name: 'Home HIIT', duration: '25 min', intensity: 'High', icon: '💪', tips: 'No equipment needed. Clear some space.' },
      { name: 'Treadmill / Jump Rope', duration: '30 min', intensity: 'Moderate', icon: '🏃', tips: 'Good cardio substitute for outdoor run.' },
    ],
  },
  {
    id: 'cloudy',
    label: 'Cloudy',
    icon: '☁️',
    temp: '22–28°C',
    desc: 'Mild and comfortable. Great for activity.',
    workouts: [
      { name: 'Brisk Walk', duration: '45 min', intensity: 'Low', icon: '🚶', tips: 'Ideal weather — go for it!' },
      { name: 'Outdoor Gym', duration: '35 min', intensity: 'Moderate', icon: '🏋️', tips: 'Perfect conditions for strength work.' },
      { name: 'Football / Badminton', duration: '60 min', intensity: 'High', icon: '⚽', tips: 'Cool enough for team sports.' },
    ],
  },
  {
    id: 'hot',
    label: 'Extreme Heat',
    icon: '🌡️',
    temp: '40°C+',
    desc: 'Dangerously hot. Prioritize safety.',
    workouts: [
      { name: 'Swimming', duration: '40 min', intensity: 'Moderate', icon: '🏊', tips: 'Best option on hot days.' },
      { name: 'Indoor AC Gym', duration: '45 min', intensity: 'High', icon: '🏋️', tips: 'Keep it cool and controlled.' },
      { name: 'Stretching / Meditation', duration: '30 min', intensity: 'Low', icon: '🧘', tips: 'Listen to your body. Rest is valid.' },
    ],
  },
]

const INTENSITY_COLOR = { Low: 'green', Moderate: 'blue', High: 'amber' }

export default function WeatherWorkouts() {
  const { profile } = useUser()
  const [selected, setSelected] = useState('sunny')
  const condition = CONDITIONS.find(c => c.id === selected)

  const forecast = [
    { day: 'Today', icon: '☀️', temp: '32°C', id: 'sunny' },
    { day: 'Tomorrow', icon: '🌧️', temp: '24°C', id: 'rain' },
    { day: 'Wed', icon: '☁️', temp: '27°C', id: 'cloudy' },
    { day: 'Thu', icon: '☀️', temp: '33°C', id: 'sunny' },
    { day: 'Fri', icon: '🌡️', temp: '41°C', id: 'hot' },
  ]

  return (
    <div className="page">
      <h1 className="page-title">Weather Workouts</h1>
      <p className="page-subtitle">
        Workout plans for {profile?.city || 'your city'} — adapts daily to the weather.
      </p>

      {/* Forecast bar */}
      <div className="card forecast-bar">
        {forecast.map(f => (
          <button
            key={f.day}
            className={`fc-day ${selected === f.id && f.day === 'Today' ? 'active' : ''}`}
            onClick={() => setSelected(f.id)}
          >
            <span className="fc-label">{f.day}</span>
            <span className="fc-icon">{f.icon}</span>
            <span className="fc-temp">{f.temp}</span>
          </button>
        ))}
      </div>

      {/* Weather details */}
      <div className="card condition-card">
        <div className="cond-left">
          <span className="cond-emoji">{condition.icon}</span>
          <div>
            <h2 className="cond-name">{condition.label}</h2>
            <p className="cond-desc">{condition.desc}</p>
          </div>
        </div>
        <div className="cond-stats">
          <div className="cs-item"><Thermometer size={16} /><span>{condition.temp}</span></div>
          <div className="cs-item"><Droplets size={16} /><span>Humidity ~65%</span></div>
          <div className="cs-item"><Wind size={16} /><span>10 km/h</span></div>
          <div className="cs-item"><Sun size={16} /><span>UV Index: 7</span></div>
        </div>
      </div>

      {/* Recommended workouts */}
      <h2 className="section-heading">Recommended Workouts</h2>
      <div className="workout-grid">
        {condition.workouts.map(w => (
          <div key={w.name} className="card workout-card">
            <div className="wc-top">
              <span className="wc-icon">{w.icon}</span>
              <span className={`badge badge-${INTENSITY_COLOR[w.intensity]}`}>{w.intensity}</span>
            </div>
            <h3 className="wc-name">{w.name}</h3>
            <div className="wc-dur">{w.duration}</div>
            <div className="divider" />
            <div className="wc-tip">💡 {w.tips}</div>
          </div>
        ))}
      </div>

      {/* Condition switcher */}
      <h2 className="section-heading" style={{ marginTop: 28 }}>Browse by Condition</h2>
      <div className="cond-tabs">
        {CONDITIONS.map(c => (
          <button
            key={c.id}
            className={`cond-tab ${selected === c.id ? 'active' : ''}`}
            onClick={() => setSelected(c.id)}
          >
            {c.icon} {c.label}
          </button>
        ))}
      </div>
    </div>
  )
}
