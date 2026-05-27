import { useEffect, useState } from 'react'
import { apiGetResumes, apiSaveResume } from './api'
import './ResumeBuilder.css'

function getUserStorageKey(prefix, student) {
  return `${prefix}:${student?.id || student?.email || student?.username || 'guest'}`
}

function getSavedProfile(student) {
  const saved =
    window.localStorage.getItem(getUserStorageKey('studentProfile', student)) ||
    window.localStorage.getItem('studentProfile')
  if (!saved) return {}

  try {
    const parsed = JSON.parse(saved)
    if (parsed && typeof parsed === 'object') return parsed
  } catch {
    window.localStorage.removeItem('studentProfile')
  }

  return {}
}

function createEmptyExperience() {
  return {
    id: crypto.randomUUID(),
    company: '',
    jobTitle: '',
    cityCountry: '',
    startDate: '',
    endDate: '',
    current: false,
    bullets: ['', '', ''],
  }
}

function createEmptyProject() {
  return {
    id: crypto.randomUUID(),
    title: '',
    tools: '',
    github: '',
    impact: '',
  }
}

function createEmptyCertification() {
  return {
    id: crypto.randomUUID(),
    title: '',
    issuer: '',
    year: '',
  }
}

function createDefaultResume(profile, student) {
  return {
    fullName: profile.fullName || student?.username || '',
    targetJobTitle: '',
    phone: profile.phone || '',
    location: '',
    email: profile.email || student?.email || '',
    linkedin: profile.linkedin || '',
    portfolioGithub: profile.github || '',
    summary: profile.bio || '',
    education: {
      degreeMajor: profile.course || '',
      university: profile.college || '',
      yearGpa: profile.graduationYear || '',
    },
    experiences: [createEmptyExperience()],
    skills: {
      core: profile.skills || '',
      tools: '',
      methods: '',
      soft: '',
    },
    certifications: [createEmptyCertification()],
    projects: [createEmptyProject()],
  }
}

function normalizeEducation(education, oldEducation) {
  if (education && typeof education === 'object') {
    return {
      degreeMajor: education.degreeMajor || '',
      university: education.university || '',
      yearGpa: education.yearGpa || '',
    }
  }

  if (typeof oldEducation === 'string' && oldEducation.trim()) {
    const parts = oldEducation.split('|').map((part) => part.trim())
    return {
      degreeMajor: parts[0] || oldEducation,
      university: parts[1] || '',
      yearGpa: parts[2] || '',
    }
  }

  return { degreeMajor: '', university: '', yearGpa: '' }
}

function normalizeSkills(skills) {
  if (skills && typeof skills === 'object') {
    return {
      core: skills.core || '',
      tools: skills.tools || '',
      methods: skills.methods || '',
      soft: skills.soft || '',
    }
  }

  return {
    core: typeof skills === 'string' ? skills : '',
    tools: '',
    methods: '',
    soft: '',
  }
}

function normalizeExperiences(experiences, oldExperience) {
  if (Array.isArray(experiences)) {
    const normalized = experiences
      .filter((experience) => experience && typeof experience === 'object')
      .map((experience) => ({
        id: experience.id || crypto.randomUUID(),
        company: experience.company || '',
        jobTitle: experience.jobTitle || '',
        cityCountry: experience.cityCountry || '',
        startDate: experience.startDate || '',
        endDate: experience.endDate || '',
        current: Boolean(experience.current),
        bullets: Array.isArray(experience.bullets)
          ? [...experience.bullets, '', '', ''].slice(0, 3)
          : ['', '', ''],
      }))

    return normalized.length ? normalized : [createEmptyExperience()]
  }

  if (typeof oldExperience === 'string' && oldExperience.trim()) {
    return [{ ...createEmptyExperience(), bullets: [oldExperience, '', ''] }]
  }

  return [createEmptyExperience()]
}

function normalizeProjects(projects) {
  if (Array.isArray(projects)) {
    const normalized = projects
      .filter((project) => project && typeof project === 'object')
      .map((project) => ({
        id: project.id || crypto.randomUUID(),
        title: project.title || '',
        tools: project.tools || '',
        github: project.github || '',
        impact: project.impact || project.summary || '',
      }))

    return normalized.length ? normalized : [createEmptyProject()]
  }

  if (typeof projects === 'string' && projects.trim()) {
    return [{ ...createEmptyProject(), impact: projects }]
  }

  return [createEmptyProject()]
}

function normalizeCertifications(certifications) {
  if (Array.isArray(certifications)) {
    const normalized = certifications
      .filter((certification) => certification && typeof certification === 'object')
      .map((certification) => ({
        id: certification.id || crypto.randomUUID(),
        title: certification.title || '',
        issuer: certification.issuer || certification.provider || '',
        year: certification.year || certification.date || '',
      }))

    return normalized.length ? normalized : [createEmptyCertification()]
  }

  if (typeof certifications === 'string' && certifications.trim()) {
    return [{ ...createEmptyCertification(), title: certifications }]
  }

  return [createEmptyCertification()]
}

function normalizeResume(resume) {
  return {
    ...resume,
    targetJobTitle: resume.targetJobTitle || '',
    location: resume.location || '',
    portfolioGithub: resume.portfolioGithub || resume.portfolio || resume.github || '',
    education: normalizeEducation(resume.education, resume.education),
    experiences: normalizeExperiences(resume.experiences, resume.experience),
    skills: normalizeSkills(resume.skills),
    projects: normalizeProjects(resume.projects),
    certifications: normalizeCertifications(resume.certifications),
  }
}

function getSavedResume(student) {
  const profile = getSavedProfile(student)
  const resumeKey = getUserStorageKey('studentResume', student)
  const saved = window.localStorage.getItem(resumeKey) || window.localStorage.getItem('studentResume')
  if (saved) {
    try {
      const parsed = JSON.parse(saved)
      if (parsed && typeof parsed === 'object') return normalizeResume(parsed)
    } catch {
      window.localStorage.removeItem(resumeKey)
    }
  }

  return createDefaultResume(profile, student)
}

function formatMonthYear(value) {
  if (!value) return ''
  const [year, month] = value.split('-')
  if (!year || !month) return value

  const parsed = new Date(Number(year), Number(month) - 1, 1)
  if (Number.isNaN(parsed.getTime())) return value

  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

function formatDateRange(item) {
  const start = formatMonthYear(item.startDate)
  const end = item.current ? 'Present' : formatMonthYear(item.endDate)

  if (start && end) return `${start} - ${end}`
  if (start) return `${start} - Present`
  if (end) return end
  return ''
}

function getFilledExperiences(experiences) {
  return normalizeExperiences(experiences).filter(
    (experience) =>
      experience.company.trim() ||
      experience.jobTitle.trim() ||
      experience.cityCountry.trim() ||
      experience.startDate.trim() ||
      experience.endDate.trim() ||
      experience.bullets.some((bullet) => bullet.trim()),
  )
}

function getFilledProjects(projects) {
  return normalizeProjects(projects).filter(
    (project) =>
      project.title.trim() ||
      project.tools.trim() ||
      project.github.trim() ||
      project.impact.trim(),
  )
}

function hasCompleteProject(projects) {
  return normalizeProjects(projects).some(
    (project) => project.title.trim() && project.tools.trim() && project.impact.trim(),
  )
}

function getFilledCertifications(certifications) {
  return normalizeCertifications(certifications).filter(
    (certification) =>
      certification.title.trim() ||
      certification.issuer.trim() ||
      certification.year.trim(),
  )
}

function buildExperienceText(experiences) {
  return getFilledExperiences(experiences)
    .map((experience) => {
      const heading = [
        experience.company,
        experience.jobTitle,
        experience.cityCountry,
        formatDateRange(experience),
      ]
        .filter(Boolean)
        .join(' | ')
      const bullets = experience.bullets.filter((bullet) => bullet.trim()).join('\n')
      return [heading, bullets].filter(Boolean).join('\n')
    })
    .join('\n\n')
}

function buildSkillsText(skills) {
  return [
    ['Core', skills.core],
    ['Tools', skills.tools],
    ['Methods', skills.methods],
    ['Soft Skills', skills.soft],
  ]
    .filter(([, value]) => String(value || '').trim())
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n')
}

function buildCertificationsText(certifications) {
  return getFilledCertifications(certifications)
    .map((certification) =>
      [
        [certification.title, certification.issuer].filter(Boolean).join(' | '),
        formatMonthYear(certification.year),
      ]
        .filter(Boolean)
        .join(' | '),
    )
    .join('\n')
}

function buildProjectsText(projects) {
  return getFilledProjects(projects)
    .map((project) =>
      [
        [project.title, project.tools].filter(Boolean).join(' | '),
        project.github,
        project.impact,
      ]
        .filter(Boolean)
        .join('\n'),
    )
    .join('\n\n')
}

function buildResumeText(resume) {
  const contactLines = [
    [resume.phone, resume.location].filter(Boolean).join(' | '),
    [resume.email, resume.linkedin, resume.portfolioGithub].filter(Boolean).join(' | '),
  ].filter(Boolean)

  const educationText = [
    [resume.education.degreeMajor, resume.education.university].filter(Boolean).join(', '),
    resume.education.yearGpa,
  ]
    .filter(Boolean)
    .join('\n')

  const sections = [
    ['PROFESSIONAL SUMMARY', resume.summary],
    ['EDUCATION', educationText],
    ['EXPERIENCE', buildExperienceText(resume.experiences)],
    ['SKILLS', buildSkillsText(resume.skills)],
    ['CERTIFICATION', buildCertificationsText(resume.certifications)],
    ['PROJECTS', buildProjectsText(resume.projects)],
  ].filter(([, value]) => String(value || '').trim())

  return [
    resume.fullName,
    resume.targetJobTitle,
    ...contactLines,
    ...sections.flatMap(([heading, value]) => ['', heading, value]),
  ]
    .filter(Boolean)
    .join('\n')
}

function downloadText(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export default function ResumeBuilder({ student, onBack, onLogout }) {
  const [savedMessage, setSavedMessage] = useState('')
  const [messageType, setMessageType] = useState('success')
  const [resume, setResume] = useState(() => getSavedResume(student))
  const [resumeId, setResumeId] = useState(null)
  const resumeText = buildResumeText(resume)

  useEffect(() => {
    const token = window.localStorage.getItem('accessToken') || window.sessionStorage.getItem('accessToken')
    if (!token) return

    apiGetResumes(token)
      .then((data) => {
        if (data && data.length > 0) {
          const matched = data[0]
          setResumeId(matched.id)
          if (matched.data && typeof matched.data === 'object') {
            setResume(normalizeResume(matched.data))
          }
        }
      })
      .catch(() => {})
  }, [student])

  function updateResumeField(field, value) {
    setSavedMessage('')
    setResume((current) => ({ ...current, [field]: value }))
  }

  function updateNestedField(section, field, value) {
    setSavedMessage('')
    setResume((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }))
  }

  function updateExperience(experienceId, field, value) {
    setSavedMessage('')
    setResume((current) => ({
      ...current,
      experiences: normalizeExperiences(current.experiences).map((experience) =>
        experience.id === experienceId ? { ...experience, [field]: value } : experience,
      ),
    }))
  }

  function updateExperienceBullet(experienceId, bulletIndex, value) {
    setSavedMessage('')
    setResume((current) => ({
      ...current,
      experiences: normalizeExperiences(current.experiences).map((experience) =>
        experience.id === experienceId
          ? {
              ...experience,
              bullets: experience.bullets.map((bullet, index) =>
                index === bulletIndex ? value : bullet,
              ),
            }
          : experience,
      ),
    }))
  }

  function addExperience() {
    setSavedMessage('')
    setResume((current) => ({
      ...current,
      experiences: [...normalizeExperiences(current.experiences), createEmptyExperience()],
    }))
  }

  function removeExperience(experienceId) {
    setSavedMessage('')
    setResume((current) => {
      const remaining = normalizeExperiences(current.experiences).filter(
        (experience) => experience.id !== experienceId,
      )
      return {
        ...current,
        experiences: remaining.length ? remaining : [createEmptyExperience()],
      }
    })
  }

  function updateProject(projectId, field, value) {
    setSavedMessage('')
    setResume((current) => ({
      ...current,
      projects: normalizeProjects(current.projects).map((project) =>
        project.id === projectId ? { ...project, [field]: value } : project,
      ),
    }))
  }

  function addProject() {
    setSavedMessage('')
    setResume((current) => ({
      ...current,
      projects: [...normalizeProjects(current.projects), createEmptyProject()],
    }))
  }

  function removeProject(projectId) {
    setSavedMessage('')
    setResume((current) => {
      const remaining = normalizeProjects(current.projects).filter((project) => project.id !== projectId)
      return {
        ...current,
        projects: remaining.length ? remaining : [createEmptyProject()],
      }
    })
  }

  function updateCertification(certificationId, field, value) {
    setSavedMessage('')
    setResume((current) => ({
      ...current,
      certifications: normalizeCertifications(current.certifications).map((certification) =>
        certification.id === certificationId ? { ...certification, [field]: value } : certification,
      ),
    }))
  }

  function addCertification() {
    setSavedMessage('')
    setResume((current) => ({
      ...current,
      certifications: [...normalizeCertifications(current.certifications), createEmptyCertification()],
    }))
  }

  function removeCertification(certificationId) {
    setSavedMessage('')
    setResume((current) => {
      const remaining = normalizeCertifications(current.certifications).filter(
        (certification) => certification.id !== certificationId,
      )
      return {
        ...current,
        certifications: remaining.length ? remaining : [createEmptyCertification()],
      }
    })
  }

  async function saveResume(event) {
    event.preventDefault()
    if (!hasCompleteProject(resume.projects)) {
      setMessageType('error')
      setSavedMessage('Add at least one complete project with project name, tools, and impact.')
      return
    }

    window.localStorage.setItem(getUserStorageKey('studentResume', student), JSON.stringify(resume))
    window.localStorage.removeItem('studentResume')

    const token = window.localStorage.getItem('accessToken') || window.sessionStorage.getItem('accessToken')
    if (token) {
      try {
        const payload = {
          fullName: resume.fullName,
          targetJobTitle: resume.targetJobTitle,
          data: resume,
        }
        const saved = await apiSaveResume(token, payload, resumeId)
        setResumeId(saved.id)
        setMessageType('success')
        setSavedMessage('Resume saved successfully in cloud.')
      } catch {
        setMessageType('success') // saved locally successfully
        setSavedMessage('Saved locally (offline).')
      }
    } else {
      setMessageType('success')
      setSavedMessage('Resume saved successfully.')
    }
  }

  function downloadResumeText() {
    if (!hasCompleteProject(resume.projects)) {
      setMessageType('error')
      setSavedMessage('Add at least one complete project before downloading.')
      return
    }

    const safeName = (resume.fullName || 'student-resume').toLowerCase().replace(/[^a-z0-9]+/g, '-')
    downloadText(`${safeName}-ats-resume.txt`, resumeText)
  }

  return (
    <main className="resumePage">
      <div className="resumeShell">
        <header className="resumeTopBar">
          <button className="resumeSecondaryButton" type="button" onClick={onBack}>
            Back to home
          </button>
          <button className="resumeSecondaryButton" type="button" onClick={onLogout}>
            Logout
          </button>
        </header>

        <section className="resumeHero">
          <div>
            <p className="resumeEyebrow">ATS-friendly builder</p>
            <h1>Build a clean resume</h1>
            <p>
              Use simple headings, plain text, and readable structure so job portals can parse your
              resume correctly.
            </p>
          </div>
          <div className="atsChecklist">
            <strong>ATS rules</strong>
            <span>No tables</span>
            <span>No icons in text</span>
            <span>Simple sections</span>
          </div>
        </section>

        <section className="resumeWorkspace">
          <form className="resumeForm" onSubmit={saveResume}>
            <div className="resumeFormHeader">
              <h2>Resume details</h2>
              <p>Matches the target-job resume format you described.</p>
            </div>

            <label className="resumeField">
              <span>Full name</span>
              <input
                type="text"
                value={resume.fullName}
                onChange={(event) => updateResumeField('fullName', event.target.value)}
                placeholder="Your full name"
              />
            </label>

            <label className="resumeField">
              <span>Target job title</span>
              <input
                type="text"
                value={resume.targetJobTitle}
                onChange={(event) => updateResumeField('targetJobTitle', event.target.value)}
                placeholder="Frontend Developer Intern"
              />
            </label>

            <label className="resumeField">
              <span>Phone</span>
              <input
                type="tel"
                value={resume.phone}
                onChange={(event) => updateResumeField('phone', event.target.value)}
                placeholder="+91 98765 43210"
              />
            </label>

            <label className="resumeField">
              <span>Location</span>
              <input
                type="text"
                value={resume.location}
                onChange={(event) => updateResumeField('location', event.target.value)}
                placeholder="City, Country"
              />
            </label>

            <label className="resumeField">
              <span>Email</span>
              <input
                type="email"
                value={resume.email}
                onChange={(event) => updateResumeField('email', event.target.value)}
                placeholder="you@example.com"
              />
            </label>

            <label className="resumeField">
              <span>LinkedIn</span>
              <input
                type="url"
                value={resume.linkedin}
                onChange={(event) => updateResumeField('linkedin', event.target.value)}
                placeholder="https://linkedin.com/in/username"
              />
            </label>

            <label className="resumeField wide">
              <span>Portfolio / GitHub</span>
              <input
                type="url"
                value={resume.portfolioGithub}
                onChange={(event) => updateResumeField('portfolioGithub', event.target.value)}
                placeholder="https://github.com/username or portfolio URL"
              />
            </label>

            <label className="resumeField wide">
              <span>Professional summary</span>
              <textarea
                value={resume.summary}
                onChange={(event) => updateResumeField('summary', event.target.value)}
                placeholder="2-4 lines tailored to the role. Mention experience, top tools from the JD, and a quantified win."
                rows="4"
              />
            </label>

            <div className="projectBuilder">
              <div className="projectBuilderHeader">
                <div>
                  <h3>Education</h3>
                  <p>Degree, major, university, year, and GPA if strong.</p>
                </div>
              </div>
              <section className="certificationFormCard">
                <label className="resumeField">
                  <span>Degree | Major</span>
                  <input
                    type="text"
                    value={resume.education.degreeMajor}
                    onChange={(event) =>
                      updateNestedField('education', 'degreeMajor', event.target.value)
                    }
                    placeholder="B.Tech | Computer Science"
                  />
                </label>
                <label className="resumeField">
                  <span>University</span>
                  <input
                    type="text"
                    value={resume.education.university}
                    onChange={(event) =>
                      updateNestedField('education', 'university', event.target.value)
                    }
                    placeholder="University name"
                  />
                </label>
                <label className="resumeField">
                  <span>Year / GPA</span>
                  <input
                    type="text"
                    value={resume.education.yearGpa}
                    onChange={(event) =>
                      updateNestedField('education', 'yearGpa', event.target.value)
                    }
                    placeholder="2027 | GPA: 8.5/10"
                  />
                </label>
              </section>
            </div>

            <div className="projectBuilder">
              <div className="projectBuilderHeader">
                <div>
                  <h3>Experience</h3>
                  <p>Use action + result/metric + tool keywords for each bullet.</p>
                </div>
                <button className="resumeSecondaryButton" type="button" onClick={addExperience}>
                  Add experience
                </button>
              </div>

              {normalizeExperiences(resume.experiences).map((experience, index) => (
                <section className="projectFormCard" key={experience.id}>
                  <div className="projectFormTitle">
                    <strong>Experience {index + 1}</strong>
                    {normalizeExperiences(resume.experiences).length > 1 ? (
                      <button
                        className="removeProjectButton"
                        type="button"
                        onClick={() => removeExperience(experience.id)}
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>
                  <label className="resumeField">
                    <span>Company</span>
                    <input
                      type="text"
                      value={experience.company}
                      onChange={(event) => updateExperience(experience.id, 'company', event.target.value)}
                      placeholder="Company name"
                    />
                  </label>
                  <label className="resumeField">
                    <span>Job title</span>
                    <input
                      type="text"
                      value={experience.jobTitle}
                      onChange={(event) => updateExperience(experience.id, 'jobTitle', event.target.value)}
                      placeholder="Software Developer Intern"
                    />
                  </label>
                  <label className="resumeField">
                    <span>City, country</span>
                    <input
                      type="text"
                      value={experience.cityCountry}
                      onChange={(event) =>
                        updateExperience(experience.id, 'cityCountry', event.target.value)
                      }
                      placeholder="Bengaluru, India"
                    />
                  </label>
                  <label className="resumeField">
                    <span>Start date</span>
                    <input
                      type="month"
                      value={experience.startDate}
                      onChange={(event) =>
                        updateExperience(experience.id, 'startDate', event.target.value)
                      }
                    />
                  </label>
                  <label className="resumeField">
                    <span>End date</span>
                    <input
                      type="month"
                      value={experience.endDate}
                      onChange={(event) => updateExperience(experience.id, 'endDate', event.target.value)}
                      disabled={experience.current}
                    />
                  </label>
                  <label className="resumeCheckField">
                    <input
                      type="checkbox"
                      checked={experience.current}
                      onChange={(event) =>
                        updateExperience(experience.id, 'current', event.target.checked)
                      }
                    />
                    <span>Present</span>
                  </label>
                  {experience.bullets.map((bullet, bulletIndex) => (
                    <label className="resumeField wide" key={`${experience.id}-${bulletIndex}`}>
                      <span>Achievement {bulletIndex + 1}</span>
                      <input
                        type="text"
                        value={bullet}
                        onChange={(event) =>
                          updateExperienceBullet(experience.id, bulletIndex, event.target.value)
                        }
                        placeholder="Action + what you did + result/metric + tool/keyword"
                      />
                    </label>
                  ))}
                </section>
              ))}
            </div>

            <div className="projectBuilder">
              <div className="projectBuilderHeader">
                <div>
                  <h3>Skills</h3>
                  <p>Group skills so recruiters can scan your keywords quickly.</p>
                </div>
              </div>
              <section className="projectFormCard">
                {[
                  ['core', 'Core', 'JavaScript, React, Python'],
                  ['tools', 'Tools', 'Git, VS Code, Figma'],
                  ['methods', 'Methods', 'REST APIs, Agile, Testing'],
                  ['soft', 'Soft skills', 'Communication, teamwork'],
                ].map(([key, label, placeholder]) => (
                  <label className="resumeField" key={key}>
                    <span>{label}</span>
                    <input
                      type="text"
                      value={resume.skills[key]}
                      onChange={(event) => updateNestedField('skills', key, event.target.value)}
                      placeholder={placeholder}
                    />
                  </label>
                ))}
              </section>
            </div>

            <div className="projectBuilder">
              <div className="projectBuilderHeader">
                <div>
                  <h3>Certifications</h3>
                  <p>Certification issuer and year.</p>
                </div>
                <button className="resumeSecondaryButton" type="button" onClick={addCertification}>
                  Add certification
                </button>
              </div>

              {normalizeCertifications(resume.certifications).map((certification, index) => (
                <section className="certificationFormCard" key={certification.id}>
                  <div className="projectFormTitle">
                    <strong>Certification {index + 1}</strong>
                    {normalizeCertifications(resume.certifications).length > 1 ? (
                      <button
                        className="removeProjectButton"
                        type="button"
                        onClick={() => removeCertification(certification.id)}
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>
                  <label className="resumeField">
                    <span>Certification</span>
                    <input
                      type="text"
                      value={certification.title}
                      onChange={(event) =>
                        updateCertification(certification.id, 'title', event.target.value)
                      }
                      placeholder="AWS Cloud Practitioner"
                    />
                  </label>
                  <label className="resumeField">
                    <span>Issuer</span>
                    <input
                      type="text"
                      value={certification.issuer}
                      onChange={(event) =>
                        updateCertification(certification.id, 'issuer', event.target.value)
                      }
                      placeholder="Amazon Web Services"
                    />
                  </label>
                  <label className="resumeField">
                    <span>Year</span>
                    <input
                      type="month"
                      value={certification.year}
                      onChange={(event) =>
                        updateCertification(certification.id, 'year', event.target.value)
                      }
                    />
                  </label>
                </section>
              ))}
            </div>

            <div className="projectBuilder">
              <div className="projectBuilderHeader">
                <div>
                  <h3>Projects</h3>
                  <p>Project name, tools, optional GitHub, and one-line impact.</p>
                </div>
                <button className="resumeSecondaryButton" type="button" onClick={addProject}>
                  Add project
                </button>
              </div>

              {normalizeProjects(resume.projects).map((project, index) => (
                <section className="projectFormCard" key={project.id}>
                  <div className="projectFormTitle">
                    <strong>Project {index + 1}</strong>
                    {normalizeProjects(resume.projects).length > 1 ? (
                      <button
                        className="removeProjectButton"
                        type="button"
                        onClick={() => removeProject(project.id)}
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>
                  <label className="resumeField">
                    <span>Project name</span>
                    <input
                      type="text"
                      value={project.title}
                      onChange={(event) => updateProject(project.id, 'title', event.target.value)}
                      placeholder="Student Career Portal"
                    />
                  </label>
                  <label className="resumeField">
                    <span>Tools</span>
                    <input
                      type="text"
                      value={project.tools}
                      onChange={(event) => updateProject(project.id, 'tools', event.target.value)}
                      placeholder="React, Django, SQLite"
                    />
                  </label>
                  <label className="resumeField">
                    <span>GitHub link optional</span>
                    <input
                      type="url"
                      value={project.github}
                      onChange={(event) => updateProject(project.id, 'github', event.target.value)}
                      placeholder="https://github.com/username/project"
                    />
                  </label>
                  <label className="resumeField wide">
                    <span>One-line impact and outcome</span>
                    <input
                      type="text"
                      value={project.impact}
                      onChange={(event) => updateProject(project.id, 'impact', event.target.value)}
                      placeholder="Built a personalized dashboard that reduced resume setup time by 50%."
                    />
                  </label>
                </section>
              ))}
            </div>

            <div className="resumeActions">
              <button className="resumePrimaryButton" type="submit">
                Save resume
              </button>
              <button className="resumeSecondaryButton" type="button" onClick={downloadResumeText}>
                Download TXT
              </button>
              <button className="resumeSecondaryButton" type="button" onClick={() => window.print()}>
                Print PDF
              </button>
              {savedMessage ? (
                <span className={`resumeSaveMessage ${messageType === 'error' ? 'error' : ''}`}>
                  {savedMessage}
                </span>
              ) : null}
            </div>
          </form>

          <aside className="resumePreviewPanel">
            <div className="resumePreviewHeader">
              <h2>ATS preview</h2>
              <p>Plain text structure</p>
            </div>
            <article className="resumeDocument" aria-label="Resume preview">
              <h1>{resume.fullName || 'FULL NAME'}</h1>
              <p className="resumeTargetTitle">{resume.targetJobTitle || 'TARGET JOB TITLE'}</p>
              <div className="resumeContact">
                <span>{resume.phone || 'Phone'}</span>
                <span>{resume.location || 'Location'}</span>
                <span>{resume.email || 'Email'}</span>
                <span>{resume.linkedin || 'LinkedIn'}</span>
                <span>{resume.portfolioGithub || 'Portfolio/Github'}</span>
              </div>

              <section className="resumeSection">
                <h2>Professional Summary</h2>
                <p>
                  {resume.summary ||
                    '2-4 lines tailored to the role. Mention years of experience, top tools/skills from the JD, and a quantified win.'}
                </p>
              </section>

              <section className="resumeSection">
                <h2>Education</h2>
                <div className="resumeProjectHeader">
                  <strong>
                    {[resume.education.degreeMajor, resume.education.university]
                      .filter(Boolean)
                      .join(', ') || 'Degree | Major, University'}
                  </strong>
                  <span>{resume.education.yearGpa || 'Year (GPA if strong)'}</span>
                </div>
              </section>

              {getFilledExperiences(resume.experiences).length ? (
                <section className="resumeSection">
                  <h2>Experience</h2>
                  {getFilledExperiences(resume.experiences).map((experience) => (
                    <div className="resumeProject" key={experience.id}>
                      <div className="resumeProjectHeader">
                        <strong>
                          {[experience.company, experience.jobTitle, experience.cityCountry]
                            .filter(Boolean)
                            .join(' | ') || 'Company | Job Title | City, Country'}
                        </strong>
                        <span>{formatDateRange(experience)}</span>
                      </div>
                      <ul className="resumeBulletList">
                        {experience.bullets
                          .filter((bullet) => bullet.trim())
                          .map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              ) : null}

              <section className="resumeSection">
                <h2>Skills</h2>
                <p>
                  {buildSkillsText(resume.skills) ||
                    'Core: Skill, Skill, Skill\nTools: Tool, Tool, Tool\nMethods: Method, Method\nSoft Skills: Skill, Skill'}
                </p>
              </section>

              <section className="resumeSection">
                <h2>Certification</h2>
                {getFilledCertifications(resume.certifications).length ? (
                  getFilledCertifications(resume.certifications).map((certification) => (
                    <div className="resumeProject" key={certification.id}>
                      <div className="resumeProjectHeader">
                        <strong>
                          {[certification.title, certification.issuer].filter(Boolean).join(' | ') ||
                            'Certification Issuer'}
                        </strong>
                        <span>{formatMonthYear(certification.year)}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="resumeProjectHeader">
                    <strong>Certification | Issuer</strong>
                    <span>Year</span>
                  </div>
                )}
              </section>

              <section className="resumeSection">
                <h2>Projects</h2>
                {getFilledProjects(resume.projects).length ? (
                  getFilledProjects(resume.projects).map((project) => (
                    <div className="resumeProject" key={project.id}>
                      <div className="resumeProjectHeader">
                        <strong>{[project.title, project.tools].filter(Boolean).join(' | ')}</strong>
                      </div>
                      {project.github ? <p>{project.github}</p> : null}
                      {project.impact ? <p className="resumeProjectImpact">{project.impact}</p> : null}
                    </div>
                  ))
                ) : (
                  <div className="resumeProject">
                    <div className="resumeProjectHeader">
                      <strong>Project Name | Tools</strong>
                    </div>
                    <p className="resumeProjectImpact">One-line impact and outcome</p>
                  </div>
                )}
              </section>
            </article>
          </aside>
        </section>
      </div>
    </main>
  )
}
