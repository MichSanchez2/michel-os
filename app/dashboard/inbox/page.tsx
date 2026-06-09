"use client"

import { useState } from "react"
import { mockInboxItems } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { InboxItem } from "@/types"
import { Inbox, CheckCircle2 } from "lucide-react"

const typeEmoji: Record<string, string> = {
  task: "✅", idea: "💡", link: "🔗", pending: "⏳",
  reminder: "🔔", content: "🎬", note: "📝"
}
const typeLabel: Record<string, string> = {
  task: "Tarea", idea: "Idea", link: "Enlace", pending: "Pendiente",
  reminder: "Recordatorio", content: "Contenido", note: "Nota"
}

export default function InboxPage() {
  const [items, setItems] = useState(mockInboxItems)

  function process(id: string) {
    setItems(prev => prev.map(i => i.id === id ? { ...i, processed: true } : i))
  }

  const unprocessed = items.filter(i => !i.processed)
  const processed = items.filter(i => i.processed)

  return (
    <div className="max-w-2xl mx-auto px-4 md:px-8 py-6 md:py-8">
      <div className="flex items-center gap-3 mb-6">
        <Inbox size={20} className="text-[#1B3A4B]" />
        <div>
          <h1 className="text-2xl font-semibold text-[#1B3A4B]">Bandeja de entrada</h1>
          <p className="text-sm text-gray-400 mt-0.5">{unprocessed.length} elementos por procesar</p>
        </div>
      </div>

      {unprocessed.length === 0 && (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🎉</p>
          <p className="font-semibold text-[#1B3A4B]">Bandeja vacía</p>
          <p className="text-sm text-gray-400 mt-1">Todo está procesado. ¡Excelente!</p>
        </div>
      )}

      <div className="space-y-2 mb-8">
        {unprocessed.map((item) => (
          <InboxCard key={item.id} item={item} onProcess={() => process(item.id)} />
        ))}
      </div>

      {processed.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Procesados</p>
          <div className="space-y-2 opacity-50">
            {processed.map((item) => (
              <InboxCard key={item.id} item={item} done />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function InboxCard({ item, onProcess, done }: { item: InboxItem; onProcess?: () => void; done?: boolean }) {
  return (
    <div className={cn("bg-white rounded-xl border border-[#E5E0D8] px-4 py-3 flex items-start gap-3", done && "opacity-60")}>
      <span className="text-lg shrink-0 mt-0.5">{typeEmoji[item.type]}</span>
      <div className="flex-1 min-w-0">
        <p className={cn("text-sm font-medium text-[#1A1A1A] leading-snug", done && "line-through")}>{item.text}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[10px] text-gray-400">{typeLabel[item.type]}</span>
          {item.area && <span className="text-[10px] text-gray-400">· {item.area}</span>}
          {item.priority === "high" && <span className="text-[10px] text-[#C0614A] font-semibold">● Alta</span>}
        </div>
      </div>
      {!done && onProcess && (
        <button
          onClick={onProcess}
          className="shrink-0 text-gray-200 hover:text-[#7A9E7E] transition-colors mt-0.5"
          title="Marcar como procesado"
        >
          <CheckCircle2 size={18} />
        </button>
      )}
    </div>
  )
}
