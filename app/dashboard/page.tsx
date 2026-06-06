"use client"

import { useState } from "react"
import { CheckCircle2, Circle, Clock, ChevronRight, ArrowUpRight, User2 } from "lucide-react"
import { mockTasks, mockScheduleItems, mockInboxItems } from "@/lib/mock-data"
import {
  getGreeting, areaLabels, areaColors, priorityColors,
  formatDate, cn
} from "@/lib/utils"
import { Task } from "@/types"

const today = new Date().toISOString().split("T")[0]

const priorityTasks = mockTasks.filter(
  (t) => t.priority === "high" && t.status !== "completed" && t.status !== "archived"
).slice(0, 3)

const quickTasks = mockTasks.filter(
  (t) => (t.estimatedMinutes ?? 999) <= 30 && t.status === "todo"
).slice(0, 5)

const waitingTasks = mockTasks.filter((t) => t.status === "waiting").slice(0, 4)

const weekTasks = mockTasks.filter(
  (t) => t.status !== "completed" && t.status !== "archived" && t.priority === "high"
).slice(0, 5)

const scheduleTypeStyles: Record<string, string> = {
  meeting: "bg-[#E8EFF3] text-[#1B3A4B] border-[#1B3A4B]/20",
  focus: "bg-[#F5EDD8] text-[#8B6914] border-[#C9A84C]/30",
  personal: "bg-[#EBF3EC] text-[#3D6B42] border-[#7A9E7E]/30",
  class: "bg-[#EDE9F7] text-[#5B3D8C] border-[#8B6CC7]/30",
  recording: "bg-[#F8ECE9] text-[#9B3E2C] border-[#C0614A]/30",
  workout: "bg-[#E8F5E9] text-[#2E7D32] border-[#4CAF50]/30",
}

const scheduleTypeLabel: Record<string, string> = {
  meeting: "Reunión",
  focus: "Enfoque",
  personal: "Personal",
  class: "Clase",
  recording: "Grabación",
  workout: "Ejercicio",
}

function PriorityTaskCard({ task, index }: { task: Task; index: number }) {
  const [done, setDone] = useState(false)

  return (
    <div className={cn(
      "group bg-white rounded-2xl border p-4 transition-all duration-200 hover:shadow-md",
      done ? "opacity-50 border-[#E5E0D8]" : "border-[#E5E0D8]"
    )}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => setDone(!done)}
          className="mt-0.5 shrink-0 text-[#7A9E7E] hover:text-[#5A7E5E] transition-colors"
        >
          {done ? <CheckCircle2 size={20} /> : <Circle size={20} className="text-gray-300 hover:text-[#7A9E7E]" />}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn(
              "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium",
              areaColors[task.area]
            )}>
              {areaLabels[task.area]}
            </span>
            <span className={cn("text-[10px] font-semibold uppercase tracking-wide", priorityColors[task.priority])}>
              {task.priority === "high" ? "● Alta" : task.priority === "medium" ? "● Media" : "● Baja"}
            </span>
          </div>
          <p className={cn("font-medium text-sm text-[#1A1A1A]", done && "line-through text-gray-400")}>
            {task.title}
          </p>
          <div className="flex items-center gap-3 mt-1.5 text-[11px] text-gray-400">
            {task.estimatedMinutes && (
              <span className="flex items-center gap-1">
                <Clock size={10} />
                {task.estimatedMinutes >= 60
                  ? `${Math.floor(task.estimatedMinutes / 60)}h ${task.estimatedMinutes % 60 > 0 ? task.estimatedMinutes % 60 + "m" : ""}`
                  : `${task.estimatedMinutes}m`}
              </span>
            )}
            {task.person && (
              <span className="flex items-center gap-1">
                <User2 size={10} />
                {task.person}
              </span>
            )}
          </div>
        </div>
        <button className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-[#1B3A4B] transition-all">
          <ArrowUpRight size={16} />
        </button>
      </div>
    </div>
  )
}

export default function DashboardHome() {
  const dateStr = formatDate(new Date().toISOString())
  const greeting = getGreeting()

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-400 font-medium capitalize">{dateStr}</p>
            <h1 className="text-2xl md:text-3xl font-semibold text-[#1B3A4B] mt-1">
              {greeting}, Michel 👋
            </h1>
            <p className="text-sm text-gray-400 mt-1 italic">
              Hoy no tienes que hacerlo todo. Solo avanzar en lo importante.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column — main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Block 1: Prioridades del día */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-[#1B3A4B]">Mis 3 prioridades del día</h2>
              <span className="text-xs text-gray-400">{priorityTasks.length} seleccionadas</span>
            </div>
            <div className="space-y-2">
              {priorityTasks.map((task, i) => (
                <PriorityTaskCard key={task.id} task={task} index={i} />
              ))}
            </div>
          </section>

          {/* Block 2: Agenda de hoy */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-[#1B3A4B]">Agenda de hoy</h2>
              <span className="text-xs text-[#1B3A4B] font-medium bg-[#E8EFF3] px-2 py-0.5 rounded-full">
                {mockScheduleItems.length} eventos
              </span>
            </div>
            <div className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden">
              {mockScheduleItems.map((item, i) => (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3",
                    i < mockScheduleItems.length - 1 && "border-b border-[#F0EDE8]"
                  )}
                >
                  <span className="text-xs font-mono text-gray-400 w-12 shrink-0">{item.time}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#1A1A1A] truncate">{item.title}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-400">{item.duration}m</span>
                    <span className={cn(
                      "text-[10px] font-medium px-2 py-0.5 rounded-full border",
                      scheduleTypeStyles[item.type]
                    )}>
                      {scheduleTypeLabel[item.type]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Block 3: Pendientes rápidos */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-[#1B3A4B]">Pendientes rápidos</h2>
              <span className="text-xs text-gray-400">— 30 min</span>
            </div>
            <div className="bg-white rounded-2xl border border-[#E5E0D8]">
              {quickTasks.map((task, i) => (
                <QuickTaskRow
                  key={task.id}
                  task={task}
                  last={i === quickTasks.length - 1}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Block 4: Esperando respuesta */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-[#1B3A4B]">Esperando respuesta</h2>
              <span className="w-5 h-5 rounded-full bg-[#F8ECE9] text-[#C0614A] text-[10px] font-bold flex items-center justify-center">
                {waitingTasks.length}
              </span>
            </div>
            <div className="space-y-2">
              {waitingTasks.map((task) => (
                <div key={task.id} className="bg-white rounded-xl border border-[#E5E0D8] px-4 py-3">
                  <p className="text-sm font-medium text-[#1A1A1A] leading-snug">{task.title}</p>
                  {task.person && (
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                      <User2 size={10} /> {task.person}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Block 5: Esta semana */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-[#1B3A4B]">Esta semana</h2>
              <button className="text-xs text-[#1B3A4B] flex items-center gap-0.5 hover:underline">
                Ver todo <ChevronRight size={12} />
              </button>
            </div>
            <div className="space-y-1.5">
              {weekTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-2.5 bg-white rounded-xl border border-[#E5E0D8] px-3 py-2.5">
                  <Circle size={14} className="text-gray-200 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-[#1A1A1A] truncate">{task.title}</p>
                    {task.dueDate && (
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {new Date(task.dueDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
                      </p>
                    )}
                  </div>
                  <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium", areaColors[task.area])}>
                    {areaLabels[task.area]}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Block 6: Capturas recientes */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-[#1B3A4B]">Capturas recientes</h2>
            </div>
            <div className="space-y-2">
              {mockInboxItems.slice(0, 4).map((item) => {
                const typeEmoji = {
                  task: "✅", idea: "💡", link: "🔗", pending: "⏳",
                  reminder: "🔔", content: "🎬", note: "📝"
                }[item.type]
                return (
                  <div key={item.id} className="bg-white rounded-xl border border-[#E5E0D8] px-3 py-3">
                    <div className="flex items-start gap-2">
                      <span className="text-sm shrink-0">{typeEmoji}</span>
                      <p className="text-xs text-[#1A1A1A] leading-snug">{item.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function QuickTaskRow({ task, last }: { task: Task; last: boolean }) {
  const [done, setDone] = useState(false)
  return (
    <div className={cn(
      "flex items-center gap-3 px-4 py-2.5",
      !last && "border-b border-[#F0EDE8]",
      done && "opacity-40"
    )}>
      <button onClick={() => setDone(!done)} className="shrink-0">
        {done
          ? <CheckCircle2 size={16} className="text-[#7A9E7E]" />
          : <Circle size={16} className="text-gray-200 hover:text-[#7A9E7E] transition-colors" />
        }
      </button>
      <p className={cn("flex-1 text-sm text-[#1A1A1A]", done && "line-through")}>{task.title}</p>
      {task.estimatedMinutes && (
        <span className="text-[10px] text-gray-400 flex items-center gap-0.5 shrink-0">
          <Clock size={10} /> {task.estimatedMinutes}m
        </span>
      )}
    </div>
  )
}
