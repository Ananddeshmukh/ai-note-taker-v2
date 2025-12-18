import { useState, useEffect } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { PlusCircle, BookOpen, Bot, Sparkles } from 'lucide-react'
import { NoteEditor } from '@/components/NoteEditor'
import { NotesList } from '@/components/NotesList'
import { AIAssistant } from '@/components/AIAssistant'
import { notesStorage } from '@/services/notesStorage'
import type { Note } from '@/types'

function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const [activeTab, setActiveTab] = useState<'notes' | 'editor' | 'assistant'>('notes')

  useEffect(() => {
    const loadedNotes = notesStorage.getAll()
    setNotes(loadedNotes)
  }, [])

  const handleSaveNote = (noteData: { title: string; content: string; tags: string[] }) => {
    if (selectedNote) {
      const updated = notesStorage.update(selectedNote.id, noteData)
      if (updated) {
        setNotes(notesStorage.getAll())
        setSelectedNote(null)
        setActiveTab('notes')
      }
    } else {
      notesStorage.add(noteData)
      setNotes(notesStorage.getAll())
      setActiveTab('notes')
    }
  }

  const handleDeleteNote = (id: string) => {
    notesStorage.delete(id)
    setNotes(notesStorage.getAll())
    if (selectedNote?.id === id) {
      setSelectedNote(null)
    }
  }

  const handleSelectNote = (note: Note) => {
    setSelectedNote(note)
    setActiveTab('editor')
  }

  const handleNewNote = () => {
    setSelectedNote(null)
    setActiveTab('editor')
  }

  const handleCancelEdit = () => {
    setSelectedNote(null)
    setActiveTab('notes')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <div className="mb-6 text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              AI Note Taker
            </h1>
          </div>
          <p className="text-muted-foreground">
            Your intelligent note-taking companion with AI-powered features
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Notes List */}
          <div className="lg:col-span-1 h-[calc(100vh-200px)]">
            <div className="space-y-4 h-full flex flex-col">
              <Button onClick={handleNewNote} className="w-full">
                <PlusCircle className="h-4 w-4 mr-2" />
                New Note
              </Button>
              <div className="flex-1 overflow-hidden">
                <NotesList
                  notes={notes}
                  onSelectNote={handleSelectNote}
                  onDeleteNote={handleDeleteNote}
                  selectedNoteId={selectedNote?.id}
                />
              </div>
            </div>
          </div>

          {/* Right Column - Tabs for Editor and AI Assistant */}
          <div className="lg:col-span-2 h-[calc(100vh-200px)]">
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as typeof activeTab)} className="h-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger
                  value="editor"
                  active={activeTab === 'editor'}
                  className="flex items-center gap-2"
                >
                  <BookOpen className="h-4 w-4" />
                  {selectedNote ? 'Edit Note' : 'New Note'}
                </TabsTrigger>
                <TabsTrigger
                  value="assistant"
                  active={activeTab === 'assistant'}
                  className="flex items-center gap-2"
                >
                  <Bot className="h-4 w-4" />
                  AI Assistant
                </TabsTrigger>
              </TabsList>

              <TabsContent value="editor" className="h-[calc(100%-60px)] m-0">
                <NoteEditor
                  note={selectedNote}
                  onSave={handleSaveNote}
                  onCancel={activeTab === 'editor' ? handleCancelEdit : undefined}
                />
              </TabsContent>

              <TabsContent value="assistant" className="h-[calc(100%-60px)] m-0">
                <AIAssistant notes={notes} />
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground">
            AI-powered features include: Smart summarization • Intelligent suggestions • Auto-tagging • Conversational search
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
