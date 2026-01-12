// src/services/gratitudeService.ts

import { supabase } from '@/lib/supabase'
import { GratitudeEntry } from '@/types'

// Obtener gratitudes de hoy
export async function getTodayGratitudes(): Promise<GratitudeEntry[]> {
  const today = new Date().toISOString().split('T')[0]

  const { data, error } = await supabase
    .from('gratitudes')
    .select('*')
    .gte('created_at', `${today}T00:00:00`)
    .lte('created_at', `${today}T23:59:59`)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching gratitudes:', error)
    return []
  }

  // Mapear datos de Supabase al tipo GratitudeEntry local
  return (data || []).map(g => ({
    id: g.id,
    date: new Date(g.created_at).toISOString().split('T')[0],
    gratitudes: g.entry ? [g.entry] : [],
    reflection: g.reflection || '',
  }))
}

// Obtener todas las gratitudes
export async function getAllGratitudes(): Promise<GratitudeEntry[]> {
  const { data, error } = await supabase
    .from('gratitudes')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching all gratitudes:', error)
    return []
  }

  return (data || []).map(g => ({
    id: g.id,
    date: new Date(g.created_at).toISOString().split('T')[0],
    gratitudes: g.entry ? [g.entry] : [],
    reflection: g.reflection || '',
  }))
}

// Crear nueva entrada de gratitud
export async function createGratitude(entry: string, reflection?: string): Promise<GratitudeEntry | null> {
  const { data, error } = await supabase
    .from('gratitudes')
    .insert([{
      entry,
      reflection: reflection || null,
    }])
    .select()
    .single()

  if (error) {
    console.error('Error creating gratitude:', error)
    return null
  }

  return {
    id: data.id,
    date: new Date(data.created_at).toISOString().split('T')[0],
    gratitudes: [data.entry],
    reflection: data.reflection || '',
  }
}

// Eliminar gratitud
export async function deleteGratitude(id: string): Promise<boolean> {
  const { error } = await supabase
    .from('gratitudes')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting gratitude:', error)
    return false
  }
  return true
}