# 🌿 WeatherFit — Frontend

A personalized, weather-adaptive fitness web application built with React + Vite.

## Features

- **Login & Registration** — Local auth with persistent sessions
- **User Onboarding** — 3-step setup collecting age, gender, height, weight, goal, activity level, and city
- **BMI Calculation** — Auto-calculated and used to personalize all plans
- **Dashboard** — Overview of BMI, today's weather, goal, and quick navigation
- **Weather Workouts** — Workout recommendations that adapt to weather conditions (Sunny, Rain, Cloudy, Extreme Heat)
- **Diet & Fitness Plan** — Fully personalized meal and exercise plans based on BMI category
- **Challenges** — Daily/weekly gamified challenges with a leaderboard
- **Eco Action** — Eco-friendly challenges with carbon credit tracking and community groups
- **AI Chatbot** — Rule-based assistant for fitness, diet, and motivation queries
- **Profile** — View and update personal metrics; auto-reminder after 30 days

## Tech Stack

- React 18 + Vite
- React Router v6 (multi-page SPA)
- Lucide React (icons)
- CSS Variables (neutral design system)
- LocalStorage (user data persistence — replace with backend API calls)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:5173
```

## Project Structure

```
src/
├── context/
│   └── UserContext.jsx      # Global user state, BMI logic, 30-day update prompt
├── components/
│   ├── Layout.jsx            # Sidebar navigation + mobile header
│   └── Layout.css
├── pages/
│   ├── Login.jsx             # Login page
│   ├── Register.jsx          # Registration page
│   ├── UserSetup.jsx         # 3-step onboarding / profile setup
│   ├── Dashboard.jsx         # Home dashboard
│   ├── WeatherWorkouts.jsx   # Weather-adaptive workouts
│   ├── DietPlan.jsx          # BMI-based diet & fitness plans
│   ├── Challenges.jsx        # Gamified challenges + leaderboard
│   ├── EcoAction.jsx         # Eco challenges + carbon credits
│   ├── Chatbot.jsx           # AI chatbot interface
│   ├── Profile.jsx           # User profile + metric updates
│   ├── Auth.css              # Styles for auth/setup pages
│   └── Pages.css             # Shared page styles
├── App.jsx                   # Router + route protection
├── main.jsx                  # Entry point
└── index.css                 # Global design tokens
```

## Connecting to Backend

All data currently uses `localStorage`. To connect to your team's backend:

1. Replace `localStorage` logic in `UserContext.jsx` with API calls
2. Replace mock weather data in `Dashboard.jsx` and `WeatherWorkouts.jsx` with a real weather API (e.g., OpenWeatherMap)
3. Replace mock chatbot responses in `Chatbot.jsx` with your ML/AI API

## Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder. Deploy to Vercel, Netlify, or GitHub Pages.

## Deploying to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"
# Add "homepage": "https://<username>.github.io/weatherfit"

npm run build
npm run deploy
```

## Team

Frontend — [Your Name]  
Backend — Team members  
ML/AI — Team members
