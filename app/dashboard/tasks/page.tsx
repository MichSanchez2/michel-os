"use client"

import { useState } from "react"
import { CheckCircle2, Circle, Clock, User2, Filter, Search } from "lucide-react"
import { mockTasks } from "@/lib/mock-data"
import { areaLabels, areaColors, statusLabels, priorityColors, cn } from "@/lib/utils"
import { Task, TaskStatus, Area, Priority } from "@/types"

const views = [
  { key: "all", label: "Todas" },
  { key: "today", label: "Hoy" },
  { key: "week", label: "Esta semana" },
  { key: "high", label: "Urgente" },
  { key: "quick", label: "Rápidas (−30m)" },
  { key: "waiting", label: "Esperando" },
]

const statusColors: Record<TaskStatus, string> = {
  inbox: "bg-gray-100 text-gray-600",
  todo: "bg-blue-50 text-blue-700",
  "in-progress": "bg-[#F5EDD8] text-[#8B6914]",
  waiting: "bg-[#F8ECE9] text-[#C0614A]",
  scheduled: "bg-[#E8EFF3] text-[#1B3A4B]",
  completed: "bg-[#EBF3EC] text-[#3D6B42]",
  archived: "bg-gray-100 text-gray-400",
}

export default function TasksPage() {
  const [activeView, setActiveView] = useState("all")
  const [search, setSearch] = useState("")
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set())

  const today = new Date().toISOString().split("T")[0]
  const in7 = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0]

  const filtered = mockTasks.filter((t) => {
    if (t.status === "archived") return false
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false
    switch (activeView) {
      case "today": return t.dueDate === today || t.scheduledDate === today
      case "week": return t.dueDate && t.dueDate >= today && t.dueDate <= in7
      case "high": return t.priority === "high"
      case "quick": return (t.estimatedMinutes ?? 999) <= 30
      case "waiting": return t.status === "waiting"
      default: return true
    }
  })

  function toggleComplete(id: string) {
    setCompletedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#1B3A4B]">Tareas</h1>
        <p className="text-sm text-gray-400 mt-1">{mockTasks.filter(t => t.status !== "completed" && t.status !== "archived").length} tareas activas</p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar tarea..."
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-[#E5E0D8] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20"
          />
        </div>
      </div>

      {/* View tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-hide">
        {views.map((v) => (
          <button
            key={v.key}
            onClick={() => setActiveView(v.key)}
            className={cn(
              "whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all shrink-0",
              activeView === v.key
                ? "bg-[#1B3A4B] text-white"
                : "bg-white text-gray-500 border border-[#E5E0D8] hover:border-[#1B3A4B]/30"
            )}
          >
            {v.label}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="space-y-2">
        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">✨</p>
            <p className="font-medium">Todo limpio aquí</p>
            <p className="text-sm mt-1">No hay tareas en esta vista</p>
          </div>
        )}
        {filtered.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            done={completedIds.has(task.id)}
            onToggle={() => toggleComplete(task.id)}
          />
        ))}
      </div>
    </div>
  )
}

function TaskRow({ task, done, onToggle }: { task: Task; done: boolean; onToggle: () => void }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className={cn(
      "bg-white rounded-xl border border-[#E5E0D8] transition-all",
      done && "opacity-50"
    )}>
      <div className="flex items-center gap-3 px-4 py-3">
        <button onClick={onToggle} className="shrink-0">
          {done
            ? <CheckCircle2 size={18} className="text-[#7A9E7E]" />
            : <Circle size={18} className="text-gray-200 hover:text-[#7A9E7E] transition-colors" />
          }
        </button>

        <div className="flex-1 min-w-0" onClick={() => setExpanded(!expanded)}>
          <div className="flex items-center gap-2 flex-wrap">
            <p className={cn("text-sm font-medium text-[#1A1A1A]", done && "line-through text-gray-400")}>
              {task.title}
            </p>
          </div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium", areaColors[task.area])}>
              {areaLabels[task.area]}
            </span>
            <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium", statusColors[task.status])}>
              {statusLabels[task.status]}
            </span>
            {task.dueDate && (
              <span className="text-[10px] text-gray-400">
                {new Date(task.dueDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
              </span>
            )}
            {task.estimatedMinutes && (
              <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                <Clock size={9} /> {task.estimatedMinutes}m
              </span>
            )}
            {task.person && (
              <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                <User2 size={9} /> {task.person}
              </span>
            )}
          </div>
        </div>

        <span className={cn("text-[10px] font-bold uppercase", priorityColors[task.priority])}>
          {task.priority === "high" ? "●" : task.priority === "medium" ? "●" : "●"}
        </span>
      </div>

      {expanded && task.description && (
        <div className="px-4 pb-3 ml-9">
          <p className="text-xs text-gray-500 bg-[#F9F7F4] rounded-lg p-3">{task.description}</p>
        </div>
      )}
    </div>
  )
}
