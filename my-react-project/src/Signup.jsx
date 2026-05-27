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
    <div className="signupPage">
      <div className="signupCard" role="main" aria-label="Sign up">
        <h1 className="signupTitle">Create account</h1>
        <p className="signupSubtitle">Join us in seconds</p>

        <form className="signupForm" onSubmit={onSubmit} noValidate>
          <label className="field">
            <span className="fieldLabel">Name</span>
            <input
              className="fieldInput"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              autoComplete="name"
              disabled={loading}
            />
          </label>

          <label className="field">
            <span className="fieldLabel">Email</span>
            <input
              className="fieldInput"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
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
              placeholder="At least 6 characters"
              autoComplete="new-password"
              disabled={loading}
            />
          </label>

          <label className="field">
            <span className="fieldLabel">Confirm password</span>
            <input
              className="fieldInput"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat password"
              autoComplete="new-password"
              disabled={loading}
            />
          </label>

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
            {loading ? 'Creating...' : 'Sign up'}
          </button>

          <p className="finePrint">
            Already have an account?{' '}
            <button className="textButton" type="button" onClick={onNavigateLogin}>
              Sign in
            </button>
          </p>
        </form>
      </div>
    </div>
  )
}
