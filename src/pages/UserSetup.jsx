import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import './Auth.css'

const STEPS = [
  { label: 'Basic Info', desc: 'Tell us a bit about yourself' },
  { label: 'Body Metrics', desc: 'We use this to calculate your BMI and personalize plans' },
  { label: 'Goals & Location', desc: 'Help us tailor your fitness journey' },
]

export default function UserSetup() {
  const { updateProfile, calculateBMI } = useUser()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    age: '', gender: '', height: '', weight: '',
    goal: '', activityLevel: '', city: '',
  })
  const [errors, setErrors] = useState({})

  const handle = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setErrors(er => ({ ...er, [e.target.name]: '' }))
  }

  const validate = () => {
    const e = {}
    if (step === 0) {
      if (!form.age || form.age < 10 || form.age > 100) e.age = 'Enter a valid age (10-100).'
      if (!form.gender) e.gender = 'Please select your gender.'
    }
    if (step === 1) {
      if (!form.height || form.height < 100 || form.height > 250) e.height = 'Enter height in cm (100–250).'
      if (!form.weight || form.weight < 20 || form.weight > 300) e.weight = 'Enter weight in kg (20–300).'
    }
    if (step === 2) {
      if (!form.goal) e.goal = 'Please select a goal.'
      if (!form.activityLevel) e.activityLevel = 'Please select your activity level.'
      if (!form.city.trim()) e.city = 'City is required for weather data.'
    }
    return e
  }

  const next = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    if (step < 2) setStep(s => s + 1)
    else finish()
  }

  const finish = () => {
    updateProfile({
      age: +form.age,
      gender: form.gender,
      height: +form.height,
      weight: +form.weight,
      goal: form.goal,
      activityLevel: form.activityLevel,
      city: form.city,
    })
    navigate('/')
  }

  const bmiPreview = form.height && form.weight
    ? calculateBMI(+form.weight, +form.height)
    : null

  return (
    <div className="setup-page">
      <div className="setup-container">
        <div className="setup-header">
          <div className="setup-step-label">Step {step + 1} of 3</div>
          <h2>{STEPS[step].label}</h2>
          <p>{STEPS[step].desc}</p>
          <div className="step-dots">
            {STEPS.map((_, i) => (
              <div key={i} className={`step-dot ${i <= step ? 'done' : ''}`} />
            ))}
          </div>
        </div>

        {step === 0 && (
          <>
            <div className="form-group">
              <label>Age</label>
              <input type="number" name="age" value={form.age} onChange={handle} placeholder="e.g. 24" />
              {errors.age && <p className="error-text">{errors.age}</p>}
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handle}>
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Non-binary</option>
                <option>Prefer not to say</option>
              </select>
              {errors.gender && <p className="error-text">{errors.gender}</p>}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="grid-2">
              <div className="form-group">
                <label>Height (cm)</label>
                <input type="number" name="height" value={form.height} onChange={handle} placeholder="e.g. 165" />
                {errors.height && <p className="error-text">{errors.height}</p>}
              </div>
              <div className="form-group">
                <label>Weight (kg)</label>
                <input type="number" name="weight" value={form.weight} onChange={handle} placeholder="e.g. 62" />
                {errors.weight && <p className="error-text">{errors.weight}</p>}
              </div>
            </div>
            {bmiPreview && (
              <div className="bmi-result">
                <div className="bmi-number">{bmiPreview.value}</div>
                <div>
                  <div className="bmi-cat">{bmiPreview.category}</div>
                  <div className="bmi-desc">Your BMI · plans will be personalized to this</div>
                </div>
              </div>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <div className="form-group">
              <label>Fitness Goal</label>
              <select name="goal" value={form.goal} onChange={handle}>
                <option value="">Select your goal</option>
                <option>Lose Weight</option>
                <option>Maintain Weight</option>
                <option>Gain Muscle</option>
                <option>Improve Stamina</option>
                <option>Stay Active</option>
              </select>
              {errors.goal && <p className="error-text">{errors.goal}</p>}
            </div>
            <div className="form-group">
              <label>Activity Level</label>
              <select name="activityLevel" value={form.activityLevel} onChange={handle}>
                <option value="">Select activity level</option>
                <option>Sedentary (little or no exercise)</option>
                <option>Lightly active (1–3 days/week)</option>
                <option>Moderately active (3–5 days/week)</option>
                <option>Very active (6–7 days/week)</option>
              </select>
              {errors.activityLevel && <p className="error-text">{errors.activityLevel}</p>}
            </div>
            <div className="form-group">
              <label>Your City (for weather data)</label>
              <input type="text" name="city" value={form.city} onChange={handle} placeholder="e.g. Chennai" />
              {errors.city && <p className="error-text">{errors.city}</p>}
            </div>
          </>
        )}

        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          {step > 0 && (
            <button className="btn-secondary" onClick={() => setStep(s => s - 1)}>
              Back
            </button>
          )}
          <button className="btn-primary" onClick={next}>
            {step === 2 ? 'Get Started' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  )
}
