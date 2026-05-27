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
    <div className="loginPage">
      <div className="loginCard" role="main" aria-label="Login">
        <h1 className="loginTitle">Login</h1>

        <p className="loginSubtitle">Enter your credentials to continue</p>


        <form className="loginForm" onSubmit={onSubmit} noValidate>
          <label className="field">
            <span className="fieldLabel">Username or email</span>
            <input
              className="fieldInput"
              type="text"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              placeholder="you@example.com"
              autoComplete="username"
              disabled={loading}
            />
          </label>


          <label className="field">
            <span className="fieldLabel">Password</span>
            <input
              className="fieldInput"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              disabled={loading}
            />
          </label>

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
            {loading ? 'Signing in...' : 'Sign in'}
          </button>

          <div className="divider">or</div>

          <div className="socialRow">
            <button
              className="socialBtn"
              type="button"
              onClick={() => alert('Google login (demo)')}
              disabled={loading}
            >
              Continue with Google
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
