"use client"

import { useState } from "react"
import { ChevronRight, Layers, Users, ArrowUpRight, ExternalLink } from "lucide-react"

const CANVA_URL = "https://www.canva.com/design/new?blank=1"
import { mockProjects } from "@/lib/mock-data"
import {
  areaLabels, areaColors, projectStatusLabels, projectStatusColors, cn
} from "@/lib/utils"
import { Project, ProjectStatus } from "@/types"

const statusOrder: ProjectStatus[] = ["active", "waiting", "planning", "paused", "idea", "completed", "archived"]

export default function ProjectsPage() {
  const [view, setView] = useState<"cards" | "board">("cards")
  const [filter, setFilter] = useState<ProjectStatus | "all">("all")

  const filtered = mockProjects.filter(
    (p) => filter === "all" || p.status === filter
  )

  if (view === "board") {
    const columns: ProjectStatus[] = ["planning", "active", "waiting", "paused", "completed"]
    return (
      <div className="px-4 md:px-8 py-6 md:py-8">
        <PageHeader view={view} onViewChange={setView} />
        <div className="flex gap-4 overflow-x-auto pb-4 mt-6">
          {columns.map((col) => {
            const colProjects = mockProjects.filter((p) => p.status === col)
            return (
              <div key={col} className="shrink-0 w-72">
                <div className="flex items-center gap-2 mb-3">
                  <span className={cn("text-xs font-semibold px-2 py-1 rounded-full", projectStatusColors[col])}>
                    {projectStatusLabels[col]}
                  </span>
                  <span className="text-xs text-gray-400">{colProjects.length}</span>
                </div>
                <div className="space-y-3">
                  {colProjects.map((p) => <ProjectCard key={p.id} project={p} compact />)}
                  {colProjects.length === 0 && (
                    <div className="border-2 border-dashed border-[#E5E0D8] rounded-xl h-20 flex items-center justify-center">
                      <span className="text-xs text-gray-300">Sin proyectos</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-8">
      <PageHeader view={view} onViewChange={setView} />

      {/* Filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mt-5 mb-6">
        {(["all", ...statusOrder] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-all shrink-0",
              filter === s
                ? "bg-[#1B3A4B] text-white"
                : "bg-white text-gray-500 border border-[#E5E0D8] hover:border-[#1B3A4B]/30"
            )}
          >
            {s === "all" ? "Todos" : projectStatusLabels[s]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
    </div>
  )
}

function PageHeader({ view, onViewChange }: { view: "cards" | "board"; onViewChange: (v: "cards" | "board") => void }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-[#1B3A4B]">Proyectos</h1>
        <p className="text-sm text-gray-400 mt-1">{mockProjects.filter(p => p.status === "active").length} proyectos activos</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex rounded-lg border border-[#E5E0D8] overflow-hidden bg-white">
          {(["cards", "board"] as const).map((v) => (
            <button
              key={v}
              onClick={() => onViewChange(v)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium transition-colors",
                view === v ? "bg-[#1B3A4B] text-white" : "text-gray-500"
              )}
            >
              {v === "cards" ? "Tarjetas" : "Tablero"}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project: p, compact }: { project: Project; compact?: boolean }) {
  return (
    <div className={cn(
      "group bg-white rounded-2xl border border-[#E5E0D8] hover:shadow-md transition-all duration-200 cursor-pointer",
      compact ? "p-3" : "p-5"
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full", projectStatusColors[p.status])}>
              {projectStatusLabels[p.status]}
            </span>
            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium", areaColors[p.area])}>
              {areaLabels[p.area]}
            </span>
          </div>
          <h3 className={cn("font-semibold text-[#1A1A1A]", compact ? "text-sm" : "text-base")}>
            {p.name}
          </h3>
        </div>
        <ArrowUpRight size={14} className="text-gray-200 group-hover:text-[#1B3A4B] transition-colors shrink-0 ml-2 mt-1" />
      </div>

      {!compact && p.description && (
        <p className="text-xs text-gray-500 mb-4 leading-relaxed">{p.description}</p>
      )}

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-[10px] text-gray-400 mb-1.5">
          <span>Progreso</span>
          <span className="font-semibold text-[#1B3A4B]">{p.progress}%</span>
        </div>
        <div className="h-1.5 bg-[#F0EDE8] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1B3A4B] rounded-full transition-all duration-500"
            style={{ width: `${p.progress}%` }}
          />
        </div>
      </div>

      {p.nextStep && (
        <div className="flex items-start gap-2 bg-[#F9F7F4] rounded-lg px-3 py-2">
          <ChevronRight size={12} className="text-[#C9A84C] mt-0.5 shrink-0" />
          <p className="text-[11px] text-gray-600 leading-snug">{p.nextStep}</p>
        </div>
      )}

      {!compact && (
        <div className="mt-3 pt-3 border-t border-[#F0EDE8] space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-[11px] text-gray-400">
              {p.taskIds && p.taskIds.length > 0 && (
                <span className="flex items-center gap-1">
                  <Layers size={11} /> {p.taskIds.length} tareas
                </span>
              )}
              {p.people && p.people.length > 0 && (
                <span className="flex items-center gap-1">
                  <Users size={11} /> {p.people.length}
                </span>
              )}
            </div>
            {p.dueDate && (
              <span className="text-[11px] text-gray-400">
                {new Date(p.dueDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
              </span>
            )}
          </div>
          {/* Canva button */}
          <a
            href={CANVA_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="flex items-center gap-1.5 text-[10px] font-semibold text-[#7B2D8B] hover:text-white hover:bg-[#7B2D8B] bg-[#7B2D8B]/8 px-3 py-1.5 rounded-lg transition-all w-fit"
          >
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.5 14.5h-9v-9h9v9z"/>
            </svg>
            Editar en Canva
            <ExternalLink size={9} />
          </a>
        </div>
      )}
    </div>
  )
}
