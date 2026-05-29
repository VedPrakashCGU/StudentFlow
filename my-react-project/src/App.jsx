import { useEffect, useState } from 'react'
import Dashboard from './Dashboard'
import Login from './Login'
import Signup from './Signup'
import StudentFlowGraphic from './component/StudentFlowGraphic'
import './App.css'

function App() {
  const [mode, setMode] = useState('login')
  const [student, setStudent] = useState(() => {
    const saved = window.localStorage.getItem('studentUser') || window.sessionStorage.getItem('studentUser')
    if (!saved) return null

    try {
      return JSON.parse(saved)
    } catch {
      return null
    }
  })

  useEffect(() => {
    const onNavigateLogin = () => setMode('login')
    window.addEventListener('app:navigate-login', onNavigateLogin)
    return () => window.removeEventListener('app:navigate-login', onNavigateLogin)
  }, [])

  function handleLogout() {
    window.localStorage.removeItem('accessToken')
    window.localStorage.removeItem('refreshToken')
    window.localStorage.removeItem('studentUser')
    window.sessionStorage.removeItem('accessToken')
    window.sessionStorage.removeItem('refreshToken')
    window.sessionStorage.removeItem('studentUser')
    setStudent(null)
    setMode('login')
  }

  if (student) {
    return <Dashboard student={student} onLogout={handleLogout} />
  }

  return (
    <div className="authContainer">
      <div className="authGraphicsPanel">
        <StudentFlowGraphic />
      </div>
      <div className="authFormPanel">
        <div className="authFormWrapper">
          <div className="authTabs">
            <button
              className="authTab"
              type="button"
              onClick={() => setMode('login')}
              data-active={mode === 'login'}
            >
              Sign in
            </button>
            <button
              className="authTab"
              type="button"
              onClick={() => setMode('signup')}
              data-active={mode === 'signup'}
            >
              Create Account
            </button>
          </div>

          {mode === 'login' ? (
            <Login onAuthSuccess={setStudent} />
          ) : (
            <Signup onAuthSuccess={setStudent} onNavigateLogin={() => setMode('login')} />
          )}
        </div>
      </div>
    </div>
  )
}

export default App






