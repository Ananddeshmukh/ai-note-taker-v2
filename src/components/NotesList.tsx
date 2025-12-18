import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Search, Trash2, Edit, Sparkles, Clock } from 'lucide-react'
import type { Note } from '@/types'
import { aiService } from '@/services/aiService'

interface NotesListProps {
  notes: Note[]
  onSelectNote: (note: Note) => void
  onDeleteNote: (id: string) => void
  selectedNoteId?: string
}

export function NotesList({ notes, onSelectNote, onDeleteNote, selectedNoteId }: NotesListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [summarizingId, setSummarizingId] = useState<string | null>(null)
  const [summaries, setSummaries] = useState<Record<string, string>>({})

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const handleSummarize = async (note: Note, e: React.MouseEvent) => {
    e.stopPropagation()
    setSummarizingId(note.id)
    try {
      const summary = await aiService.summarize(note.content)
      setSummaries(prev => ({ ...prev, [note.id]: summary }))
    } catch (error) {
      console.error('Failed to summarize note:', error)
    }
    setSummarizingId(null)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>My Notes</CardTitle>
        <div className="flex items-center gap-2 mt-4">
          <Search className="h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full px-6 pb-6">
          {filteredNotes.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <p className="text-muted-foreground mb-2">
                {searchQuery ? 'No notes found matching your search.' : 'No notes yet.'}
              </p>
              {!searchQuery && (
                <p className="text-sm text-muted-foreground">
                  Create your first note to get started!
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className={`group relative p-4 rounded-lg border transition-all cursor-pointer hover:shadow-md ${
                    selectedNoteId === note.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => onSelectNote(note)}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-base line-clamp-1">{note.title}</h3>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation()
                          onSelectNote(note)
                        }}
                        className="h-7 w-7 p-0"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation()
                          onDeleteNote(note.id)
                        }}
                        className="h-7 w-7 p-0 hover:text-destructive"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {note.content}
                  </p>

                  {note.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {note.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{formatDate(note.updatedAt)}</span>
                    </div>

                    {!summaries[note.id] && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => handleSummarize(note, e)}
                        disabled={summarizingId === note.id}
                        className="h-6 px-2 text-xs"
                      >
                        <Sparkles className="h-3 w-3 mr-1" />
                        {summarizingId === note.id ? 'Summarizing...' : 'Summarize'}
                      </Button>
                    )}
                  </div>

                  {summaries[note.id] && (
                    <>
                      <Separator className="my-2" />
                      <div className="text-xs bg-muted/50 p-2 rounded">
                        <div className="flex items-center gap-1 mb-1 text-muted-foreground">
                          <Sparkles className="h-3 w-3" />
                          <span className="font-medium">AI Summary:</span>
                        </div>
                        <p className="text-foreground">{summaries[note.id]}</p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
