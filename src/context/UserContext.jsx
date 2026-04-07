import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('wf_user')
      return stored ? JSON.parse(stored) : null
    } catch { return null }
  })

  const [profile, setProfile] = useState(() => {
    try {
      const stored = localStorage.getItem('wf_profile')
      return stored ? JSON.parse(stored) : null
    } catch { return null }
  })

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return !!localStorage.getItem('wf_user')
  })

  const login = (userData) => {
    localStorage.setItem('wf_user', JSON.stringify(userData))
    setUser(userData)
    setIsLoggedIn(true)
  }

  const logout = () => {
    localStorage.removeItem('wf_user')
    setUser(null)
    setIsLoggedIn(false)
    setProfile(null)
  }

  const updateProfile = (profileData) => {
    const bmi = calculateBMI(profileData.weight, profileData.height)
    const fullProfile = {
      ...profileData,
      bmi: bmi.value,
      bmiCategory: bmi.category,
      updatedAt: new Date().toISOString(),
    }
    localStorage.setItem('wf_profile', JSON.stringify(fullProfile))
    setProfile(fullProfile)
    return fullProfile
  }

  const calculateBMI = (weight, height) => {
    const h = height / 100
    const value = +(weight / (h * h)).toFixed(1)
    let category = ''
    if (value < 18.5) category = 'Underweight'
    else if (value < 25) category = 'Normal weight'
    else if (value < 30) category = 'Overweight'
    else category = 'Obese'
    return { value, category }
  }

  // Prompt re-entry of stats every 30 days
  const needsProfileUpdate = () => {
    if (!profile?.updatedAt) return true
    const daysSince = (Date.now() - new Date(profile.updatedAt)) / (1000 * 60 * 60 * 24)
    return daysSince > 30
  }

  return (
    <UserContext.Provider value={{
      user, profile, isLoggedIn,
      login, logout, updateProfile,
      needsProfileUpdate, calculateBMI
    }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser must be inside UserProvider')
  return ctx
}
