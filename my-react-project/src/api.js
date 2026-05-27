const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000';

function pickErrorString(data) {
  if (!data) return 'Registration failed'

  // If backend returns { email: "..." }
  if (typeof data.email === 'string') return data.email
  if (Array.isArray(data.email) && data.email.length > 0) return data.email.join(', ')
  if (typeof data.username === 'string') return data.username
  if (Array.isArray(data.username) && data.username.length > 0) return data.username.join(', ')

  // DRF common:
  if (typeof data.detail === 'string') return data.detail

  // { non_field_errors: [...] }
  if (Array.isArray(data.non_field_errors) && data.non_field_errors.length > 0)
    return data.non_field_errors.join(', ')

  // { password: [...] }, { password2: [...] }
  if (Array.isArray(data.password) && data.password.length > 0) return data.password.join(', ')
  if (Array.isArray(data.password2) && data.password2.length > 0) return data.password2.join(', ')

  // Fallback: try to stringify safely
  try {
    return typeof data === 'string' ? data : JSON.stringify(data)
  } catch {
    return 'Registration failed'
  }
}

export async function apiRegister({ name, email, password }) {
  const res = await fetch(`${API_BASE}/api/auth/register/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: name,
      email,
      password,
      password2: password,
    }),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const detail = pickErrorString(data)

    // Normalize duplicate-email messages so UI can show consistently.
    const normalized = String(detail).toLowerCase()
    if (
      normalized.includes('email') &&
      (normalized.includes('exist') || normalized.includes('taken') || normalized.includes('already'))
    ) {
      throw new Error('Email already exists. Please login')
    }
    if (
      normalized.includes('username') &&
      (normalized.includes('exist') || normalized.includes('taken') || normalized.includes('already'))
    ) {
      throw new Error('Email already exists. Please login')
    }

    throw new Error(String(detail))
  }

  return data
}


export async function apiLogin({ email, password }) {
  const res = await fetch(`${API_BASE}/api/auth/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: email,
      password,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.detail || 'Login failed');
  }
  return data;
}

export async function apiProtectedHello(accessToken) {
  const res = await fetch(`${API_BASE}/api/auth/protected/hello/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.detail || 'Not authorized');
  }
  return data;
}

export async function apiGetProfile(accessToken) {
  const res = await fetch(`${API_BASE}/api/auth/profile/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.detail || 'Could not load profile')
  }
  return data
}

export async function apiSaveProfile(accessToken, profile) {
  const res = await fetch(`${API_BASE}/api/auth/profile/`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(profile),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.detail || 'Could not save profile')
  }
  return data
}

// Resumes CRUD
export async function apiGetResumes(accessToken) {
  const res = await fetch(`${API_BASE}/api/auth/resumes/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
  const data = await res.json().catch(() => ([]))
  if (!res.ok) {
    throw new Error(data?.detail || 'Could not load resumes')
  }
  return data
}

export async function apiSaveResume(accessToken, resume, resumeId = null) {
  const method = resumeId ? 'PUT' : 'POST'
  const url = resumeId
    ? `${API_BASE}/api/auth/resumes/${resumeId}/`
    : `${API_BASE}/api/auth/resumes/`

  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(resume),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.detail || 'Could not save resume')
  }
  return data
}

export async function apiDeleteResume(accessToken, resumeId) {
  const res = await fetch(`${API_BASE}/api/auth/resumes/${resumeId}/`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data?.detail || 'Could not delete resume')
  }
  return true
}

// Notes CRUD
export async function apiGetNotes(accessToken) {
  const res = await fetch(`${API_BASE}/api/auth/notes/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
  const data = await res.json().catch(() => ([]))
  if (!res.ok) {
    throw new Error(data?.detail || 'Could not load notes')
  }
  return data
}

export async function apiSaveNote(accessToken, note, noteId = null) {
  const method = noteId ? 'PUT' : 'POST'
  const url = noteId
    ? `${API_BASE}/api/auth/notes/${noteId}/`
    : `${API_BASE}/api/auth/notes/`

  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(note),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.detail || 'Could not save note')
  }
  return data
}

export async function apiDeleteNote(accessToken, noteId) {
  const res = await fetch(`${API_BASE}/api/auth/notes/${noteId}/`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data?.detail || 'Could not delete note')
  }
  return true
}

// Jobs CRUD
export async function apiGetJobs(accessToken) {
  const res = await fetch(`${API_BASE}/api/auth/jobs/`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
  const data = await res.json().catch(() => ([]))
  if (!res.ok) {
    throw new Error(data?.detail || 'Could not load job applications')
  }
  return data
}

export async function apiSaveJob(accessToken, job, jobId = null) {
  const method = jobId ? 'PUT' : 'POST'
  const url = jobId
    ? `${API_BASE}/api/auth/jobs/${jobId}/`
    : `${API_BASE}/api/auth/jobs/`

  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(job),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.detail || 'Could not save job application')
  }
  return data
}

export async function apiDeleteJob(accessToken, jobId) {
  const res = await fetch(`${API_BASE}/api/auth/jobs/${jobId}/`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data?.detail || 'Could not delete job application')
  }
  return true
}

