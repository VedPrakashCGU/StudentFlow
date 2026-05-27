import { useEffect, useState } from 'react'
import { apiGetJobs, apiSaveJob, apiDeleteJob } from './api'
import './JobTracker.css'

const STAGES = ['Wishlist', 'Applied', 'Interviewing', 'Offer', 'Rejected']

function getAccessToken() {
  return window.localStorage.getItem('accessToken') || window.sessionStorage.getItem('accessToken')
}

export default function JobTracker({ onBack, onLogout }) {
  const [jobs, setJobs] = useState([])
  const [activeTab, setActiveTab] = useState('All')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editingJob, setEditingJob] = useState(null)

  const [selectedSkill, setSelectedSkill] = useState('React Developer')
  const [expTier, setExpTier] = useState('fresher')
  const [jobAge, setJobAge] = useState('2')

  function getLinkedInLink() {
    const q = encodeURIComponent(selectedSkill)
    const expCode = expTier === 'fresher' ? '2' : '4'
    const ageSeconds = jobAge === '1' ? '86400' : jobAge === '2' ? '172800' : '604800'
    return `https://www.linkedin.com/jobs/search/?keywords=${q}&f_E=${expCode}&f_TPR=r${ageSeconds}`
  }

  function getNaukriLink() {
    const slug = selectedSkill.toLowerCase().replace(/\s+/g, '-')
    const base = expTier === 'fresher'
      ? `https://www.naukri.com/${slug}-jobs-for-freshers`
      : `https://www.naukri.com/${slug}-jobs?experience=2`
    return `${base}&jobAge=${jobAge}`
  }

  function getIndeedLink() {
    const q = encodeURIComponent(selectedSkill)
    const level = expTier === 'fresher' ? 'entry_level' : 'mid_level'
    return `https://www.indeed.com/jobs?q=${q}&explvl=${level}&fromage=${jobAge}`
  }

  // Form states
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [status, setStatus] = useState('Applied')
  const [dateApplied, setDateApplied] = useState(() => new Date().toISOString().split('T')[0])
  const [nextStep, setNextStep] = useState('')
  const [notes, setNotes] = useState('')
  const [salary, setSalary] = useState('')

  function loadLocalJobs() {
    const saved = window.localStorage.getItem('studentJobsLocal')
    if (saved) {
      try {
        setJobs(JSON.parse(saved))
      } catch {
        setJobs([])
      }
    }
  }

  function saveLocalJobs(updated) {
    window.localStorage.setItem('studentJobsLocal', JSON.stringify(updated))
  }

  // Load jobs
  useEffect(() => {
    const token = getAccessToken()
    if (token) {
      apiGetJobs(token)
        .then((data) => {
          setJobs(data)
          window.localStorage.setItem('studentJobsLocal', JSON.stringify(data))
        })
        .catch(() => {
          Promise.resolve().then(() => loadLocalJobs())
        })
    } else {
      Promise.resolve().then(() => loadLocalJobs())
    }
  }, [])


  // Handle Form submit
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!company.trim()) {
      setError('Company name is required.')
      return
    }

    const jobPayload = {
      company,
      role,
      status,
      dateApplied,
      nextStep,
      notes,
      salary,
    }

    const token = getAccessToken()

    if (editingJob) {
      // Edit
      const updatedJobs = jobs.map((j) =>
        j.id === editingJob.id ? { ...j, ...jobPayload, updated_at: new Date().toISOString() } : j
      )
      setJobs(updatedJobs)
      saveLocalJobs(updatedJobs)

      if (token && typeof editingJob.id === 'number') {
        try {
          await apiSaveJob(token, jobPayload, editingJob.id)
          setSuccess('Application updated in cloud.')
        } catch {
          setSuccess('Updated locally (offline).')
        }
      } else {
        setSuccess('Updated locally.')
      }

      setEditingJob(null)
    } else {
      // Create
      const tempId = Date.now()
      const newJob = {
        id: tempId,
        ...jobPayload,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      const updatedJobs = [newJob, ...jobs]
      setJobs(updatedJobs)
      saveLocalJobs(updatedJobs)

      if (token) {
        try {
          const saved = await apiSaveJob(token, jobPayload)
          setJobs((current) => current.map((j) => (j.id === tempId ? saved : j)))
          const finalJobs = updatedJobs.map((j) => (j.id === tempId ? saved : j))
          saveLocalJobs(finalJobs)
          setSuccess('Application synced to cloud.')
        } catch {
          setSuccess('Saved locally (offline).')
        }
      } else {
        setSuccess('Saved locally.')
      }
    }

    // Reset Form
    setCompany('')
    setRole('')
    setStatus('Applied')
    setDateApplied(new Date().toISOString().split('T')[0])
    setNextStep('')
    setNotes('')
    setSalary('')
  }

  // Start editing
  function startEdit(job) {
    setEditingJob(job)
    setCompany(job.company)
    setRole(job.role || '')
    setStatus(job.status || 'Applied')
    setDateApplied(job.dateApplied || '')
    setNextStep(job.nextStep || '')
    setNotes(job.notes || '')
    setSalary(job.salary || '')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Cancel edit
  function cancelEdit() {
    setEditingJob(null)
    setCompany('')
    setRole('')
    setStatus('Applied')
    setDateApplied(new Date().toISOString().split('T')[0])
    setNextStep('')
    setNotes('')
    setSalary('')
  }

  // Handle delete
  async function handleDelete(jobId) {
    if (!confirm('Are you sure you want to delete this job application?')) return

    setError('')
    setSuccess('')

    const updatedJobs = jobs.filter((j) => j.id !== jobId)
    setJobs(updatedJobs)
    saveLocalJobs(updatedJobs)

    const token = getAccessToken()
    if (token && typeof jobId === 'number') {
      try {
        await apiDeleteJob(token, jobId)
        setSuccess('Application deleted from cloud.')
      } catch {
        setSuccess('Deleted locally (will sync later).')
      }
    } else {
      setSuccess('Application deleted.')
    }
  }

  // Filter jobs by tab
  const filteredJobs = jobs.filter((job) => activeTab === 'All' || job.status === activeTab)

  // Status counters
  const counts = STAGES.reduce(
    (acc, stage) => {
      acc[stage] = jobs.filter((j) => j.status === stage).length
      return acc
    },
    { All: jobs.length }
  )

  return (
    <main className="jobPage">
      <div className="jobShell">
        <header className="jobTopBar">
          <button className="jobSecondaryButton" type="button" onClick={onBack}>
            Back to home
          </button>
          <button className="jobSecondaryButton" type="button" onClick={onLogout}>
            Logout
          </button>
        </header>

        <section className="jobHero">
          <div>
            <p className="jobEyebrow">Job tracker</p>
            <h1>Manage Your Applications</h1>
            <p>Track internship and job applications, company interview rounds, follow-ups, and offers.</p>
          </div>
          <div className="jobHeroStats">
            <div className="jobMiniStat">
              <strong>{jobs.filter((j) => j.status === 'Interviewing').length}</strong>
              <span>Interviews</span>
            </div>
            <div className="jobMiniStat">
              <strong>{jobs.filter((j) => j.status === 'Offer').length}</strong>
              <span>Offers 🎉</span>
            </div>
          </div>
        </section>

        <div className="jobWorkspace">
          {/* Add / Edit Form Panel */}
          <aside className="jobFormPanel">
            <form onSubmit={handleSubmit} className="jobForm">
              <h2>{editingJob ? 'Edit Application' : 'Track New Application'}</h2>

              {error && <div className="jobError">{error}</div>}
              {success && <div className="jobSuccess">{success}</div>}

              <label className="jobField">
                <span>Company Name *</span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Google, Stripe, etc."
                  required
                />
              </label>

              <label className="jobField">
                <span>Role / Position</span>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Software Engineer Intern"
                />
              </label>

              <div className="jobInlineFields">
                <label className="jobField">
                  <span>Application Stage</span>
                  <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    {STAGES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="jobField">
                  <span>Date Applied</span>
                  <input
                    type="date"
                    value={dateApplied}
                    onChange={(e) => setDateApplied(e.target.value)}
                  />
                </label>
              </div>

              <div className="jobInlineFields">
                <label className="jobField">
                  <span>Compensation / Salary</span>
                  <input
                    type="text"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    placeholder="e.g. ₹50,000/mo or $80/hr"
                  />
                </label>

                <label className="jobField">
                  <span>Next Step</span>
                  <input
                    type="text"
                    value={nextStep}
                    onChange={(e) => setNextStep(e.target.value)}
                    placeholder="e.g. Technical interview June 3"
                  />
                </label>
              </div>

              <label className="jobField">
                <span>Notes & Contacts</span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add details, referral info, recruiter emails, or mock preparation checklist..."
                  rows="4"
                />
              </label>

              <div className="jobFormActions">
                <button className="jobPrimaryButton" type="submit">
                  {editingJob ? 'Save Changes' : 'Add Application'}
                </button>
                {editingJob && (
                  <button className="jobCancelButton" type="button" onClick={cancelEdit}>
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="jobForm" style={{ marginTop: '24px', borderTop: '4px solid #10b981', paddingTop: '20px' }}>
              <h2>Placement Job Finder 🔍</h2>
              <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '16px', lineHeight: '1.5' }}>
                Generate direct portal search links tailored to your target skills and experience.
              </p>

              <label className="jobField">
                <span>Target Skill / Role</span>
                <select value={selectedSkill} onChange={(e) => setSelectedSkill(e.target.value)} style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '100%', fontSize: '13px' }}>
                  <option value="React Developer">React Developer</option>
                  <option value="Python Developer">Python Developer</option>
                  <option value="Java Developer">Java Developer</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="Software Engineer">Software Engineer</option>
                </select>
              </label>

              <label className="jobField" style={{ marginTop: '12px' }}>
                <span>Experience Tier</span>
                <select value={expTier} onChange={(e) => setExpTier(e.target.value)} style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '100%', fontSize: '13px' }}>
                  <option value="fresher">Fresher / Entry Level (0-1 yrs) 🎓</option>
                  <option value="employed">Employed / Experienced (2+ yrs) 💼</option>
                </select>
              </label>

              <label className="jobField" style={{ marginTop: '12px' }}>
                <span>Date Posted</span>
                <select value={jobAge} onChange={(e) => setJobAge(e.target.value)} style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '100%', fontSize: '13px' }}>
                  <option value="1">Last 24 Hours (1 day) ⏱️</option>
                  <option value="2">Last 48 Hours (2 days) 📅</option>
                  <option value="7">Last 7 Days (1 week) 🗓️</option>
                </select>
              </label>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                <a 
                  href={getLinkedInLink()} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="jobPrimaryButton" 
                  style={{ display: 'block', textAlign: 'center', background: '#0a66c2', color: 'white', textDecoration: 'none', padding: '10px 0', fontSize: '13px', fontWeight: 'bold' }}
                >
                  Search LinkedIn ➜
                </a>
                <a 
                  href={getNaukriLink()} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="jobPrimaryButton" 
                  style={{ display: 'block', textAlign: 'center', background: '#ff7555', color: 'white', textDecoration: 'none', padding: '10px 0', fontSize: '13px', fontWeight: 'bold' }}
                >
                  Search Naukri.com ➜
                </a>
                <a 
                  href={getIndeedLink()} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="jobPrimaryButton" 
                  style={{ display: 'block', textAlign: 'center', background: '#003a9b', color: 'white', textDecoration: 'none', padding: '10px 0', fontSize: '13px', fontWeight: 'bold' }}
                >
                  Search Indeed ➜
                </a>
              </div>
            </div>
          </aside>

          {/* Applications list & Stage Navigation */}
          <section className="jobContentArea">
            <div className="jobStageTabs">
              {['All', ...STAGES].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className="jobStageTab"
                  data-active={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab} <span className="tabCount">{counts[tab] || 0}</span>
                </button>
              ))}
            </div>

            {filteredJobs.length === 0 ? (
              <div className="noJobsState">
                <h3>No applications found in this stage</h3>
                <p>
                  {activeTab === 'All'
                    ? 'Start building your pipeline by adding your first job tracker card!'
                    : `No applications found with status "${activeTab}".`}
                </p>
              </div>
            ) : (
              <div className="jobList">
                {filteredJobs.map((job) => (
                  <article key={job.id} className="jobCard" data-status={job.status.toLowerCase()}>
                    <div className="jobCardTop">
                      <div>
                        <h3>{job.company}</h3>
                        <p className="jobRole">{job.role || 'Role Undefined'}</p>
                      </div>
                      <span className={`statusPill ${job.status.toLowerCase()}`}>{job.status}</span>
                    </div>

                    <div className="jobDetailsGrid">
                      {job.dateApplied && (
                        <div className="jobDetailItem">
                          <strong>Date Applied:</strong>
                          <span>{job.dateApplied}</span>
                        </div>
                      )}
                      {job.salary && (
                        <div className="jobDetailItem">
                          <strong>Compensation:</strong>
                          <span>{job.salary}</span>
                        </div>
                      )}
                      {job.nextStep && (
                        <div className="jobDetailItem wide">
                          <strong>Next Step:</strong>
                          <span className="nextStepHighlight">{job.nextStep}</span>
                        </div>
                      )}
                      {job.notes && (
                        <div className="jobDetailItem wide">
                          <strong>Notes:</strong>
                          <p className="jobNotesText">{job.notes}</p>
                        </div>
                      )}
                    </div>

                    <div className="jobCardFooter">
                      <span className="jobSyncBadge">{typeof job.id === 'number' ? '☁️ Cloud Synced' : '💾 Local Only'}</span>
                      <div className="jobCardActions">
                        <button
                          className="jobActionButton"
                          type="button"
                          onClick={() => startEdit(job)}
                        >
                          Edit
                        </button>
                        <button
                          className="jobActionButton delete"
                          type="button"
                          onClick={() => handleDelete(job.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}
