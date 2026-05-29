import { useState } from 'react'
import { apiProtectedHello, apiRegister } from './api'
import './Signup.css'

function normalizeApiErrorMessage(err) {
  if (!err) return 'Registration failed'

  // Our api.js throws: new Error(detail)
  if (typeof err === 'string') return err
  if (err instanceof Error && err.message) return err.message

  // Axios-like shape (just in case)
  const maybeData = err?.response?.data
  if (maybeData) {
    if (typeof maybeData.detail === 'string') return maybeData.detail
    if (typeof maybeData.email === 'string') return maybeData.email
    if (Array.isArray(maybeData.email) && maybeData.email.length > 0)
      return maybeData.email.join(', ')
    if (Array.isArray(maybeData.non_field_errors) && maybeData.non_field_errors.length > 0)
      return maybeData.non_field_errors.join(', ')
  }

  // Fallback: try common top-level fields
  const top = err?.data || err
  if (top?.detail && typeof top.detail === 'string') return top.detail
  if (top?.email && typeof top.email === 'string') return top.email

  return 'Registration failed'
}

export default function Signup({ onAuthSuccess, onNavigateLogin }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [serverMessage, setServerMessage] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setServerMessage('')

    if (!name.trim()) return setError('Name is required.')
    if (!email.trim()) return setError('Email is required.')
    if (!email.includes('@')) return setError('Enter a valid email address.')
    if (!password) return setError('Password is required.')
    if (password.length < 6)
      return setError('Password must be at least 6 characters.')
    if (password !== confirmPassword)
      return setError('Password and confirmation do not match.')

    setLoading(true)
    try {
      const data = await apiRegister({ name, email, password })

      window.localStorage.setItem('accessToken', data.access)
      window.localStorage.setItem('refreshToken', data.refresh)
      window.localStorage.setItem('studentUser', JSON.stringify(data.user || { username: name, email }))

      const hello = await apiProtectedHello(data.access)
      setServerMessage(hello?.message || 'Account created successfully')
      onAuthSuccess?.(data.user || { username: name, email })
    } catch (err) {
      setError(normalizeApiErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="signupCard" role="main" aria-label="Sign up">
      <h1 className="signupTitle">Create Account</h1>
      <p className="signupSubtitle">Begin your placement journey in seconds</p>

      <form className="signupForm" onSubmit={onSubmit} noValidate>
        <div className="field">
          <span className="fieldLabel">Name</span>
          <div className="inputContainer">
            <svg className="inputIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              className="fieldInput"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              autoComplete="name"
              disabled={loading}
            />
          </div>
        </div>

        <div className="field">
          <span className="fieldLabel">Email</span>
          <div className="inputContainer">
            <svg className="inputIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <input
              className="fieldInput"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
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
              placeholder="At least 6 characters"
              autoComplete="new-password"
              disabled={loading}
            />
          </div>
        </div>

        <div className="field">
          <span className="fieldLabel">Confirm password</span>
          <div className="inputContainer">
            <svg className="inputIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
            <input
              className="fieldInput"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat password"
              autoComplete="new-password"
              disabled={loading}
            />
          </div>
        </div>

        {error ? (
          <div className="error" role="alert">
            {error}
          </div>
        ) : null}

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
              Creating...
            </span>
          ) : 'Sign up'}
        </button>

        <p className="finePrint">
          Already have an account?{' '}
          <button className="textButton" type="button" onClick={onNavigateLogin}>
            Sign in
          </button>
        </p>
      </form>
    </div>
  )
}
