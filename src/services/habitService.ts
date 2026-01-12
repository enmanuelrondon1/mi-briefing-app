// src/services/habitService.ts


import { supabase } from '@/lib/supabase'
import { Habit } from '@/types'

export interface DailyProgress {
  id?: string
  habit_id: string
  completed: boolean
  date: string
}

// Obtener todos los hábitos
export async function getHabits(): Promise<Habit[]> {
  const { data, error } = await supabase
    .from('habits')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching habits:', error)
    return []
  }
  
  // Mapear datos de Supabase al tipo Habit local
  return (data || []).map(h => ({
    id: h.id,
    name: h.name,
    icon: h.icon || '✓',
    completed: false,
    streak: 0,
    description: h.description,
    frequency: h.frequency,
  }))
}

// Crear nuevo hábito
export async function createHabit(habit: Habit): Promise<Habit | null> {
  const { data, error } = await supabase
    .from('habits')
    .insert([{
      name: habit.name,
      icon: habit.icon,
      description: habit.description,
      frequency: habit.frequency || 1,
    }])
    .select()
    .single()

  if (error) {
    console.error('Error creating habit:', error)
    return null
  }
  
  return {
    id: data.id,
    name: data.name,
    icon: data.icon || '✓',
    completed: false,
    streak: 0,
    frequency: data.frequency,
  }
}

// Marcar hábito como completado hoy
export async function toggleHabitToday(habitId: string, completed: boolean): Promise<boolean> {
  const today = new Date().toISOString().split('T')[0]

  // Primero intentamos obtener el registro de hoy
  const { data: existing } = await supabase
    .from('daily_progress')
    .select('*')
    .eq('habit_id', habitId)
    .eq('date', today)
    .single()

  if (existing) {
    // Actualizar
    const { error } = await supabase
      .from('daily_progress')
      .update({ completed })
      .eq('id', existing.id)

    if (error) {
      console.error('Error updating progress:', error)
      return false
    }
  } else {
    // Crear nuevo
    const { error } = await supabase
      .from('daily_progress')
      .insert([{ habit_id: habitId, completed, date: today }])

    if (error) {
      console.error('Error creating progress:', error)
      return false
    }
  }

  return true
}

// Obtener progreso de hoy
export async function getTodayProgress(): Promise<DailyProgress[]> {
  const today = new Date().toISOString().split('T')[0]
  const { data, error } = await supabase
    .from('daily_progress')
    .select('*')
    .eq('date', today)

  if (error) {
    console.error('Error fetching progress:', error)
    return []
  }
  return data || []
}

// Eliminar un hábito
export async function deleteHabit(habitId: string): Promise<boolean> {
  const { error } = await supabase
    .from('habits')
    .delete()
    .eq('id', habitId)

  if (error) {
    console.error('Error deleting habit:', error)
    return false
  }
  return true
}