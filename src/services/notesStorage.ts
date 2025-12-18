import type { Note } from '@/types'

const STORAGE_KEY = 'ai-notes-app-notes'

export const notesStorage = {
  getAll: (): Note[] => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    try {
      return JSON.parse(stored)
    } catch {
      return []
    }
  },

  save: (notes: Note[]): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  },

  add: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Note => {
    const notes = notesStorage.getAll()
    const newNote: Note = {
      ...note,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    notes.unshift(newNote)
    notesStorage.save(notes)
    return newNote
  },

  update: (id: string, updates: Partial<Note>): Note | null => {
    const notes = notesStorage.getAll()
    const index = notes.findIndex(note => note.id === id)
    if (index === -1) return null

    notes[index] = {
      ...notes[index],
      ...updates,
      id: notes[index].id,
      createdAt: notes[index].createdAt,
      updatedAt: new Date().toISOString(),
    }
    notesStorage.save(notes)
    return notes[index]
  },

  delete: (id: string): boolean => {
    const notes = notesStorage.getAll()
    const filtered = notes.filter(note => note.id !== id)
    if (filtered.length === notes.length) return false
    notesStorage.save(filtered)
    return true
  },

  search: (query: string): Note[] => {
    const notes = notesStorage.getAll()
    const lowerQuery = query.toLowerCase()
    return notes.filter(note =>
      note.title.toLowerCase().includes(lowerQuery) ||
      note.content.toLowerCase().includes(lowerQuery) ||
      note.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    )
  },
}
