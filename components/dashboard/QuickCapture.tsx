"use client"

import { useState } from "react"
import { X, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { Area, Priority } from "@/types"

type CaptureType = "task" | "idea" | "link" | "pending" | "reminder" | "content" | "note"

const types: { value: CaptureType; label: string; emoji: string }[] = [
  { value: "task", label: "Tarea", emoji: "✅" },
  { value: "idea", label: "Idea", emoji: "💡" },
  { value: "link", label: "Enlace", emoji: "🔗" },
  { value: "pending", label: "Pendiente", emoji: "⏳" },
  { value: "reminder", label: "Recordatorio", emoji: "🔔" },
  { value: "content", label: "Contenido", emoji: "🎬" },
  { value: "note", label: "Nota", emoji: "📝" },
]

const areas: { value: Area; label: string }[] = [
  { value: "turismo", label: "Turismo & Auto." },
  { value: "infraestructura", label: "Infraestructura" },
  { value: "universidad", label: "Universidad" },
  { value: "contenido", label: "Contenido" },
  { value: "colaboraciones", label: "Colaboraciones" },
  { value: "vida-personal", label: "Vida Personal" },
  { value: "proyectos-propios", label: "Proyectos Propios" },
]

interface Props {
  open: boolean
  onClose: () => void
}

export function QuickCapture({ open, onClose }: Props) {
  const [text, setText] = useState("")
  const [type, setType] = useState<CaptureType>("task")
  const [area, setArea] = useState<Area | "">("")
  const [priority, setPriority] = useState<Priority | "">("")
  const [link, setLink] = useState("")
  const [person, setPerson] = useState("")
  const [saved, setSaved] = useState(false)

  function handleSave() {
    if (!text.trim()) return
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      setText("")
      setArea("")
      setPriority("")
      setLink("")
      setPerson("")
      onClose()
    }, 1000)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="relative w-full md:max-w-lg bg-white rounded-t-2xl md:rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E0D8]">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[#C9A84C]" />
            <span className="font-semibold text-[#1B3A4B]">Capturar algo</span>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-4 space-y-4">
          {/* Text input */}
          <textarea
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="¿Qué tienes en mente? Escríbelo aquí..."
            className="w-full h-24 resize-none bg-[#F9F7F4] rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20 border border-[#E5E0D8]"
            onKeyDown={(e) => { if (e.key === "Enter" && e.metaKey) handleSave() }}
          />

          {/* Type selector */}
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Tipo</p>
            <div className="flex flex-wrap gap-2">
              {types.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setType(t.value)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                    type === t.value
                      ? "bg-[#1B3A4B] text-white border-[#1B3A4B]"
                      : "bg-white text-gray-600 border-[#E5E0D8] hover:border-[#1B3A4B]/30"
                  )}
                >
                  <span>{t.emoji}</span>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Area + Priority row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1.5 block">Área</label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value as Area)}
                className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20"
              >
                <option value="">Sin área</option>
                {areas.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1.5 block">Prioridad</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20"
              >
                <option value="">Sin prioridad</option>
                <option value="high">Alta</option>
                <option value="medium">Media</option>
                <option value="low">Baja</option>
              </select>
            </div>
          </div>

          {/* Optional fields */}
          <div className="grid grid-cols-2 gap-3">
            <input
              value={person}
              onChange={(e) => setPerson(e.target.value)}
              placeholder="Persona involucrada"
              className="bg-[#F9F7F4] border border-[#E5E0D8] rounded-lg px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20"
            />
            <input
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="Link (opcional)"
              className="bg-[#F9F7F4] border border-[#E5E0D8] rounded-lg px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 pb-5 flex items-center justify-between">
          <span className="text-xs text-gray-400">⌘ + Enter para guardar</span>
          <button
            onClick={handleSave}
            disabled={!text.trim()}
            className={cn(
              "px-6 py-2.5 rounded-xl text-sm font-semibold transition-all",
              saved
                ? "bg-[#7A9E7E] text-white"
                : text.trim()
                  ? "bg-[#1B3A4B] text-white hover:bg-[#2C4A5A] active:scale-95"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
            )}
          >
            {saved ? "¡Guardado! ✓" : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  )
}
