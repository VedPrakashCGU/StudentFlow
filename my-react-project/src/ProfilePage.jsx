import { useEffect, useState } from 'react'
import { apiGetProfile, apiSaveProfile } from './api'
import './ProfilePage.css'

function createDefaultProfile(student) {
  return {
    fullName: student?.username || '',
    email: student?.email || '',
    college: '',
    course: '',
    graduationYear: '',
    phone: '',
    skills: '',
    linkedin: '',
    github: '',
    bio: '',
  }
}

function getProfileKey(student) {
  return `studentProfile:${student?.id || student?.email || student?.username || 'guest'}`
}

function getAccessToken() {
  return window.localStorage.getItem('accessToken') || window.sessionStorage.getItem('accessToken')
}

function readSavedProfile(student) {
  const scopedSaved = window.localStorage.getItem(getProfileKey(student))
  const legacySaved = window.localStorage.getItem('studentProfile')
  const saved = scopedSaved || legacySaved
  if (!saved) return null

  try {
    const parsed = JSON.parse(saved)
    if (parsed && typeof parsed === 'object') return parsed
  } catch {
    window.localStorage.removeItem(getProfileKey(student))
  }

  return null
}

export default function ProfilePage({ displayName, student, onBack, onLogout, onProfileSaved }) {
  const [savedMessage, setSavedMessage] = useState('')
  const [profile, setProfile] = useState(() => {
    return { ...createDefaultProfile(student), ...readSavedProfile(student) }
  })

  useEffect(() => {
    const accessToken = getAccessToken()
    if (!accessToken) return

    let ignore = false
    apiGetProfile(accessToken)
      .then((serverProfile) => {
        if (ignore) return
        const nextProfile = { ...createDefaultProfile(student), ...serverProfile }
        setProfile(nextProfile)
        window.localStorage.setItem(getProfileKey(student), JSON.stringify(nextProfile))
        window.localStorage.removeItem('studentProfile')
        onProfileSaved?.(nextProfile)
      })
      .catch(() => {
        setSavedMessage('Could not load saved profile from server. Showing local draft.')
      })

    return () => {
      ignore = true
    }
  }, [student, onProfileSaved])

  function updateProfileField(field, value) {
    setSavedMessage('')
    setProfile((current) => ({ ...current, [field]: value }))
  }

  async function saveProfile(event) {
    event.preventDefault()
    const accessToken = getAccessToken()

    try {
      const savedProfile = accessToken ? await apiSaveProfile(accessToken, profile) : profile
      const nextProfile = { ...createDefaultProfile(student), ...savedProfile }
      window.localStorage.setItem(getProfileKey(student), JSON.stringify(nextProfile))
      window.localStorage.removeItem('studentProfile')
      setProfile(nextProfile)
      onProfileSaved?.(nextProfile)
      setSavedMessage('Profile saved successfully.')
    } catch {
      window.localStorage.setItem(getProfileKey(student), JSON.stringify(profile))
      onProfileSaved?.(profile)
      setSavedMessage('Saved locally, but server save failed. Please try again.')
    }
  }

  return (
    <main className="profilePage">
      <div className="profileShell">
        <header className="profileTopBar">
          <button className="backButton" type="button" onClick={onBack}>
            Back to home
          </button>
          <button className="profileLogoutButton" type="button" onClick={onLogout}>
            Logout
          </button>
        </header>

        <section className="profileHero">
          <div>
            <p className="profileEyebrow">Student profile</p>
            <h1>Update your profile</h1>
            <p>
              Keep your academic, contact, and career details ready for resumes and applications.
            </p>
          </div>
          <div className="profileHeroCard">
            <span>Signed in as</span>
            <strong>{displayName}</strong>
          </div>
        </section>

        <section className="profileGrid" aria-label="Update profile form">
          <form className="profileForm" onSubmit={saveProfile}>
            <label className="profileField">
              <span>Full name</span>
              <input
                type="text"
                value={profile.fullName}
                onChange={(event) => updateProfileField('fullName', event.target.value)}
                placeholder="Your full name"
              />
            </label>

            <label className="profileField">
              <span>Email</span>
              <input
                type="email"
                value={profile.email}
                onChange={(event) => updateProfileField('email', event.target.value)}
                placeholder="you@example.com"
              />
            </label>

            <label className="profileField">
              <span>College</span>
              <input
                type="text"
                value={profile.college}
                onChange={(event) => updateProfileField('college', event.target.value)}
                placeholder="College or university"
              />
            </label>

            <label className="profileField">
              <span>Course</span>
              <input
                type="text"
                value={profile.course}
                onChange={(event) => updateProfileField('course', event.target.value)}
                placeholder="B.Tech Computer Science"
              />
            </label>

            <label className="profileField">
              <span>Graduation year</span>
              <input
                type="text"
                value={profile.graduationYear}
                onChange={(event) => updateProfileField('graduationYear', event.target.value)}
                placeholder="2027"
              />
            </label>

            <label className="profileField">
              <span>Phone</span>
              <input
                type="tel"
                value={profile.phone}
                onChange={(event) => updateProfileField('phone', event.target.value)}
                placeholder="+91 98765 43210"
              />
            </label>

            <label className="profileField wide">
              <span>Skills</span>
              <input
                type="text"
                value={profile.skills}
                onChange={(event) => updateProfileField('skills', event.target.value)}
                placeholder="React, Python, Django, SQL"
              />
            </label>

            <label className="profileField">
              <span>LinkedIn</span>
              <input
                type="url"
                value={profile.linkedin}
                onChange={(event) => updateProfileField('linkedin', event.target.value)}
                placeholder="https://linkedin.com/in/username"
              />
            </label>

            <label className="profileField">
              <span>GitHub</span>
              <input
                type="url"
                value={profile.github}
                onChange={(event) => updateProfileField('github', event.target.value)}
                placeholder="https://github.com/username"
              />
            </label>

            <label className="profileField wide">
              <span>Short bio</span>
              <textarea
                value={profile.bio}
                onChange={(event) => updateProfileField('bio', event.target.value)}
                placeholder="Write 2-3 lines about your goals, interests, or projects."
                rows="4"
              />
            </label>

            <div className="profileActions">
              <button className="profilePrimaryButton" type="submit">
                Save profile
              </button>
              {savedMessage ? <span className="saveMessage">{savedMessage}</span> : null}
            </div>
          </form>

          <aside className="profilePreview" aria-label="Profile preview">
            <div className="previewAvatar">{(profile.fullName || displayName).slice(0, 1)}</div>
            <h2>{profile.fullName || displayName}</h2>
            <p>{profile.course || 'Add your course'}</p>
            <dl>
              <div>
                <dt>College</dt>
                <dd>{profile.college || 'Not added'}</dd>
              </div>
              <div>
                <dt>Graduation</dt>
                <dd>{profile.graduationYear || 'Not added'}</dd>
              </div>
              <div>
                <dt>Skills</dt>
                <dd>{profile.skills || 'Not added'}</dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>{profile.phone || profile.email || 'Not added'}</dd>
              </div>
            </dl>
          </aside>
        </section>
      </div>
    </main>
  )
}
