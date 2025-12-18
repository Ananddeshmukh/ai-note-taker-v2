import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Sparkles, Save, X, Tags } from 'lucide-react'
import type { Note } from '@/types'
import { aiService } from '@/services/aiService'

interface NoteEditorProps {
  note?: Note | null
  onSave: (note: { title: string; content: string; tags: string[] }) => void
  onCancel?: () => void
}

export function NoteEditor({ note, onSave, onCancel }: NoteEditorProps) {
  const [title, setTitle] = useState(note?.title || '')
  const [content, setContent] = useState(note?.content || '')
  const [tags, setTags] = useState<string[]>(note?.tags || [])
  const [tagInput, setTagInput] = useState('')
  const [isGeneratingTags, setIsGeneratingTags] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>([])

  useEffect(() => {
    if (note) {
      setTitle(note.title)
      setContent(note.content)
      setTags(note.tags)
    }
  }, [note])

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return
    onSave({ title: title.trim(), content: content.trim(), tags })
    setTitle('')
    setContent('')
    setTags([])
    setSuggestions([])
  }

  const handleGenerateTags = async () => {
    if (!content.trim()) return
    setIsGeneratingTags(true)
    try {
      const generatedTags = await aiService.generateTags(content)
      setTags(prev => [...new Set([...prev, ...generatedTags])])
    } catch (error) {
      console.error('Failed to generate tags:', error)
    }
    setIsGeneratingTags(false)
  }

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()])
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove))
  }

  const handleContentChange = async (value: string) => {
    setContent(value)

    // Get suggestions for the current content
    if (value.length > 3) {
      try {
        const newSuggestions = await aiService.suggest(value)
        setSuggestions(newSuggestions)
      } catch (error) {
        console.error('Failed to get suggestions:', error)
      }
    } else {
      setSuggestions([])
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          {note ? 'Edit Note' : 'New Note'}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 space-y-4 overflow-auto">
        <div className="space-y-2">
          <Input
            placeholder="Note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-lg font-semibold"
          />
        </div>

        <div className="space-y-2">
          <Textarea
            placeholder="Start writing your note... AI will provide suggestions as you type."
            value={content}
            onChange={(e) => handleContentChange(e.target.value)}
            className="min-h-[300px] resize-none"
          />
        </div>

        {suggestions.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              AI Suggestions:
            </p>
            <div className="space-y-1">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => setContent(suggestion)}
                  className="block w-full text-left text-sm p-2 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        <Separator />

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Tags className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Tags</span>
            <Button
              size="sm"
              variant="outline"
              onClick={handleGenerateTags}
              disabled={isGeneratingTags || !content.trim()}
              className="ml-auto"
            >
              <Sparkles className="h-3 w-3 mr-1" />
              {isGeneratingTags ? 'Generating...' : 'AI Generate'}
            </Button>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Add a tag..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
              className="flex-1"
            />
            <Button size="sm" onClick={handleAddTag}>
              Add
            </Button>
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="gap-1">
                  {tag}
                  <X
                    className="h-3 w-3 cursor-pointer hover:text-destructive"
                    onClick={() => handleRemoveTag(tag)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="gap-2">
        {onCancel && (
          <Button variant="outline" onClick={onCancel} className="flex-1">
            Cancel
          </Button>
        )}
        <Button
          onClick={handleSave}
          disabled={!title.trim() || !content.trim()}
          className="flex-1"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Note
        </Button>
      </CardFooter>
    </Card>
  )
}
