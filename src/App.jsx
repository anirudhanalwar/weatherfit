import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { UserProvider, useUser } from './context/UserContext'

import Login from './pages/Login'
import Register from './pages/Register'
import UserSetup from './pages/UserSetup'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import WeatherWorkouts from './pages/WeatherWorkouts'
import DietPlan from './pages/DietPlan'
import Challenges from './pages/Challenges'
import EcoAction from './pages/EcoAction'
import Chatbot from './pages/Chatbot'
import Profile from './pages/Profile'
import SeasonalFruits from './pages/SeasonalFruits'

function ProtectedRoute({ children }) {
  const { isLoggedIn, profile } = useUser()
  if (!isLoggedIn) return <Navigate to="/login" replace />
  if (!profile) return <Navigate to="/setup" replace />
  return children
}

function AppRoutes() {
  const { isLoggedIn } = useUser()
  return (
    <Routes>
      <Route path="/login" element={isLoggedIn ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/register" element={isLoggedIn ? <Navigate to="/" replace /> : <Register />} />
      <Route path="/setup" element={<UserSetup />} />
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="weather" element={<WeatherWorkouts />} />
        <Route path="diet" element={<DietPlan />} />
        <Route path="fruits" element={<SeasonalFruits />} />
        <Route path="challenges" element={<Challenges />} />
        <Route path="eco" element={<EcoAction />} />
        <Route path="chatbot" element={<Chatbot />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </UserProvider>
  )
}
