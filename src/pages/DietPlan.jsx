import React, { useState } from 'react'
import { useUser } from '../context/UserContext'
import './Pages.css'

const PLANS = {
  Underweight: {
    cal: 2400,
    meals: [
      { meal: 'Breakfast', name: 'High-Calorie Start', items: 'Oats with banana & nuts, 2 boiled eggs, whole milk', cal: 620 },
      { meal: 'Mid-Morning', name: 'Snack', items: 'Peanut butter toast, banana smoothie', cal: 340 },
      { meal: 'Lunch', name: 'Protein Lunch', items: 'Brown rice, dal, paneer curry, salad, curd', cal: 680 },
      { meal: 'Evening', name: 'Snack', items: 'Mixed nuts, fruit bowl', cal: 280 },
      { meal: 'Dinner', name: 'Balanced Dinner', items: 'Chapati x3, chicken/tofu sabzi, soup', cal: 480 },
    ],
    exercises: [
      { name: 'Strength Training', detail: '3 sets × 12 reps — focus on compound lifts' },
      { name: 'Light Cardio', detail: '20 min walk or cycling — not too intense' },
      { name: 'Rest & Recovery', detail: 'At least 8 hrs sleep; muscles grow at rest' },
    ],
    tips: 'Eat frequently, prioritize protein and healthy fats. Avoid skipping meals.',
  },
  'Normal weight': {
    cal: 1900,
    meals: [
      { meal: 'Breakfast', name: 'Balanced Start', items: 'Upma or poha, 1 egg, fruits, green tea', cal: 420 },
      { meal: 'Mid-Morning', name: 'Snack', items: 'Handful of nuts, 1 fruit', cal: 180 },
      { meal: 'Lunch', name: 'Maintenance Lunch', items: 'Rice / 2 chapati, sabzi, dal, curd, salad', cal: 600 },
      { meal: 'Evening', name: 'Snack', items: 'Sprouts chaat or fruit', cal: 160 },
      { meal: 'Dinner', name: 'Light Dinner', items: '2 chapati, grilled protein, vegetable soup', cal: 540 },
    ],
    exercises: [
      { name: 'Cardio Mix', detail: '30 min — alternate running, cycling, swimming' },
      { name: 'Bodyweight Training', detail: '3x week — push-ups, squats, planks' },
      { name: 'Yoga / Stretching', detail: '2x week — maintain flexibility and mental health' },
    ],
    tips: 'Maintain your great baseline. Stay consistent, vary workouts to avoid plateaus.',
  },
  Overweight: {
    cal: 1550,
    meals: [
      { meal: 'Breakfast', name: 'Protein-First', items: '2 boiled eggs, oats (no sugar), green tea', cal: 320 },
      { meal: 'Mid-Morning', name: 'Snack', items: '1 fruit, handful almonds', cal: 140 },
      { meal: 'Lunch', name: 'Calorie-Controlled', items: '1 cup brown rice, dal, lots of sabzi, salad', cal: 480 },
      { meal: 'Evening', name: 'Light Snack', items: 'Cucumber, carrot sticks with hummus', cal: 120 },
      { meal: 'Dinner', name: 'Low-Carb Dinner', items: '2 chapati, dal soup, grilled chicken/tofu', cal: 490 },
    ],
    exercises: [
      { name: 'Brisk Walking', detail: '45 min daily — most accessible fat-burning exercise' },
      { name: 'HIIT', detail: '20 min, 3x per week — high impact, efficient calorie burn' },
      { name: 'Strength Training', detail: '2x week — builds muscle which boosts metabolism' },
    ],
    tips: 'Reduce refined carbs and sugar. Increase fiber and protein. Drink 3L water daily.',
  },
  Obese: {
    cal: 1300,
    meals: [
      { meal: 'Breakfast', name: 'Light Start', items: 'Vegetable oats, 1 boiled egg, black coffee', cal: 280 },
      { meal: 'Mid-Morning', name: 'Snack', items: 'Buttermilk or green tea, fruit', cal: 100 },
      { meal: 'Lunch', name: 'High-Protein Lunch', items: 'Dal, lots of sabzi, salad — skip rice/chapati', cal: 420 },
      { meal: 'Evening', name: 'Snack', items: 'Roasted chana or fruit', cal: 120 },
      { meal: 'Dinner', name: 'Very Light Dinner', items: 'Vegetable soup, 1 chapati, grilled chicken', cal: 380 },
    ],
    exercises: [
      { name: 'Low-Impact Cardio', detail: 'Start with 20 min walking, gradually increase' },
      { name: 'Water Aerobics / Swimming', detail: 'Joint-friendly and highly effective' },
      { name: 'Consult a Professional', detail: 'Consider working with a certified trainer initially' },
    ],
    tips: 'Consult a doctor before starting. Focus on sustainable lifestyle changes, not crash diets.',
  },
}

export default function DietPlan() {
  const { profile } = useUser()
  const [activeTab, setActiveTab] = useState('diet')
  const plan = PLANS[profile?.bmiCategory] || PLANS['Normal weight']

  return (
    <div className="page">
      <h1 className="page-title">Diet & Fitness Plan</h1>
      <p className="page-subtitle">Personalized based on your BMI and fitness goal.</p>

      {/* BMI banner */}
      <div className="diet-bmi-banner">
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Your BMI</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <div className="dbb-bmi">{profile?.bmi}</div>
            <div>
              <div className="dbb-cat">{profile?.bmiCategory}</div>
              <div className="dbb-desc">Goal: {profile?.goal}</div>
            </div>
          </div>
        </div>
        <div className="dbb-right">
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 2 }}>Daily calorie target</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent)' }}>{plan.cal} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>kcal</span></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="plan-tabs">
        {['diet', 'exercise', 'tips'].map(t => (
          <button key={t} className={`plan-tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t === 'diet' ? '🥗 Diet Plan' : t === 'exercise' ? '🏋️ Exercise Plan' : '💡 Tips'}
          </button>
        ))}
      </div>

      {activeTab === 'diet' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="meal-table">
            <thead>
              <tr>
                <th>Meal</th>
                <th>What to Eat</th>
                <th>Calories</th>
              </tr>
            </thead>
            <tbody>
              {plan.meals.map(m => (
                <tr key={m.meal}>
                  <td>
                    <div className="meal-name">{m.meal}</div>
                    <div className="meal-items">{m.name}</div>
                  </td>
                  <td><div className="meal-items">{m.items}</div></td>
                  <td><span className="cal-pill">{m.cal} kcal</span></td>
                </tr>
              ))}
              <tr>
                <td colSpan={2} style={{ textAlign: 'right', fontWeight: 600 }}>Total</td>
                <td><span className="cal-pill" style={{ background: 'var(--accent)', color: 'white' }}>{plan.cal} kcal</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'exercise' && (
        <div className="card">
          {plan.exercises.map((ex, i) => (
            <div key={ex.name} className="exercise-card">
              <div className="ex-num">{i + 1}</div>
              <div>
                <div className="ex-name">{ex.name}</div>
                <div className="ex-detail">{ex.detail}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'tips' && (
        <div className="card" style={{ background: 'var(--accent-bg)', borderColor: 'rgba(45,106,79,0.2)' }}>
          <div style={{ fontSize: '2rem', marginBottom: 10 }}>🌿</div>
          <h3 style={{ marginBottom: 10 }}>Key Advice for {profile?.bmiCategory}</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{plan.tips}</p>
        </div>
      )}
    </div>
  )
}
