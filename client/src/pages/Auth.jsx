
import { useState } from 'react'

function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  function switchMode() {
    setIsLogin((previous) => !previous)
    setMessage('')
    setPassword('')
  }

  async function handleSubmit(e) {
    e.preventDefault()

    setMessage('')
    setLoading(true)

    try {
      const endpoint = isLogin ? 'login' : 'register'

      const response = await fetch(
        `http://localhost:5000/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(
            isLogin
              ? { email: email.trim(), password }
              : {
                  full_name: fullName.trim(),
                  email: email.trim(),
                  password,
                }
          ),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed.')
      }

      if (isLogin) {
        if (!data.token || !data.user) {
          throw new Error(
            'Login response is missing account information.'
          )
        }

        localStorage.setItem('edqra_token', data.token)
        localStorage.setItem(
          'edqra_user',
          JSON.stringify(data.user)
        )

        window.location.href = '/'
      } else {
        setMessage('Account created successfully! Please log in.')
        setIsLogin(true)
        setPassword('')
      }
    } catch (error) {
      setMessage(
        error.message || 'Unable to connect to EDQRA server.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div
        className={`auth-card ${isLogin ? 'login-mode' : 'register-mode'}`}
        key={isLogin ? 'login' : 'register'}
      >
        <div className="auth-brand">
          <h1>
            EDQRA<span>.</span>
          </h1>
          <span className="auth-brand-line" />
          <p>EDUCATION & CAREER INTELLIGENCE</p>
        </div>

        <div className="auth-heading">
          <h2>
            {isLogin ? 'Welcome Back' : 'Create Your Account'}
          </h2>

          <p>
            {isLogin
              ? 'Sign in to continue your intelligence journey.'
              : 'Start your education and career intelligence journey.'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="auth-field">
              <label>Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />
            </div>
          )}

          <div className="auth-field">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              required
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              minLength={8}
              required
            />
          </div>

          {message && (
            <p className="auth-message" role="alert">
              {message}
            </p>
          )}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading
              ? 'Please wait...'
              : isLogin
                ? 'Sign In'
                : 'Create Account'}

            {!loading && <span>→</span>}
          </button>
        </form>

        <div className="auth-switch">
          <p>
            {isLogin
              ? "Don't have an account?"
              : 'Already have an account?'}
          </p>

          <button type="button" onClick={switchMode}>
            {isLogin ? 'Create Account' : 'Sign In'}
          </button>
        </div>

        <div className="auth-footer">
          <span>EDQRA INTELLIGENCE SYSTEM</span>
          <span>SECURE ACCESS</span>
        </div>
      </div>
    </div>
  )
}

export default Auth
