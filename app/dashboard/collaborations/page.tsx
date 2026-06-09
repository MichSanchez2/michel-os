"use client"

import { useState } from "react"
import { mockCollaborations } from "@/lib/mock-data"
import { collabStatusLabels, cn } from "@/lib/utils"
import { Collaboration, CollabStatus } from "@/types"
import { Mail, ChevronRight, DollarSign, ExternalLink } from "lucide-react"

const CANVA_TEMPLATE_URL = "https://www.canva.com/design/new?category=TAB7Z4R2d3Y&blank=1"

const statusColors: Record<CollabStatus, string> = {
  lead: "bg-gray-100 text-gray-600",
  contacted: "bg-blue-50 text-blue-700",
  "in-conversation": "bg-purple-50 text-purple-700",
  "proposal-sent": "bg-[#F5EDD8] text-[#8B6914]",
  negotiating: "bg-orange-50 text-orange-700",
  approved: "bg-[#E8EFF3] text-[#1B3A4B]",
  executing: "bg-blue-100 text-blue-800",
  "pending-payment": "bg-[#F8ECE9] text-[#C0614A]",
  completed: "bg-[#EBF3EC] text-[#3D6B42]",
  lost: "bg-gray-100 text-gray-400",
}

const views = [
  { key: "all", label: "Todas" },
  { key: "active", label: "Activas" },
  { key: "follow-up", label: "Seguimiento" },
  { key: "payment", label: "Cobro pendiente" },
]

export default function CollaborationsPage() {
  const [filter, setFilter] = useState("all")

  const filtered = mockCollaborations.filter((c) => {
    switch (filter) {
      case "active": return ["approved", "executing", "in-conversation", "negotiating"].includes(c.status)
      case "follow-up": return c.followUpDate != null
      case "payment": return c.status === "pending-payment"
      default: return true
    }
  })

  const totalPipeline = mockCollaborations
    .filter(c => !["completed", "lost"].includes(c.status))
    .reduce((s, c) => s + (c.proposedValue ?? 0), 0)

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#1B3A4B]">Colaboraciones</h1>
        <p className="text-sm text-gray-400 mt-1">CRM de marcas y clientes</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "En pipeline", value: mockCollaborations.filter(c => !["completed","lost"].includes(c.status)).length, color: "text-[#1B3A4B]" },
          { label: "Aprobadas", value: mockCollaborations.filter(c => c.status === "approved").length, color: "text-[#7A9E7E]" },
          { label: "Esperando", value: mockCollaborations.filter(c => c.status === "proposal-sent").length, color: "text-[#C9A84C]" },
          { label: "Total pipeline", value: `$${(totalPipeline / 1000000).toFixed(1)}M`, color: "text-[#1B3A4B]", isMoney: true },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-[#E5E0D8] p-4">
            <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
            <p className={cn("text-xl font-bold", stat.color)}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
        {views.map((v) => (
          <button
            key={v.key}
            onClick={() => setFilter(v.key)}
            className={cn(
              "whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all shrink-0",
              filter === v.key ? "bg-[#1B3A4B] text-white" : "bg-white text-gray-500 border border-[#E5E0D8]"
            )}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((c) => <CollabCard key={c.id} collab={c} />)}
      </div>
    </div>
  )
}

function CollabCard({ collab: c }: { collab: Collaboration }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-white rounded-2xl border border-[#E5E0D8] hover:shadow-md transition-all">
      <div className="flex items-start gap-4 p-4 cursor-pointer" onClick={() => setExpanded(!expanded)}>
        {/* Logo placeholder */}
        <div className="w-10 h-10 rounded-xl bg-[#E8EFF3] flex items-center justify-center text-[#1B3A4B] font-bold text-sm shrink-0">
          {c.brand.charAt(0)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-[#1A1A1A] text-sm">{c.brand}</h3>
              {c.type && <p className="text-xs text-gray-400 mt-0.5">{c.type}</p>}
            </div>
            <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0", statusColors[c.status])}>
              {collabStatusLabels[c.status]}
            </span>
          </div>

          <div className="flex items-center gap-3 mt-2 flex-wrap">
            {c.proposedValue && (
              <span className="text-xs font-semibold text-[#1B3A4B] flex items-center gap-1">
                <DollarSign size={11} />
                ${c.proposedValue.toLocaleString("es-CO")}
              </span>
            )}
            {c.followUpDate && (
              <span className="text-[10px] text-[#C0614A] font-medium">
                Seguimiento: {new Date(c.followUpDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
              </span>
            )}
          </div>
        </div>

        <ChevronRight size={16} className={cn("text-gray-300 transition-transform shrink-0 mt-1", expanded && "rotate-90")} />
      </div>

      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-[#F0EDE8] pt-3">
          {c.notes && (
            <p className="text-xs text-gray-600 bg-[#F9F7F4] rounded-lg p-3 leading-relaxed">{c.notes}</p>
          )}
          {c.nextAction && (
            <div className="flex items-start gap-2 text-xs">
              <span className="text-[#C9A84C] font-medium shrink-0">Próxima acción:</span>
              <span className="text-gray-700">{c.nextAction}</span>
            </div>
          )}
          {c.deliverables && c.deliverables.length > 0 && (
            <div>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">Entregables</p>
              <div className="flex flex-wrap gap-1.5">
                {c.deliverables.map((d, i) => (
                  <span key={i} className="text-[10px] bg-[#E8EFF3] text-[#1B3A4B] px-2 py-0.5 rounded-full">{d}</span>
                ))}
              </div>
            </div>
          )}
          <div className="flex items-center gap-3 flex-wrap">
            {c.email && (
              <a href={`mailto:${c.email}`} className="flex items-center gap-1 text-[10px] text-gray-400 hover:text-[#1B3A4B] transition-colors">
                <Mail size={11} /> {c.email}
              </a>
            )}
            {c.contact && (
              <span className="text-[10px] text-gray-400">{c.contact}</span>
            )}
            {/* Canva button */}
            <a
              href={c.proposalLink ?? CANVA_TEMPLATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto flex items-center gap-1.5 text-[10px] font-semibold px-3 py-1.5 rounded-lg bg-[#7B2D8B]/10 text-[#7B2D8B] hover:bg-[#7B2D8B] hover:text-white transition-all"
            >
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.5 14.5h-9v-9h9v9z"/>
              </svg>
              Editar cotización en Canva
              <ExternalLink size={9} />
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
