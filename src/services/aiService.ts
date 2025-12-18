import type { Note, AIFeatures } from '@/types'

// Simulated AI service with realistic responses
// In production, this would call an actual AI API like OpenAI, Anthropic, etc.

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const extractKeywords = (text: string): string[] => {
  const words = text.toLowerCase().split(/\s+/)
  const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been', 'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they'])
  return words
    .filter(word => word.length > 3 && !stopWords.has(word))
    .filter((word, index, self) => self.indexOf(word) === index)
    .slice(0, 10)
}

export const aiService: AIFeatures = {
  summarize: async (text: string): Promise<string> => {
    await delay(1000) // Simulate API call

    if (!text || text.trim().length === 0) {
      return "No content to summarize."
    }

    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0)
    const wordCount = text.split(/\s+/).length

    if (sentences.length <= 2) {
      return text
    }

    // Simple extractive summarization - take first 2 sentences
    const summary = sentences.slice(0, Math.min(2, sentences.length)).join('. ') + '.'

    return `Summary: ${summary}\n\nKey points: ${sentences.length} sentences, ~${wordCount} words.`
  },

  suggest: async (partial: string): Promise<string[]> => {
    await delay(300) // Simulate API call

    if (!partial || partial.trim().length < 2) {
      return []
    }

    const lastWord = partial.trim().split(/\s+/).pop()?.toLowerCase() || ''

    const suggestions: Record<string, string[]> = {
      'meet': ['meeting notes from today', 'meeting agenda for tomorrow', 'meeting summary with key decisions'],
      'proj': ['project roadmap', 'project status update', 'project requirements'],
      'idea': ['ideas for new features', 'ideas to explore', 'ideas from brainstorming session'],
      'todo': ['todo list for this week', 'todos and priorities', 'todo items to complete'],
      'res': ['research findings', 'research questions', 'resources for project'],
      'note': ['notes from conversation', 'notes on key concepts', 'notes to review later'],
    }

    for (const [key, values] of Object.entries(suggestions)) {
      if (lastWord.startsWith(key)) {
        return values
      }
    }

    return [
      `${partial} - expand on this topic`,
      `${partial} - key takeaways`,
      `${partial} - action items`,
    ]
  },

  chat: async (message: string, context: Note[]): Promise<string> => {
    await delay(1500) // Simulate API call

    const lowerMessage = message.toLowerCase()

    if (lowerMessage.includes('how many') && lowerMessage.includes('note')) {
      return `You currently have ${context.length} note${context.length === 1 ? '' : 's'} in your collection.`
    }

    if (lowerMessage.includes('summarize') || lowerMessage.includes('summary')) {
      if (context.length === 0) {
        return "You don't have any notes yet. Start creating some notes and I can help you summarize them!"
      }
      const recentNotes = context.slice(0, 3)
      const titles = recentNotes.map(n => `"${n.title}"`).join(', ')
      return `Here's a quick overview of your recent notes:\n\n${titles}\n\nYour most recent note is about "${recentNotes[0]?.title}". Would you like me to summarize a specific note?`
    }

    if (lowerMessage.includes('find') || lowerMessage.includes('search')) {
      const searchTerms = extractKeywords(message)
      if (searchTerms.length === 0) {
        return "What would you like me to search for in your notes?"
      }
      const matches = context.filter(note =>
        searchTerms.some(term =>
          note.title.toLowerCase().includes(term) ||
          note.content.toLowerCase().includes(term) ||
          note.tags.some(tag => tag.toLowerCase().includes(term))
        )
      )
      if (matches.length === 0) {
        return `I couldn't find any notes matching "${searchTerms.join(', ')}". Try different keywords or create a new note!`
      }
      return `I found ${matches.length} note${matches.length === 1 ? '' : 's'} related to "${searchTerms.join(', ')}":\n${matches.slice(0, 5).map(n => `• ${n.title}`).join('\n')}`
    }

    if (lowerMessage.includes('help') || lowerMessage.includes('what can you')) {
      return `I can help you with:\n• Summarizing your notes\n• Searching through your notes\n• Generating tags for notes\n• Providing writing suggestions\n• Answering questions about your notes\n\nJust ask me anything!`
    }

    return `I understand you're asking about "${message}". I can help you search through your ${context.length} notes, create summaries, or generate tags. What would you like me to do?`
  },

  generateTags: async (content: string): Promise<string[]> => {
    await delay(800) // Simulate API call

    const keywords = extractKeywords(content)
    const lowerContent = content.toLowerCase()

    const suggestedTags: string[] = []

    // Category-based tag suggestions
    if (lowerContent.includes('meeting') || lowerContent.includes('discussion')) {
      suggestedTags.push('meeting')
    }
    if (lowerContent.includes('project') || lowerContent.includes('roadmap')) {
      suggestedTags.push('project')
    }
    if (lowerContent.includes('idea') || lowerContent.includes('brainstorm')) {
      suggestedTags.push('ideas')
    }
    if (lowerContent.includes('todo') || lowerContent.includes('task')) {
      suggestedTags.push('tasks')
    }
    if (lowerContent.includes('research') || lowerContent.includes('study')) {
      suggestedTags.push('research')
    }
    if (lowerContent.includes('important') || lowerContent.includes('urgent')) {
      suggestedTags.push('important')
    }

    // Add top keywords as tags
    const keywordTags = keywords.slice(0, 3)

    return [...new Set([...suggestedTags, ...keywordTags])].slice(0, 5)
  },
}
