"use client"

import { useState } from "react"
import { mockContentIdeas } from "@/lib/mock-data"
import { contentStatusLabels, platformIcons, priorityColors, cn } from "@/lib/utils"
import { ContentIdea, ContentStatus } from "@/types"

const kanbanColumns: { key: ContentStatus; label: string; color: string }[] = [
  { key: "saved", label: "Ideas", color: "bg-gray-100 text-gray-600" },
  { key: "research", label: "Investigar", color: "bg-blue-100 text-blue-700" },
  { key: "scripting", label: "Guion", color: "bg-purple-100 text-purple-700" },
  { key: "ready-to-record", label: "Grabar", color: "bg-[#F5EDD8] text-[#8B6914]" },
  { key: "recorded", label: "Grabado", color: "bg-orange-100 text-orange-700" },
  { key: "editing", label: "Editar", color: "bg-pink-100 text-pink-700" },
  { key: "scheduled", label: "Programar", color: "bg-[#E8EFF3] text-[#1B3A4B]" },
  { key: "published", label: "Publicado", color: "bg-[#EBF3EC] text-[#3D6B42]" },
]

const formatLabels: Record<string, string> = {
  reel: "Reel",
  tiktok: "TikTok",
  carousel: "Carrusel",
  story: "Historia",
  "long-video": "Video largo",
}

export default function ContentPage() {
  const [view, setView] = useState<"kanban" | "grid">("kanban")
  const [filterPlatform, setFilterPlatform] = useState<string>("all")

  const filtered = mockContentIdeas.filter(
    (c) => filterPlatform === "all" || c.platform === filterPlatform
  )

  return (
    <div className="px-4 md:px-8 py-6 md:py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1B3A4B]">Content Studio</h1>
          <p className="text-sm text-gray-400 mt-1">{mockContentIdeas.length} piezas en pipeline</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-[#E5E0D8] overflow-hidden bg-white">
            {(["kanban", "grid"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium transition-colors",
                  view === v ? "bg-[#1B3A4B] text-white" : "text-gray-500"
                )}
              >
                {v === "kanban" ? "Kanban" : "Galería"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Platform filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {["all", "instagram", "tiktok", "youtube", "pinterest"].map((p) => (
          <button
            key={p}
            onClick={() => setFilterPlatform(p)}
            className={cn(
              "whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-all shrink-0",
              filterPlatform === p
                ? "bg-[#1B3A4B] text-white"
                : "bg-white text-gray-500 border border-[#E5E0D8] hover:border-[#1B3A4B]/30"
            )}
          >
            {p === "all" ? "Todas" : `${platformIcons[p]} ${p.charAt(0).toUpperCase() + p.slice(1)}`}
          </button>
        ))}
      </div>

      {view === "kanban" ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {kanbanColumns.map((col) => {
            const cards = filtered.filter((c) => c.status === col.key)
            return (
              <div key={col.key} className="shrink-0 w-64">
                <div className="flex items-center gap-2 mb-3">
                  <span className={cn("text-[10px] font-semibold px-2.5 py-1 rounded-full", col.color)}>
                    {col.label}
                  </span>
                  <span className="text-xs text-gray-400">{cards.length}</span>
                </div>
                <div className="space-y-2.5">
                  {cards.map((idea) => <ContentCard key={idea.id} idea={idea} />)}
                  {cards.length === 0 && (
                    <div className="border-2 border-dashed border-[#E5E0D8] rounded-xl h-16 flex items-center justify-center">
                      <span className="text-xs text-gray-300">Vacío</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((idea) => <ContentCard key={idea.id} idea={idea} large />)}
        </div>
      )}
    </div>
  )
}

function ContentCard({ idea, large }: { idea: ContentIdea; large?: boolean }) {
  return (
    <div className={cn(
      "group bg-white rounded-xl border border-[#E5E0D8] hover:shadow-md transition-all cursor-pointer",
      large ? "p-4" : "p-3"
    )}>
      <div className="flex items-start gap-2 mb-2">
        <span className="text-base shrink-0">{platformIcons[idea.platform]}</span>
        <div className="flex-1 min-w-0">
          <p className={cn("font-medium text-[#1A1A1A] leading-snug", large ? "text-sm" : "text-xs")}>
            {idea.title}
          </p>
        </div>
      </div>

      {idea.hook && large && (
        <p className="text-xs text-gray-500 italic mb-3 leading-relaxed border-l-2 border-[#C9A84C] pl-2">
          "{idea.hook}"
        </p>
      )}

      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[10px] bg-[#F9F7F4] text-gray-500 px-1.5 py-0.5 rounded-full border border-[#E5E0D8]">
          {formatLabels[idea.format]}
        </span>
        <span className={cn("text-[10px] font-bold", priorityColors[idea.priority])}>●</span>
        {large && (
          <span className="text-[10px] text-gray-400 ml-auto">
            {contentStatusLabels[idea.status]}
          </span>
        )}
      </div>
    </div>
  )
}
