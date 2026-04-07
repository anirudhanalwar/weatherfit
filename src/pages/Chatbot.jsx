import React, { useState, useRef, useEffect } from 'react'
import { useUser } from '../context/UserContext'
import { Send, CloudRain, Sun, Wind, Snowflake, ArrowLeft } from 'lucide-react'
import './Pages.css'

const WEATHER_OPTIONS = [
  { id: 'sunny', name: 'Sunny (Helios)', img: '/assets/sunny_face.png', icon: <Sun size={20} /> },
  { id: 'stormy', name: 'Stormy (Zeus)', img: '/assets/stormy_face.png', icon: <CloudRain size={20} /> },
  { id: 'windy', name: 'Windy (Aeolus)', img: '/assets/windy_face.png', icon: <Wind size={20} /> },
  { id: 'winter', name: 'Winter Arc (Demeter)', img: '/assets/winter_face.png', icon: <Snowflake size={20} /> },
]

const SUGGESTIONS = [
  'What should I eat today?',
  'Best workout for this weather?',
  'How do I improve my BMI?',
  'Give me some motivation!',
]

export default function Chatbot() {
  const { profile, user } = useUser()
  const [selectedWeather, setSelectedWeather] = useState(null)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Initialize bot message when weather is selected
  useEffect(() => {
    if (selectedWeather) {
      setMessages([
        {
          id: 1,
          role: 'bot',
          text: `Hi ${user?.name?.split(' ')[0] || 'there'}! I'm your ${selectedWeather.name} AI Assistant. I've adjusted my advice for the current weather. How can I help you today?`,
        },
      ])
    }
  }, [selectedWeather, user])

  const send = async (text) => {
    const msg = (text || input).trim()
    if (!msg) return
    setInput('')

    const userMsg = { id: Date.now(), role: 'user', text: msg }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:5000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msg,
          bmi: profile?.bmi || 'unknown',
          weather_type: selectedWeather.id,
          city: 'Chennai'
        })
      })

      const data = await response.json()
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'bot', text: data.reply }])
    } catch (error) {
      console.error('Error calling backend:', error)
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'bot', text: "Error syncing with backend. Make sure the Flask server is running at http://127.0.0.1:5000" }])
    } finally {
      setLoading(false)
    }
  }

  const renderText = (text) =>
    text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
      i % 2 === 1 ? <strong key={i}>{part}</strong> : part
    )

  if (!selectedWeather) {
    return (
      <div className="page">
        <h1 className="page-title">Choose Your Weather Mode</h1>
        <p className="page-subtitle">Select the current weather to sync your AI assistant's advice.</p>
        
        <div className="weather-grid">
          {WEATHER_OPTIONS.map((opt) => (
            <div key={opt.id} className="weather-card" onClick={() => setSelectedWeather(opt)}>
              <div className="weather-card-img" style={{ backgroundImage: `url(${opt.img})` }}>
                <div className="weather-card-overlay">
                  <span className="weather-card-icon">{opt.icon}</span>
                  <span className="weather-card-name">{opt.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="chatbot-header-row">
        <button className="back-btn" onClick={() => setSelectedWeather(null)}>
          <ArrowLeft size={18} /> Change Weather
        </button>
        <div>
          <h1 className="page-title" style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>AI Chatbot</h1>
          <p className="page-subtitle" style={{ marginBottom: '1rem' }}>Mode: {selectedWeather.name}</p>
        </div>
      </div>

      <div className="chatbot-wrap">
        <div className="chat-header">
          <div className="chat-avatar">{selectedWeather.id === 'sunny' ? '☀️' : selectedWeather.id === 'stormy' ? '⚡' : selectedWeather.id === 'windy' ? '💨' : '❄️'}</div>
          <div>
            <div className="chat-title">WeatherFit Assistant ({selectedWeather.name})</div>
            <div className="chat-online">● Syncing with Backend</div>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map(m => (
            <div key={m.id} className={`msg ${m.role}`}>
              {m.role === 'bot' && <div className="msg-avatar">🤖</div>}
              <div className="msg-bubble">
                {m.text.split('\n').map((line, i) => (
                  <div key={i}>{renderText(line)}</div>
                ))}
              </div>
            </div>
          ))}
          {loading && (
            <div className="msg bot">
              <div className="msg-avatar">🤖</div>
              <div className="msg-bubble" style={{ color: 'var(--text-light)' }}>Consulting the Gods…</div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="chat-suggestions">
          {SUGGESTIONS.map(s => (
            <button key={s} className="chat-sug" onClick={() => send(s)}>{s}</button>
          ))}
        </div>

        <div className="chat-footer">
          <input
            className="chat-input"
            placeholder="Ask about workouts, diet, BMI…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
          />
          <button className="chat-send" onClick={() => send()} disabled={loading}>
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
