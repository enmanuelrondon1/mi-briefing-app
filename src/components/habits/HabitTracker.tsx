// src/components/habits/HabitTracker.tsx
'use client'

import { useEffect, useState } from 'react'
import { Habit } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, Flame, Plus, Loader2 } from 'lucide-react'
import { getHabits, createHabit, toggleHabitToday, getTodayProgress, deleteHabit } from '@/services/habitService'
import { Input } from '@/components/ui/input'

export function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([])
  const [completedToday, setCompletedToday] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [newHabitName, setNewHabitName] = useState('')
  const [adding, setAdding] = useState(false)

  // Cargar datos al montar
  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const habitsData = await getHabits()
      setHabits(habitsData)

      const progress = await getTodayProgress()
      const completed = new Set(
        progress.filter(p => p.completed).map(p => p.habit_id)
      )
      setCompletedToday(completed)
    } catch (error) {
      console.error('Error loading data:', error)
    }
    setLoading(false)
  }

  const toggleHabit = async (habitId: string) => {
    const newCompleted = !completedToday.has(habitId)
    await toggleHabitToday(habitId, newCompleted)

    const updated = new Set(completedToday)
    if (newCompleted) {
      updated.add(habitId)
    } else {
      updated.delete(habitId)
    }
    setCompletedToday(updated)
  }

  const handleAddHabit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newHabitName.trim()) return

    setAdding(true)
    try {
      await createHabit({
        name: newHabitName,
        frequency: 1,
      })
      setNewHabitName('')
      loadData()
    } catch (error) {
      console.error('Error adding habit:', error)
    }
    setAdding(false)
  }

  const handleDeleteHabit = async (habitId: string) => {
    await deleteHabit(habitId)
    loadData()
  }

  const completedCount = completedToday.size
  const totalCount = habits.length

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-5 w-5 animate-spin" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Hábitos Diarios</span>
          <span className="text-sm font-normal text-muted-foreground">
            {completedCount}/{totalCount} completados
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {habits.map((habit) => (
            <div key={habit.id} className="flex items-center gap-2">
              <Button
                variant={completedToday.has(habit.id!) ? 'default' : 'outline'}
                className="flex-1 justify-between h-auto py-4"
                onClick={() => toggleHabit(habit.id!)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{habit.icon || '✓'}</span>
                  <div className="text-left">
                    <div className="font-medium">{habit.name}</div>
                    {habit.frequency && (
                      <div className="text-xs flex items-center gap-1 opacity-70">
                        <Flame className="h-3 w-3" />
                        Frecuencia: {habit.frequency}
                      </div>
                    )}
                  </div>
                </div>
                {completedToday.has(habit.id!) && <Check className="h-5 w-5" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDeleteHabit(habit.id!)}
                className="text-red-500 hover:bg-red-50"
              >
                ✕
              </Button>
            </div>
          ))}
        </div>

        {/* Formulario para agregar hábito */}
        <form onSubmit={handleAddHabit} className="flex gap-2 mt-4 pt-4 border-t">
          <Input
            placeholder="Nuevo hábito..."
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            disabled={adding}
          />
          <Button type="submit" disabled={adding || !newHabitName.trim()}>
            {adding ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}