"use client"

import { useState } from "react"
import { CheckCircle2, Circle, Clock, User2, Search, ChevronDown, ChevronRight, Plus, X } from "lucide-react"
import { mockTasks } from "@/lib/mock-data"
import { areaLabels, areaColors, statusLabels, priorityColors, cn } from "@/lib/utils"
import { Task, TaskStatus, Area } from "@/types"

const allViews = [
  { key: "all",     label: "Todas" },
  { key: "today",   label: "Hoy" },
  { key: "week",    label: "Esta semana" },
  { key: "high",    label: "Urgente" },
  { key: "quick",   label: "Rápidas −30m" },
  { key: "waiting", label: "Esperando" },
]

const statusColors: Record<TaskStatus, string> = {
  inbox:       "bg-gray-100 text-gray-600",
  todo:        "bg-blue-50 text-blue-700",
  "in-progress":"bg-[#F5EDD8] text-[#8B6914]",
  waiting:     "bg-[#F8ECE9] text-[#C0614A]",
  scheduled:   "bg-[#E8EFF3] text-[#1B3A4B]",
  completed:   "bg-[#EBF3EC] text-[#3D6B42]",
  archived:    "bg-gray-100 text-gray-400",
}

const areaOrder: Area[] = [
  "turismo", "infraestructura", "universidad",
  "contenido", "colaboraciones", "vida-personal", "proyectos-propios",
]

export default function TasksPage() {
  const [mode, setMode]             = useState<"list" | "areas">("list")
  const [activeView, setActiveView] = useState("all")
  const [search, setSearch]         = useState("")
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set())
  const [tasks, setTasks]           = useState<Task[]>(mockTasks)
  const [adding, setAdding]         = useState(false)
  const [draft, setDraft]           = useState({ title: "", area: "contenido" as Area, priority: "medium" as Task["priority"], dueDate: "", estimatedMinutes: "" })

  const today  = new Date().toISOString().split("T")[0]
  const in7    = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0]

  function saveTask() {
    if (!draft.title.trim()) return
    const now = new Date().toISOString()
    const newTask: Task = {
      id: `t${Date.now()}`, title: draft.title, area: draft.area,
      status: "todo", priority: draft.priority,
      dueDate: draft.dueDate || undefined,
      estimatedMinutes: draft.estimatedMinutes ? Number(draft.estimatedMinutes) : undefined,
      createdAt: now, updatedAt: now,
    }
    setTasks(prev => [newTask, ...prev])
    setAdding(false)
    setDraft({ title: "", area: "contenido", priority: "medium", dueDate: "", estimatedMinutes: "" })
  }

  const base = tasks.filter(t => t.status !== "archived")

  const filtered = base.filter(t => {
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false
    switch (activeView) {
      case "today":   return t.dueDate === today || t.scheduledDate === today
      case "week":    return t.dueDate && t.dueDate >= today && t.dueDate <= in7
      case "high":    return t.priority === "high"
      case "quick":   return (t.estimatedMinutes ?? 999) <= 30
      case "waiting": return t.status === "waiting"
      default:        return true
    }
  })

  function toggleComplete(id: string) {
    setCompletedIds(prev => {
      const n = new Set(prev)
      n.has(id) ? n.delete(id) : n.add(id)
      return n
    })
  }

  const activeTasks = tasks.filter(t => t.status !== "completed" && t.status !== "archived")

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1B3A4B]">Tareas</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {activeTasks.length} tareas activas
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setAdding(true)}
            className="flex items-center gap-2 bg-[#1B3A4B] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#2C4A5A] transition-all"
          >
            <Plus size={15} /> Nueva tarea
          </button>
        {/* Mode toggle */}
        <div className="flex rounded-xl border border-[#E5E0D8] overflow-hidden bg-white">
          {(["list", "areas"] as const).map(m => (
            <button key={m} onClick={() => setMode(m)}
              className={cn(
                "px-4 py-2 text-xs font-medium transition-colors",
                mode === m ? "bg-[#1B3A4B] text-white" : "text-gray-500"
              )}>
              {m === "list" ? "Lista" : "Por área"}
            </button>
          ))}
        </div>
        </div>
      </div>

      {/* Add task modal */}
      {adding && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E5E0D8] w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-[#1B3A4B]">Nueva tarea</h2>
              <button onClick={() => setAdding(false)}><X size={18} className="text-gray-400" /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1.5">Tarea *</label>
                <input autoFocus value={draft.title} onChange={e => setDraft(p => ({ ...p, title: e.target.value }))}
                  onKeyDown={e => e.key === "Enter" && saveTask()}
                  placeholder="¿Qué hay que hacer?"
                  className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Área</label>
                  <select value={draft.area} onChange={e => setDraft(p => ({ ...p, area: e.target.value as Area }))}
                    className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20">
                    <option value="contenido">🎬 Contenido</option>
                    <option value="turismo">✈️ Turismo</option>
                    <option value="infraestructura">🏗️ Infraestructura</option>
                    <option value="colaboraciones">🤝 Colaboraciones</option>
                    <option value="universidad">🎓 Universidad</option>
                    <option value="vida-personal">💚 Personal</option>
                    <option value="proyectos-propios">⚡ Proyectos</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Prioridad</label>
                  <select value={draft.priority} onChange={e => setDraft(p => ({ ...p, priority: e.target.value as Task["priority"] }))}
                    className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20">
                    <option value="high">🔴 Alta</option>
                    <option value="medium">🟡 Media</option>
                    <option value="low">🟢 Baja</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Fecha límite</label>
                  <input type="date" value={draft.dueDate} onChange={e => setDraft(p => ({ ...p, dueDate: e.target.value }))}
                    className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Tiempo estimado (min)</label>
                  <input type="number" min="5" max="480" placeholder="30" value={draft.estimatedMinutes}
                    onChange={e => setDraft(p => ({ ...p, estimatedMinutes: e.target.value }))}
                    className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
                </div>
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={() => setAdding(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#E5E0D8] text-sm text-gray-500 hover:bg-[#F9F7F4] transition-colors">
                  Cancelar
                </button>
                <button onClick={saveTask} disabled={!draft.title.trim()}
                  className="flex-1 py-2.5 rounded-xl bg-[#1B3A4B] text-white text-sm font-semibold disabled:opacity-40 hover:bg-[#2C4A5A] transition-all">
                  Agregar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-4">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Buscar tarea..."
          className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-[#E5E0D8] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
      </div>

      {/* ── LIST MODE ─────────────────────────────────────── */}
      {mode === "list" && (
        <>
          <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
            {allViews.map(v => (
              <button key={v.key} onClick={() => setActiveView(v.key)}
                className={cn(
                  "whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all shrink-0",
                  activeView === v.key
                    ? "bg-[#1B3A4B] text-white"
                    : "bg-white text-gray-500 border border-[#E5E0D8] hover:border-[#1B3A4B]/30"
                )}>
                {v.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {filtered.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <p className="text-4xl mb-3">✨</p>
                <p className="font-medium">Nada aquí</p>
                <p className="text-sm mt-1">No hay tareas en esta vista</p>
              </div>
            )}
            {filtered.map(t => (
              <TaskRow key={t.id} task={t}
                done={completedIds.has(t.id)}
                onToggle={() => toggleComplete(t.id)} />
            ))}
          </div>
        </>
      )}

      {/* ── AREAS MODE ────────────────────────────────────── */}
      {mode === "areas" && (
        <div className="space-y-3">
          {areaOrder.map(area => {
            const areaTasks = base.filter(t =>
              t.area === area &&
              (!search || t.title.toLowerCase().includes(search.toLowerCase()))
            )
            const pending = areaTasks.filter(t => t.status !== "completed")
            return (
              <AreaSection
                key={area}
                area={area}
                tasks={areaTasks}
                pendingCount={pending.length}
                completedIds={completedIds}
                onToggle={toggleComplete}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

// ── Area Section (collapsible) ─────────────────────────────────────────────
function AreaSection({ area, tasks, pendingCount, completedIds, onToggle }: {
  area: Area
  tasks: Task[]
  pendingCount: number
  completedIds: Set<string>
  onToggle: (id: string) => void
}) {
  const [open, setOpen] = useState(pendingCount > 0)

  if (tasks.length === 0) return null

  const areaEmojis: Record<Area, string> = {
    turismo: "✈️", infraestructura: "🏗️", universidad: "🎓",
    contenido: "🎬", colaboraciones: "🤝", "vida-personal": "💚",
    "proyectos-propios": "⚡",
  }

  return (
    <div className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden">
      {/* Section header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-[#F9F7F4] transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-lg">{areaEmojis[area]}</span>
          <span className="font-semibold text-[#1B3A4B]">{areaLabels[area]}</span>
          <span className={cn(
            "text-[10px] font-semibold px-2 py-0.5 rounded-full",
            pendingCount > 0 ? areaColors[area] : "bg-[#EBF3EC] text-[#3D6B42]"
          )}>
            {pendingCount > 0 ? `${pendingCount} pendientes` : "✓ Todo listo"}
          </span>
        </div>
        {open
          ? <ChevronDown size={16} className="text-gray-400" />
          : <ChevronRight size={16} className="text-gray-400" />
        }
      </button>

      {/* Tasks */}
      {open && (
        <div className="border-t border-[#F0EDE8]">
          {tasks.map((t, i) => (
            <div key={t.id}
              className={cn(
                "flex items-center gap-3 px-5 py-2.5",
                i < tasks.length - 1 && "border-b border-[#F9F7F4]",
                completedIds.has(t.id) && "opacity-40"
              )}>
              <button onClick={() => onToggle(t.id)} className="shrink-0">
                {completedIds.has(t.id)
                  ? <CheckCircle2 size={17} className="text-[#7A9E7E]" />
                  : <Circle size={17} className="text-gray-200 hover:text-[#7A9E7E] transition-colors" />
                }
              </button>
              <div className="flex-1 min-w-0">
                <p className={cn("text-sm font-medium text-[#1A1A1A] truncate",
                  completedIds.has(t.id) && "line-through text-gray-400")}>
                  {t.title}
                </p>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium",
                    statusColors[t.status])}>
                    {statusLabels[t.status]}
                  </span>
                  {t.dueDate && (
                    <span className="text-[10px] text-gray-400">
                      {new Date(t.dueDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
                    </span>
                  )}
                  {t.estimatedMinutes && (
                    <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                      <Clock size={9} />{t.estimatedMinutes}m
                    </span>
                  )}
                  {t.person && (
                    <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                      <User2 size={9} />{t.person}
                    </span>
                  )}
                </div>
              </div>
              <span className={cn("text-[10px] font-bold shrink-0", priorityColors[t.priority])}>●</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Task Row (list mode) ───────────────────────────────────────────────────
function TaskRow({ task, done, onToggle }: {
  task: Task; done: boolean; onToggle: () => void
}) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className={cn("bg-white rounded-xl border border-[#E5E0D8] transition-all", done && "opacity-50")}>
      <div className="flex items-center gap-3 px-4 py-3">
        <button onClick={onToggle} className="shrink-0">
          {done
            ? <CheckCircle2 size={18} className="text-[#7A9E7E]" />
            : <Circle size={18} className="text-gray-200 hover:text-[#7A9E7E] transition-colors" />
          }
        </button>
        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setExpanded(!expanded)}>
          <p className={cn("text-sm font-medium text-[#1A1A1A]", done && "line-through text-gray-400")}>
            {task.title}
          </p>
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
        <span className={cn("text-[10px] font-bold shrink-0", priorityColors[task.priority])}>●</span>
      </div>
      {expanded && task.description && (
        <div className="px-4 pb-3 ml-9">
          <p className="text-xs text-gray-500 bg-[#F9F7F4] rounded-lg p-3">{task.description}</p>
        </div>
      )}
    </div>
  )
}
