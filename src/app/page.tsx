// src/app/page.tsx

'use client'

import { NewsFeed } from '@/components/news/NewsFeed'
import { HabitTracker } from '@/components/habits/HabitTracker'
import { GratitudeJournal } from '@/components/gratitude/GratitudeJournal'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Newspaper, CheckSquare, Heart } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Mi Briefing Diario
          </h1>
          <p className="text-lg text-muted-foreground">
            Mantente informado y enfocado en lo que importa
          </p>
        </div>

        {/* Main Tabs */}
        <Tabs defaultValue="news" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="news" className="flex items-center gap-2">
              <Newspaper className="h-4 w-4" />
              <span className="hidden sm:inline">Noticias</span>
            </TabsTrigger>
            <TabsTrigger value="habits" className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Hábitos</span>
            </TabsTrigger>
            <TabsTrigger value="gratitude" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">Gratitud</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="news" className="space-y-6">
            <NewsFeed />
          </TabsContent>

          <TabsContent value="habits" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <HabitTracker />
              </div>
              <div>
                <GratitudeJournal />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="gratitude" className="space-y-6">
            <div className="max-w-3xl mx-auto">
              <GratitudeJournal />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}