'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Heart, Plus, X, Loader2 } from 'lucide-react'
import { getTodayGratitudes, createGratitude, deleteGratitude } from '@/services/gratitudeService'
import { GratitudeEntry } from '@/types'

export function GratitudeJournal() {
  const [gratitudes, setGratitudes] = useState<GratitudeEntry[]>([])
  const [newEntries, setNewEntries] = useState<string[]>(['', '', ''])
  const [reflection, setReflection] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // Cargar gratitudes al montar
  useEffect(() => {
    loadGratitudes()
  }, [])

  const loadGratitudes = async () => {
    setLoading(true)
    try {
      const data = await getTodayGratitudes()
      setGratitudes(data)
    } catch (error) {
      console.error('Error loading gratitudes:', error)
    }
    setLoading(false)
  }

  const updateEntry = (index: number, value: string) => {
    const updated = [...newEntries]
    updated[index] = value
    setNewEntries(updated)
  }

  const addEntry = () => {
    if (newEntries.length < 5) {
      setNewEntries([...newEntries, ''])
    }
  }

  const removeEntry = (index: number) => {
    if (newEntries.length > 1) {
      setNewEntries(newEntries.filter((_, i) => i !== index))
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const filledEntries = newEntries.filter(e => e.trim() !== '')
    if (filledEntries.length === 0) return

    setSaving(true)
    try {
      // Guardar cada entrada de gratitud
      for (const entry of filledEntries) {
        await createGratitude(entry, reflection || undefined)
      }

      // Limpiar formulario
      setNewEntries(['', '', ''])
      setReflection('')
      setSaved(true)
      
      // Recargar gratitudes
      loadGratitudes()

      // Ocultar mensaje después de 3 segundos
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.error('Error saving gratitudes:', error)
    }
    setSaving(false)
  }

  const handleDeleteGratitude = async (id: string) => {
    try {
      await deleteGratitude(id)
      loadGratitudes()
    } catch (error) {
      console.error('Error deleting gratitude:', error)
    }
  }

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
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-red-500" />
          Diario de Gratitud
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Mostrar gratitudes guardadas hoy */}
        {gratitudes.length > 0 && (
          <div className="space-y-2 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm font-medium text-blue-900">Entradas de hoy:</p>
            {gratitudes.map((g) => (
              <div key={g.id} className="flex justify-between items-start gap-2">
                <div className="flex-1">
                  <p className="text-sm text-blue-800">
                    {g.entry || (g.gratitudes && g.gratitudes[0]) || 'Sin contenido'}
                  </p>
                  {(g.reflection || g.newsReflection) && (
                    <p className="text-xs text-blue-600 italic mt-1">
                      {g.reflection || g.newsReflection}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleDeleteGratitude(g.id!)}
                  className="text-blue-400 hover:text-red-500 transition flex-shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Formulario para nuevas entradas */}
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">
              ¿Por qué estás agradecido hoy?
            </label>
            <div className="space-y-2">
              {newEntries.map((entry, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    placeholder={`Gratitud ${index + 1}`}
                    value={entry}
                    onChange={(e) => updateEntry(index, e.target.value)}
                    className="flex-1"
                  />
                  {newEntries.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeEntry(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {newEntries.length < 5 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addEntry}
                className="mt-2"
              >
                <Plus className="h-4 w-4 mr-2" />
                Agregar más
              </Button>
            )}
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">
              Reflexión del día (opcional)
            </label>
            <Textarea
              placeholder="¿Cómo estuvo tu día? ¿Algo que aprendiste de las noticias?"
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              rows={4}
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={newEntries.every(e => e.trim() === '') || saving}
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Guardando...
              </>
            ) : saved ? (
              <>✓ Guardado</>
            ) : (
              'Guardar entrada'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}