
import React from 'react'
import type { Note } from '../types/types'

export const NotesList: React.FC<{ notes: Note[] }> = ({ notes }) => {
  return (
    <div>
      {notes.map(n => (
        <div className="note-card" key={n.id}>
          <div className="note-meta">
            <span><i className='bx bx-note'></i> Note • To Do</span>
            <span>{new Date(n.datetime).toLocaleString()}</span>
          </div>
          <p style={{margin:'6px 0 8px'}}>{n.text}</p>
          <div style={{display:'flex', gap:12, fontSize:12, color:'var(--muted)'}}>
            <span>{n.associationsCount} Association(s)</span>
            <span>•</span>
            <span>by {n.author}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
