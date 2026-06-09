"use client"

import { useState } from "react"
import { CheckCircle2, Circle, Clock, ArrowUpRight, User2 } from "lucide-react"
import { mockTasks, mockScheduleItems, mockInboxItems } from "@/lib/mock-data"
import { getGreeting, areaLabels, areaColors, cn } from "@/lib/utils"
import { Task } from "@/types"

const priorityTasks = mockTasks
  .filter(t => t.priority === "high" && t.status !== "completed" && t.status !== "archived")
  .slice(0, 3)

const quickTasks = mockTasks
  .filter(t => (t.estimatedMinutes ?? 999) <= 30 && t.status === "todo")
  .slice(0, 5)

const waitingTasks = mockTasks.filter(t => t.status === "waiting").slice(0, 4)

const scheduleTypeColors: Record<string, string> = {
  meeting:   "bg-[#1B3A4B] text-white",
  focus:     "bg-[#C9A84C] text-white",
  personal:  "bg-[#7A9E7E] text-white",
  class:     "bg-[#7B5EA7] text-white",
  recording: "bg-[#C0614A] text-white",
  workout:   "bg-[#2E7D32] text-white",
}

const scheduleTypeLabel: Record<string, string> = {
  meeting: "Reunión", focus: "Enfoque", personal: "Personal",
  class: "Clase", recording: "Grabación", workout: "Ejercicio",
}

export default function DashboardHome() {
  const greeting = getGreeting()
  const now = new Date()
  const dateStr = now.toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" })
  const activeTasks = mockTasks.filter(t => t.status !== "completed" && t.status !== "archived").length
  const todayEvents = mockScheduleItems.length

  return (
    <div className="min-h-screen bg-[#F9F7F4]" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── Dark header band ─────────────────────────────────────────── */}
      <div className="bg-[#1B3A4B] px-6 md:px-10 pt-8 pb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/40 mb-2 capitalize">{dateStr}</p>
        <div className="flex items-end justify-between gap-4">
          <h1
            className="font-bold text-white leading-[0.88]"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.04em" }}
          >
            {greeting},<br />Michel.
          </h1>
          {/* Day stats */}
          <div className="hidden sm:flex items-center gap-6 shrink-0 pb-1">
            {[
              { value: priorityTasks.length, label: "prioridades" },
              { value: todayEvents, label: "eventos hoy" },
              { value: activeTasks, label: "tareas activas" },
              { value: waitingTasks.length, label: "esperando" },
            ].map(s => (
              <div key={s.label} className="text-right">
                <p className="font-bold text-white text-2xl" style={{ letterSpacing: "-0.05em", lineHeight: 1 }}>{s.value}</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/40 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Agenda strip inside dark band */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
          {mockScheduleItems.map((item) => (
            <div key={item.id} className="shrink-0 bg-white/8 border border-white/10 rounded-xl px-4 py-3 min-w-[140px]">
              <p className="font-mono text-[10px] text-white/40 uppercase tracking-[0.1em] mb-1">{item.time}</p>
              <p className="text-sm font-medium text-white leading-snug" style={{ letterSpacing: "-0.02em" }}>{item.title}</p>
              <span className={cn("inline-block mt-2 font-mono text-[9px] uppercase tracking-[0.1em] px-2 py-0.5 rounded-full", scheduleTypeColors[item.type])}>
                {scheduleTypeLabel[item.type]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Content ──────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left: 2/3 */}
        <div className="lg:col-span-2 space-y-6">

          {/* Priority tasks */}
          <section>
            <div className="flex items-baseline justify-between mb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#525252]">3 Prioridades del día</p>
              <span className="font-mono text-[10px] text-[#737373]">({priorityTasks.length})</span>
            </div>
            <div className="space-y-2">
              {priorityTasks.map((task, i) => (
                <PriorityTask key={task.id} task={task} index={i} />
              ))}
            </div>
          </section>

          {/* Quick tasks */}
          <section>
            <div className="flex items-baseline justify-between mb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#525252]">Pendientes rápidos</p>
              <span className="font-mono text-[10px] text-[#737373]">−30 min</span>
            </div>
            <div className="bg-white border border-black/8 divide-y divide-black/5">
              {quickTasks.map(task => (
                <QuickTask key={task.id} task={task} />
              ))}
            </div>
          </section>
        </div>

        {/* Right: 1/3 */}
        <div className="space-y-6">

          {/* Waiting */}
          <section>
            <div className="flex items-baseline justify-between mb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#525252]">Esperando</p>
              <span className="font-mono text-[10px] font-bold text-[#C0614A]">{waitingTasks.length}</span>
            </div>
            <div className="space-y-0 divide-y divide-black/5 bg-white border border-black/8">
              {waitingTasks.map(task => (
                <div key={task.id} className="px-4 py-3 group hover:bg-black/[0.02] transition-colors">
                  <p className="text-sm font-medium text-black leading-snug" style={{ letterSpacing: "-0.02em" }}>{task.title}</p>
                  {task.person && (
                    <p className="font-mono text-[10px] text-[#737373] mt-1 flex items-center gap-1 uppercase tracking-[0.05em]">
                      <User2 size={9} /> {task.person}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Inbox captures */}
          <section>
            <div className="flex items-baseline justify-between mb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#525252]">Bandeja reciente</p>
            </div>
            <div className="space-y-0 divide-y divide-black/5 bg-white border border-black/8">
              {mockInboxItems.slice(0, 4).map(item => {
                const icon = { task: "✅", idea: "💡", link: "🔗", pending: "⏳", reminder: "🔔", content: "🎬", note: "📝" }[item.type]
                return (
                  <div key={item.id} className="flex items-start gap-3 px-4 py-3 hover:bg-black/[0.02] transition-colors cursor-pointer group">
                    <span className="text-sm shrink-0 mt-0.5">{icon}</span>
                    <p className="text-xs text-black leading-snug flex-1" style={{ letterSpacing: "-0.01em" }}>{item.text}</p>
                    <ArrowUpRight size={11} className="text-black/20 group-hover:text-black/50 transition-colors shrink-0 mt-0.5" />
                  </div>
                )
              })}
            </div>
          </section>

          {/* Quote */}
          <div className="bg-[#1B3A4B] p-5">
            <p className="text-white/60 text-xs leading-relaxed italic" style={{ letterSpacing: "-0.01em" }}>
              "Hoy no tienes que hacerlo todo. Solo avanzar en lo importante."
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function PriorityTask({ task, index }: { task: Task; index: number }) {
  const [done, setDone] = useState(false)
  return (
    <div className={cn(
      "group bg-white border border-black/8 flex items-start gap-4 px-5 py-4 hover:bg-black/[0.015] transition-colors",
      done && "opacity-40"
    )}>
      <button onClick={() => setDone(!done)} className="mt-0.5 shrink-0">
        {done
          ? <CheckCircle2 size={18} className="text-black" />
          : <Circle size={18} className="text-black/20 group-hover:text-black/40 transition-colors" />
        }
      </button>
      <div className="flex-1 min-w-0">
        <p
          className="font-semibold text-black leading-snug"
          style={{ letterSpacing: "-0.03em", textDecoration: done ? "line-through" : "none", opacity: done ? 0.5 : 1 }}
        >
          {task.title}
        </p>
        <div className="flex items-center gap-3 mt-1.5 flex-wrap">
          <span className={cn("font-mono text-[9px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-full font-semibold", areaColors[task.area])}>
            {areaLabels[task.area]}
          </span>
          {task.estimatedMinutes && (
            <span className="font-mono text-[10px] text-[#737373] flex items-center gap-1">
              <Clock size={9} />{task.estimatedMinutes}m
            </span>
          )}
          {task.person && (
            <span className="font-mono text-[10px] text-[#737373] flex items-center gap-1">
              <User2 size={9} />{task.person}
            </span>
          )}
        </div>
      </div>
      <span className="font-mono text-[10px] font-bold text-[#C0614A] shrink-0 mt-1">●</span>
    </div>
  )
}

function QuickTask({ task }: { task: Task }) {
  const [done, setDone] = useState(false)
  return (
    <div className={cn("flex items-center gap-3 px-4 py-3 group hover:bg-black/[0.02] transition-colors", done && "opacity-40")}>
      <button onClick={() => setDone(!done)} className="shrink-0">
        {done
          ? <CheckCircle2 size={15} className="text-black" />
          : <Circle size={15} className="text-black/20 group-hover:text-black/40 transition-colors" />
        }
      </button>
      <p className={cn("flex-1 text-sm text-black", done && "line-through")} style={{ letterSpacing: "-0.02em" }}>
        {task.title}
      </p>
      {task.estimatedMinutes && (
        <span className="font-mono text-[10px] text-[#737373] flex items-center gap-1 shrink-0">
          <Clock size={9} />{task.estimatedMinutes}m
        </span>
      )}
    </div>
  )
}
