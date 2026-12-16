
import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

import Home from './pages/Home'
import Education from './pages/Education'
import Career from './pages/Career'
import Assessment from './pages/Assessment'
import Compare from './pages/Compare'
import Dashboard from './pages/Dashboard'
import Auth from './pages/Auth'

import './App.css'

function App() {
  const location = useLocation()

  const [token, setToken] = useState(
    () => localStorage.getItem('edqra_token')
  )

  const [theme, setTheme] = useState(
    () => localStorage.getItem('edqra_theme') || 'dark'
  )

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem('edqra_token'))
    }

    window.addEventListener('storage', handleStorageChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  function handleToggleTheme() {
    setTheme((currentTheme) => {
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark'
      localStorage.setItem('edqra_theme', newTheme)
      return newTheme
    })
  }

  function handleLogout() {
    localStorage.removeItem('edqra_token')
    setToken(null)
    window.location.href = '/auth'
  }

  return (
    <div className="app" data-theme={theme}>
      <Routes>
        <Route
          path="/auth"
          element={token ? <Navigate to="/" replace /> : <Auth />}
        />

        <Route
          path="*"
          element={
            token ? (
              <>
                <Navbar
                  onLogout={handleLogout}
                  theme={theme}
                  onToggleTheme={handleToggleTheme}
                />

                <div className="workspace">
                  <Sidebar />

                  <main className="main-content">
                    <div
                      key={location.pathname}
                      className="page-transition"
                    >
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/education" element={<Education />} />
                        <Route path="/career" element={<Career />} />
                        <Route path="/assessment" element={<Assessment />} />
                        <Route path="/compare" element={<Compare />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route
                          path="*"
                          element={<Navigate to="/" replace />}
                        />
                      </Routes>
                    </div>
                  </main>
                </div>
              </>
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
      </Routes>
    </div>
  )
}

export default App
