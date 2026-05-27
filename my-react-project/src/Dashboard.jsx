import { useEffect, useState } from 'react'
import { apiGetProfile, apiGetResumes, apiGetJobs, apiGetNotes } from './api'
import ProfilePage from './ProfilePage'
import ResumeBuilder from './ResumeBuilder'
import StudyPlanner from './StudyPlanner'
import Notes from './Notes'
import JobTracker from './JobTracker'
import TcsNqtTest from './TcsNqtTest'
import './Dashboard.css'

const tools = [
  {
    title: 'Resume Builder',
    description: 'Create ATS-friendly resumes and keep multiple versions for internships or jobs.',
    action: 'Start resume',
    tone: 'blue',
    icon: 'RB',
  },
  {
    title: 'Study Planner',
    description: 'Plan subjects, deadlines, exams, and daily study blocks in one place.',
    action: 'Plan study',
    tone: 'green',
    icon: 'SP',
  },
  {
    title: 'Notes',
    description: 'Save quick notes, useful links, and interview preparation points.',
    action: 'Open notes',
    tone: 'amber',
    icon: 'NT',
  },
  {
    title: 'Job Tracker',
    description: 'Track applications, interview rounds, company details, and follow-ups.',
    action: 'Track jobs',
    tone: 'red',
    icon: 'JT',
  },
  {
    title: 'Course Library',
    description: 'Organize online courses, certificates, and learning progress.',
    action: 'View courses',
    tone: 'violet',
    icon: 'CL',
  },
  {
    title: 'Profile',
    description: 'Keep your student details ready for forms, resumes, and recommendations.',
    action: 'Edit profile',
    tone: 'slate',
    icon: 'PF',
  },
  {
    title: 'TCS NQT Prep',
    description: 'Simulate the TCS National Qualifier Test (NQT) structure inside a timed practice exam.',
    action: 'Start test',
    tone: 'indigo',
    icon: 'TQ',
  },
]

const profileFields = [
  {
    key: 'fullName',
    title: 'Add your full name',
    description: 'This name will appear in your profile and resume.',
  },
  {
    key: 'email',
    title: 'Add your email',
    description: 'Use the email you want recruiters or teachers to contact.',
  },
  {
    key: 'college',
    title: 'Add your college',
    description: 'Enter your school, college, or university name.',
  },
  {
    key: 'course',
    title: 'Add your course',
    description: 'Example: B.Tech Computer Science or BCA.',
  },
  {
    key: 'graduationYear',
    title: 'Add graduation year',
    description: 'This helps personalize resumes and applications.',
  },
  {
    key: 'phone',
    title: 'Add your phone',
    description: 'Keep a contact number ready for applications.',
  },
  {
    key: 'skills',
    title: 'Add your skills',
    description: 'List skills like React, Python, Django, SQL, or communication.',
  },
  {
    key: 'linkedin',
    title: 'Add LinkedIn',
    description: 'Save your professional profile link.',
  },
  {
    key: 'github',
    title: 'Add GitHub',
    description: 'Save your project or coding profile link.',
  },
  {
    key: 'bio',
    title: 'Add a short bio',
    description: 'Write a few lines about your goals, interests, or projects.',
  },
]

function getProfileKey(student) {
  return `studentProfile:${student?.id || student?.email || student?.username || 'guest'}`
}

function getAccessToken() {
  return window.localStorage.getItem('accessToken') || window.sessionStorage.getItem('accessToken')
}

function getSavedProfile(student) {
  const saved = window.localStorage.getItem(getProfileKey(student)) || window.localStorage.getItem('studentProfile')
  if (!saved) return {}

  try {
    const parsed = JSON.parse(saved)
    if (parsed && typeof parsed === 'object') return parsed
  } catch {
    window.localStorage.removeItem('studentProfile')
  }

  return {}
}

export default function Dashboard({ student, onLogout }) {
  const displayName = student?.username || student?.email || 'Student'
  const profileInitial = displayName.slice(0, 1).toUpperCase()
  const [page, setPage] = useState('home')
  const [profile, setProfile] = useState(() => getSavedProfile(student))
  const [resumesCount, setResumesCount] = useState(0)
  const [jobsCount, setJobsCount] = useState(0)
  const [notesCount, setNotesCount] = useState(0)

  useEffect(() => {
    const accessToken = getAccessToken()
    if (!accessToken) return

    let ignore = false
    apiGetProfile(accessToken)
      .then((serverProfile) => {
        if (ignore) return
        setProfile(serverProfile)
        window.localStorage.setItem(getProfileKey(student), JSON.stringify(serverProfile))
        window.localStorage.removeItem('studentProfile')
      })
      .catch(() => {})

    return () => {
      ignore = true
    }
  }, [student])

  // Fetch dashboard statistics dynamically
  useEffect(() => {
    const token = getAccessToken()
    
    // Fallback: Read counts from local storage first so offline state is accurate
    Promise.resolve().then(() => {
      const savedResumes = window.localStorage.getItem(`studentResume:${student?.id || student?.email || student?.username || 'guest'}`) || window.localStorage.getItem('studentResume')
      setResumesCount(savedResumes ? 1 : 0)

      const savedNotes = window.localStorage.getItem('studentNotesLocal')
      if (savedNotes) {
        try {
          setNotesCount(JSON.parse(savedNotes).length)
        } catch {
          setNotesCount(0)
        }
      }

      const savedJobs = window.localStorage.getItem('studentJobsLocal')
      if (savedJobs) {
        try {
          setJobsCount(JSON.parse(savedJobs).length)
        } catch {
          setJobsCount(0)
        }
      }
    })

    if (!token) return

    let ignore = false

    apiGetResumes(token)
      .then((data) => {
        if (!ignore) setResumesCount(data.length)
      })
      .catch(() => {})

    apiGetNotes(token)
      .then((data) => {
        if (!ignore) {
          setNotesCount(data.length)
          window.localStorage.setItem('studentNotesLocal', JSON.stringify(data))
        }
      })
      .catch(() => {})

    apiGetJobs(token)
      .then((data) => {
        if (!ignore) {
          setJobsCount(data.length)
          window.localStorage.setItem('studentJobsLocal', JSON.stringify(data))
        }
      })
      .catch(() => {})

    return () => {
      ignore = true
    }
  }, [student, page])
  const missingProfileFields = profileFields.filter((field) => !String(profile[field.key] || '').trim())
  const completedProfileFields = profileFields.length - missingProfileFields.length
  const profileProgress = Math.round((completedProfileFields / profileFields.length) * 100)
  const focusStatus =
    profileProgress === 100 ? 'Complete' : profileProgress >= 50 ? 'In progress' : 'Needs setup'
  const visibleNextSteps = missingProfileFields.slice(0, 3)
  const focusItems = [
    {
      label: 'Complete student profile',
      complete: profileProgress === 100,
      detail: `${completedProfileFields}/${profileFields.length} fields complete`,
    },
    {
      label: missingProfileFields[0]?.title || 'Profile details complete',
      complete: !missingProfileFields[0],
      detail: missingProfileFields[0]?.description || 'All profile fields are filled.',
    },
    {
      label: missingProfileFields[1]?.title || 'Ready for resume builder',
      complete: !missingProfileFields[1],
      detail: missingProfileFields[1]?.description || 'Your profile can now support resume creation.',
    },
  ]

  if (page === 'profile') {
    return (
      <ProfilePage
        displayName={displayName}
        student={student}
        onBack={() => setPage('home')}
        onLogout={onLogout}
        onProfileSaved={setProfile}
      />
    )
  }

  if (page === 'resume') {
    return (
      <ResumeBuilder
        student={student}
        onBack={() => setPage('home')}
        onLogout={onLogout}
      />
    )
  }

  if (page === 'study') {
    return <StudyPlanner onBack={() => setPage('home')} onLogout={onLogout} />
  }

  if (page === 'notes') {
    return <Notes onBack={() => setPage('home')} onLogout={onLogout} />
  }

  if (page === 'jobs') {
    return <JobTracker student={student} onBack={() => setPage('home')} onLogout={onLogout} />
  }

  if (page === 'tcs-nqt') {
    return <TcsNqtTest student={student} onBack={() => setPage('home')} onLogout={onLogout} />
  }

  return (
    <main className="dashboardPage">
      <div className="dashboardShell">
        <header className="topBar">
          <div className="brandLockup">
            <div className="studentFlowLogoMark">🌊</div>
            <div>
              <div className="studentFlowLogoText">
                <span className="brandPrimary">Student</span>
                <span className="brandSecondary">Flow</span>
              </div>
              <p className="eyebrow">Welcome back, {displayName}</p>
            </div>
          </div>
          <div className="topActions">
            <button
              className="profileCircleButton"
              type="button"
              onClick={() => setPage('profile')}
              aria-label="Open profile"
              title="Open profile"
            >
              {profileInitial}
            </button>
            <button className="logoutButton" type="button" onClick={onLogout}>
              Logout
            </button>
          </div>
        </header>

        <section className="heroPanel" aria-label="Student overview">
          <div className="heroCopy">
            <p className="eyebrow">Today</p>
            <h2>Build your resume, track goals, and keep your student life organized.</h2>
            <p>
              Your personal dashboard brings career tools, study planning, notes, and profile
              details together after login.
            </p>
            <div className="heroActions">
              <button className="primaryAction" type="button" onClick={() => setPage('resume')}>
                Open Resume Builder
              </button>
              <button className="secondaryAction" type="button" onClick={() => setPage('profile')}>
                Update Profile
              </button>
            </div>
          </div>

          <aside className="focusPanel" aria-label="Focus plan">
            <div className="focusHeader">
              <span>Focus plan</span>
              <strong data-status={focusStatus.toLowerCase().replace(' ', '-')}>{focusStatus}</strong>
            </div>
            <div
              className="progressTrack"
              aria-label={`Profile completion ${profileProgress}%`}
              aria-valuemax="100"
              aria-valuemin="0"
              aria-valuenow={profileProgress}
              role="progressbar"
            >
              <span style={{ width: `${profileProgress}%` }} />
            </div>
            <p className="focusProgressText">{profileProgress}% profile completed</p>
            <ul className="focusList">
              {focusItems.map((item) => (
                <li key={item.label}>
                  <span className={`checkDot${item.complete ? '' : ' muted'}`} />
                  <div>
                    <strong>{item.label}</strong>
                    <small>{item.detail}</small>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="quickStats" aria-label="Progress overview">
          <div className="statItem">
            <strong>{resumesCount}</strong>
            <span>Resumes</span>
          </div>
          <div className="statItem">
            <strong>{jobsCount}</strong>
            <span>Applications</span>
          </div>
          <div className="statItem">
            <strong>{notesCount}</strong>
            <span>Notes</span>
          </div>
          <div className="statItem">
            <strong>6</strong>
            <span>Tools ready</span>
          </div>
        </section>

        <div className="studentQuoteCard">
          <span className="quoteIcon">“</span>
          <p className="quoteText">The secret of getting ahead is getting started. Focus on your flow, one step at a time.</p>
          <span className="quoteAuthor">— StudentFlow Inspiration</span>
        </div>

        <section className="contentGrid">
          <div className="toolSection" aria-label="Student tools">
            <div className="sectionHeader">
              <div>
                <h2>Your tools</h2>
                <p>Choose what you want to work on next.</p>
              </div>
              <span className="sectionPill">Personalized</span>
            </div>

            <div className="toolGrid">
              {tools.map((tool) => (
                <article className="toolCard" data-tone={tool.tone} key={tool.title}>
                  <div className="toolTop">
                    <div className="toolIcon" aria-hidden="true">
                      {tool.icon}
                    </div>
                    <span className="toolBadge">Student</span>
                  </div>
                  <h3>{tool.title}</h3>
                  <p>{tool.description}</p>
                  <button
                    className="toolButton"
                    type="button"
                    onClick={
                      tool.title === 'Profile'
                        ? () => setPage('profile')
                        : tool.title === 'Resume Builder'
                          ? () => setPage('resume')
                          : tool.title === 'Study Planner'
                            ? () => setPage('study')
                            : tool.title === 'Notes'
                              ? () => setPage('notes')
                              : tool.title === 'Job Tracker'
                                ? () => setPage('jobs')
                                : tool.title === 'TCS NQT Prep'
                                  ? () => setPage('tcs-nqt')
                                  : undefined
                    }
                  >
                    {tool.action}
                  </button>
                </article>
              ))}
            </div>
          </div>

          <aside className="sidePanel" aria-label="Next steps">
            <div className="sectionHeader compact">
              <div>
                <h2>Next steps</h2>
                <p>
                  {missingProfileFields.length
                    ? `${missingProfileFields.length} profile field${missingProfileFields.length === 1 ? '' : 's'} left to complete.`
                    : 'Your profile is complete.'}
                </p>
              </div>
            </div>
            {visibleNextSteps.length ? (
              visibleNextSteps.map((field, index) => (
                <button
                  className="nextStep"
                  type="button"
                  onClick={() => setPage('profile')}
                  key={field.key}
                >
                  <span>{index + 1}</span>
                  <div>
                    <strong>{field.title}</strong>
                    <p>{field.description}</p>
                  </div>
                </button>
              ))
            ) : (
              <div className="nextStepComplete">
                <strong>Profile complete</strong>
                <p>You have filled all profile fields. Nice, the dashboard can now use your details.</p>
              </div>
            )}
          </aside>
        </section>

      </div>
    </main>
  )
}
