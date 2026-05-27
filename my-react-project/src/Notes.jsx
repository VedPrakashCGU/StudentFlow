import { useEffect, useState } from 'react'
import { apiGetNotes, apiSaveNote, apiDeleteNote } from './api'
import './Notes.css'

const NOTE_COLORS = [
  { value: 'amber', label: 'Amber', hex: '#fcd34d' },
  { value: 'blue', label: 'Blue', hex: '#60a5fa' },
  { value: 'green', label: 'Green', hex: '#34d399' },
  { value: 'violet', label: 'Violet', hex: '#a78bfa' },
  { value: 'pink', label: 'Pink', hex: '#f472b6' },
  { value: 'red', label: 'Red', hex: '#f87171' },
]

function getAccessToken() {
  return window.localStorage.getItem('accessToken') || window.sessionStorage.getItem('accessToken')
}

export default function Notes({ onBack, onLogout }) {
  const [notes, setNotes] = useState([])
  const [search, setSearch] = useState('')
  const [editingNote, setEditingNote] = useState(null)
  const [error, setError] = useState('')
  const [infoMessage, setInfoMessage] = useState('')
  
  // Note form fields
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [color, setColor] = useState('amber')

  function loadLocalNotes() {
    const saved = window.localStorage.getItem('studentNotesLocal')
    if (saved) {
      try {
        setNotes(JSON.parse(saved))
      } catch {
        setNotes([])
      }
    }
  }

  function saveLocalNotes(updated) {
    window.localStorage.setItem('studentNotesLocal', JSON.stringify(updated))
  }

  // Load notes
  useEffect(() => {
    const token = getAccessToken()
    if (token) {
      apiGetNotes(token)
        .then((data) => {
          setNotes(data)
          window.localStorage.setItem('studentNotesLocal', JSON.stringify(data))
        })
        .catch(() => {
          // Fallback to local storage
          Promise.resolve().then(() => loadLocalNotes())
        })
    } else {
      Promise.resolve().then(() => loadLocalNotes())
    }
  }, [])


  // Handle note submission
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setInfoMessage('')

    if (!title.trim() && !content.trim()) {
      setError('A note must have a title or content.')
      return
    }

    const notePayload = { title, content, color }
    const token = getAccessToken()

    if (editingNote) {
      // Edit
      const updatedNotes = notes.map((n) =>
        n.id === editingNote.id ? { ...n, ...notePayload, updated_at: new Date().toISOString() } : n
      )
      setNotes(updatedNotes)
      saveLocalNotes(updatedNotes)

      if (token && typeof editingNote.id === 'number') {
        try {
          await apiSaveNote(token, notePayload, editingNote.id)
          setInfoMessage('Note updated in cloud.')
        } catch {
          setInfoMessage('Note updated locally (offline).')
        }
      } else {
        setInfoMessage('Note updated locally.')
      }

      setEditingNote(null)
    } else {
      // Create
      const localId = Date.now()
      const newNote = {
        id: localId,
        ...notePayload,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      const updatedNotes = [newNote, ...notes]
      setNotes(updatedNotes)
      saveLocalNotes(updatedNotes)

      if (token) {
        try {
          const saved = await apiSaveNote(token, notePayload)
          // Replace local temp ID with database ID
          setNotes((current) => current.map((n) => (n.id === localId ? saved : n)))
          const finalNotes = updatedNotes.map((n) => (n.id === localId ? saved : n))
          saveLocalNotes(finalNotes)
          setInfoMessage('Note synced to cloud.')
        } catch {
          setInfoMessage('Note saved locally (offline).')
        }
      } else {
        setInfoMessage('Note saved locally.')
      }
    }

    // Reset fields
    setTitle('')
    setContent('')
    setColor('amber')
  }

  // Handle Edit click
  function startEdit(note) {
    setEditingNote(note)
    setTitle(note.title)
    setContent(note.content)
    setColor(note.color || 'amber')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Cancel editing
  function cancelEdit() {
    setEditingNote(null)
    setTitle('')
    setContent('')
    setColor('amber')
  }

  // Handle Delete
  async function handleDelete(noteId) {
    if (!confirm('Are you sure you want to delete this note?')) return

    setError('')
    setInfoMessage('')

    const updatedNotes = notes.filter((n) => n.id !== noteId)
    setNotes(updatedNotes)
    saveLocalNotes(updatedNotes)

    const token = getAccessToken()
    if (token && typeof noteId === 'number') {
      try {
        await apiDeleteNote(token, noteId)
        setInfoMessage('Note deleted from cloud.')
      } catch {
        setInfoMessage('Deleted locally (will sync later).')
      }
    } else {
      setInfoMessage('Note deleted.')
    }
  }

  // Filter notes based on search query
  const filteredNotes = notes.filter((note) => {
    const q = search.toLowerCase()
    return (note.title || '').toLowerCase().includes(q) || (note.content || '').toLowerCase().includes(q)
  })

  return (
    <main className="notesPage">
      <div className="notesShell">
        <header className="notesTopBar">
          <button className="notesSecondaryButton" type="button" onClick={onBack}>
            Back to home
          </button>
          <button className="notesSecondaryButton" type="button" onClick={onLogout}>
            Logout
          </button>
        </header>

        <section className="notesHero">
          <div>
            <p className="notesEyebrow">Personal Notes</p>
            <h1>Your Study Notes & Links</h1>
            <p>Save code snippets, interview preparation points, quick reminders, and helpful resources.</p>
          </div>
          <div className="notesQuickStats">
            <strong>{notes.length}</strong>
            <span>Active Notes</span>
          </div>
        </section>

        <div className="notesWorkspace">
          {/* Note Editor Form */}
          <aside className="noteEditorPanel">
            <form onSubmit={handleSubmit} className="noteForm">
              <h2>{editingNote ? 'Edit Note' : 'Create New Note'}</h2>
              
              {error && <div className="noteError">{error}</div>}
              {infoMessage && <div className="noteSuccess">{infoMessage}</div>}

              <label className="noteField">
                <span>Title</span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Django Middleware Tips"
                />
              </label>

              <label className="noteField">
                <span>Note Content / Links</span>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write notes, dump links, or paste useful concepts here..."
                  rows="6"
                />
              </label>

              <div className="noteColorSelector">
                <span>Select Color Tag</span>
                <div className="colorDots">
                  {NOTE_COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      className={`colorDot ${c.value}`}
                      data-selected={color === c.value}
                      onClick={() => setColor(c.value)}
                      title={c.label}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="formActions">
                <button className="notePrimaryButton" type="submit">
                  {editingNote ? 'Save Changes' : 'Add Note'}
                </button>
                {editingNote && (
                  <button className="noteCancelButton" type="button" onClick={cancelEdit}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </aside>

          {/* Notes Grid and Search */}
          <section className="notesContentArea">
            <div className="notesSearchHeader">
              <input
                type="text"
                className="noteSearchInput"
                placeholder="🔍 Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {filteredNotes.length === 0 ? (
              <div className="noNotesState">
                <h3>No notes found</h3>
                <p>{search ? 'Try adjusting your search terms.' : 'Get started by creating your first note!'}</p>
              </div>
            ) : (
              <div className="notesGrid">
                {filteredNotes.map((note) => {
                  const formattedDate = note.updated_at
                    ? new Date(note.updated_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : 'Just now'

                  return (
                    <article key={note.id} className={`noteCard ${note.color || 'amber'}`}>
                      <div className="noteCardHeader">
                        <h3>{note.title || 'Untitled Note'}</h3>
                        <div className="noteCardActions">
                          <button
                            className="noteIconButton"
                            type="button"
                            onClick={() => startEdit(note)}
                            title="Edit note"
                          >
                            ✏️
                          </button>
                          <button
                            className="noteIconButton"
                            type="button"
                            onClick={() => handleDelete(note.id)}
                            title="Delete note"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                      <p className="noteCardBody">{note.content}</p>
                      <footer className="noteCardFooter">
                        <span className="noteDate">{formattedDate}</span>
                        <span className="noteSyncStatus">{typeof note.id === 'number' ? '☁️ Cloud' : '💾 Local'}</span>
                      </footer>
                    </article>
                  )
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}
