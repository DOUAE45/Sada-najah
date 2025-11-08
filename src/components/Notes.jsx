import { useState, useEffect } from 'react'
import { FileText, Plus, X } from 'lucide-react'
import './Notes.css'

const Notes = () => {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('ecole_notes')
    if (saved) {
      setNotes(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem('ecole_notes', JSON.stringify(notes))
    }
  }, [notes])

  const addNote = () => {
    if (newNote.trim()) {
      const note = {
        id: Date.now(),
        text: newNote.trim(),
        date: new Date().toLocaleDateString('fr-FR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      }
      setNotes([note, ...notes])
      setNewNote('')
      setShowAddForm(false)
    }
  }

  const deleteNote = (id) => {
    if (window.confirm('Voulez-vous supprimer cette note ?')) {
      setNotes(notes.filter(note => note.id !== id))
    }
  }

  return (
    <div className="notes-widget">
      <div className="notes-header">
        <FileText size={20} />
        <h3>Notes</h3>
        <button 
          className="add-note-btn"
          onClick={() => setShowAddForm(!showAddForm)}
          title="Ajouter une note"
        >
          <Plus size={18} />
        </button>
      </div>

      {showAddForm && (
        <div className="note-form">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Écrivez votre note..."
            rows="3"
            autoFocus
          />
          <div className="note-form-actions">
            <button onClick={() => {
              setShowAddForm(false)
              setNewNote('')
            }} className="btn-cancel">
              Annuler
            </button>
            <button onClick={addNote} className="btn-save">
              Enregistrer
            </button>
          </div>
        </div>
      )}

      <div className="notes-list">
        {notes.length === 0 ? (
          <p className="no-notes">Aucune note pour le moment</p>
        ) : (
          notes.map(note => (
            <div key={note.id} className="note-item">
              <div className="note-content">
                <p>{note.text}</p>
                <span className="note-date">{note.date}</span>
              </div>
              <button
                className="delete-note-btn"
                onClick={() => deleteNote(note.id)}
                title="Supprimer"
              >
                <X size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Notes

