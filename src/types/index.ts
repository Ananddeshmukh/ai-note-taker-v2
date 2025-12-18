export interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  createdAt: string
  updatedAt: string
  summary?: string
}

export interface AIMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface AIFeatures {
  summarize: (text: string) => Promise<string>
  suggest: (partial: string) => Promise<string[]>
  chat: (message: string, context: Note[]) => Promise<string>
  generateTags: (content: string) => Promise<string[]>
}
