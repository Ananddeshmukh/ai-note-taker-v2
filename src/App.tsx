import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Sparkles, Brain, Zap, Shield, Search, FileText, Tag, Calendar } from 'lucide-react'

function App() {
  const [noteText, setNoteText] = useState('Team meeting notes from today...\n\n- Discussed Q1 objectives\n- Need to finalize budget by Friday\n- Sarah will lead the new project\n- Follow up with marketing team')
  const [isAiEnhancing, setIsAiEnhancing] = useState(false)

  const handleAiEnhance = () => {
    setIsAiEnhancing(true)
    setTimeout(() => {
      setNoteText(`Team meeting notes from today...\n\n- Discussed Q1 objectives\n- Need to finalize budget by Friday\n- Sarah will lead the new project\n- Follow up with marketing team\n\n📝 AI Summary:\nKey action items identified: Budget finalization deadline (Friday), Sarah appointed as project lead, marketing team follow-up required.\n\n🏷️ Suggested Tags: #meeting #Q1-planning #action-items\n📅 Related: Q1 Planning, Budget Review`)
      setIsAiEnhancing(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            AI Note Taker
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your thoughts into organized, intelligent notes with the power of AI
          </p>
        </div>

        <Separator className="my-8" />

        {/* Interactive Demo Section */}
        <Card className="border-2 border-primary/20 shadow-xl">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <CardTitle>Interactive Preview</CardTitle>
            </div>
            <CardDescription>
              See how AI enhances your notes in real-time
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <textarea
                className="w-full min-h-[200px] p-4 rounded-md border bg-background resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Start typing your notes here..."
              />
              {isAiEnhancing && (
                <div className="absolute inset-0 bg-primary/5 rounded-md flex items-center justify-center backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-primary">
                    <Sparkles className="h-5 w-5 animate-pulse" />
                    <span className="font-medium">AI is enhancing your note...</span>
                  </div>
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAiEnhance} disabled={isAiEnhancing} className="gap-2">
                <Sparkles className="h-4 w-4" />
                {isAiEnhancing ? 'Enhancing...' : 'Enhance with AI'}
              </Button>
              <Button variant="outline" onClick={() => setNoteText('')}>
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Zap className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Smart Summaries</CardTitle>
              <CardDescription>
                AI automatically generates concise summaries of your notes
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Tag className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Auto-Tagging</CardTitle>
              <CardDescription>
                Intelligent categorization and tagging for easy organization
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Search className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Semantic Search</CardTitle>
              <CardDescription>
                Find notes by meaning, not just keywords
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Secure & Private</CardTitle>
              <CardDescription>
                Your notes are encrypted and stored securely
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* What's Included Section */}
        <Card className="border-primary/30">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle>Full App Will Include</CardTitle>
            </div>
            <CardDescription>
              Complete feature set for the production application
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  Core Features
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Rich text editor with formatting
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Note organization with folders
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Full-text and semantic search
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Tags and categories system
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Favorites and pinned notes
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <Brain className="h-4 w-4 text-primary" />
                  AI Features
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    AI-powered note summarization
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Automatic tag suggestions
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Action item extraction
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Related notes suggestions
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Smart formatting assistance
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="bg-primary text-primary-foreground border-0">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">Ready to build the complete app?</h2>
              <p className="text-primary-foreground/90">
                This preview shows the core concept. Confirm to build the full-featured AI note-taking application with all the features listed above.
              </p>
              <div className="flex gap-3 justify-center pt-2">
                <Button size="lg" variant="secondary" className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  Yes, Build It!
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/20 hover:bg-primary-foreground/10">
                  Customize First
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App
