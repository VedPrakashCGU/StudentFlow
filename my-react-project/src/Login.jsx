import { useState } from 'react'
import { apiLogin, apiProtectedHello } from './api'
import './Login.css'

export default function Login({ onAuthSuccess }) {
  const [loginId, setLoginId] = useState('')

  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [serverMessage, setServerMessage] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setServerMessage('')

    // Front-end validation
    if (!loginId.trim()) return setError('Username or email is required.')

    if (!password) return setError('Password is required.')
    if (password.length < 6)
      return setError('Password must be at least 6 characters.')

    setLoading(true)
    try {
      const data = await apiLogin({ email: loginId, password })

      // Persist tokens
      const storage = rememberMe ? window.localStorage : window.sessionStorage
      storage.setItem('accessToken', data.access)
      storage.setItem('refreshToken', data.refresh)
      storage.setItem('studentUser', JSON.stringify(data.user || { username: loginId }))

      // Verify with protected endpoint
      const hello = await apiProtectedHello(data.access)
      setServerMessage(hello?.message || 'Login successful')
      onAuthSuccess?.(data.user || { username: loginId })
    } catch (err) {
      setError(err?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="loginCard" role="main" aria-label="Login">
      <h1 className="loginTitle">Welcome Back</h1>
      <p className="loginSubtitle">Sign in to continue your success flow</p>

      <form className="loginForm" onSubmit={onSubmit} noValidate>
        <div className="field">
          <span className="fieldLabel">Username or email</span>
          <div className="inputContainer">
            <svg className="inputIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              className="fieldInput"
              type="text"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              placeholder="you@example.com"
              autoComplete="username"
              disabled={loading}
            />
          </div>
        </div>

        <div className="field">
          <span className="fieldLabel">Password</span>
          <div className="inputContainer">
            <svg className="inputIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
            <input
              className="fieldInput"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              disabled={loading}
            />
          </div>
        </div>

        <div className="row">
          <label className="check">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={loading}
            />
            <span>Remember me</span>
          </label>

          <a className="link" href="#" onClick={(e) => e.preventDefault()}>
            Forgot password?
          </a>
        </div>

        {error ? <div className="error" role="alert">{error}</div> : null}
        {serverMessage ? (
          <div className="success" role="status">
            {serverMessage}
          </div>
        ) : null}

        <button className="primaryBtn" type="submit" disabled={loading}>
          {loading ? (
            <span className="btnLoaderWrapper">
              <svg className="btnLoader" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <circle cx="12" cy="12" r="10" strokeDasharray="40 10" />
              </svg>
              Signing in...
            </span>
          ) : 'Sign in'}
        </button>

        <div className="divider">or</div>

        <div className="socialRow">
          <button
            className="socialBtn"
            type="button"
            onClick={() => alert('Google login (demo)')}
            disabled={loading}
          >
            <svg className="googleIcon" viewBox="0 0 24 24" width="18" height="18">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>
      </form>
    </div>
  )
}
