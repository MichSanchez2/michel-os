"use client"

import { cn } from "@/lib/utils"
import { BookOpen, Clock, AlertTriangle, CheckCircle2 } from "lucide-react"

const subjects = [
  { id: 1, name: "Mecánica de Suelos", credits: 4, grade: 3.8, status: "ok" as const, nextEvent: "Parcial 3", nextDate: "2026-06-08", progress: 65 },
  { id: 2, name: "Hidrología", credits: 3, grade: 4.1, status: "ok" as const, nextEvent: "Entrega taller", nextDate: "2026-06-10", progress: 70 },
  { id: 3, name: "Estructuras II", credits: 4, grade: 3.4, status: "risk" as const, nextEvent: "Quiz", nextDate: "2026-06-07", progress: 50 },
  { id: 4, name: "Cálculo III", credits: 4, grade: 4.3, status: "ok" as const, nextEvent: "Parcial 3", nextDate: "2026-06-12", progress: 75 },
  { id: 5, name: "Arquitectura de Software", credits: 3, grade: 4.5, status: "ok" as const, nextEvent: "Proyecto final", nextDate: "2026-06-20", progress: 80 },
]

const pendingDeadlines = [
  { title: "Parcial Mecánica de Suelos", subject: "Mecánica de Suelos", date: "2026-06-08", type: "exam" },
  { title: "Quiz Estructuras II", subject: "Estructuras II", date: "2026-06-07", type: "quiz" },
  { title: "Entrega Taller Hidrología", subject: "Hidrología", date: "2026-06-10", type: "delivery" },
  { title: "Parcial Cálculo III", subject: "Cálculo III", date: "2026-06-12", type: "exam" },
]

const typeStyles = {
  exam: "bg-[#F8ECE9] text-[#C0614A] border-[#C0614A]/20",
  quiz: "bg-[#F5EDD8] text-[#8B6914] border-[#C9A84C]/20",
  delivery: "bg-[#E8EFF3] text-[#1B3A4B] border-[#1B3A4B]/20",
}
const typeLabel = { exam: "Parcial", quiz: "Quiz", delivery: "Entrega" }

const weightedAvg = subjects.reduce((s, sub) => s + sub.grade * sub.credits, 0) / subjects.reduce((s, sub) => s + sub.credits, 0)

export default function UniversityPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#1B3A4B]">Universidad</h1>
        <p className="text-sm text-gray-400 mt-1">Semestre activo — Ingeniería Civil & Sistemas</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-xl border border-[#E5E0D8] p-4">
          <p className="text-xs text-gray-400 mb-1">Promedio ponderado</p>
          <p className="text-2xl font-bold text-[#1B3A4B]">{weightedAvg.toFixed(1)}</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E5E0D8] p-4">
          <p className="text-xs text-gray-400 mb-1">Materias</p>
          <p className="text-2xl font-bold text-[#1B3A4B]">{subjects.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E5E0D8] p-4">
          <p className="text-xs text-gray-400 mb-1">En riesgo</p>
          <p className="text-2xl font-bold text-[#C0614A]">{subjects.filter(s => s.status === "risk").length}</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E5E0D8] p-4">
          <p className="text-xs text-gray-400 mb-1">Créditos</p>
          <p className="text-2xl font-bold text-[#1B3A4B]">{subjects.reduce((s, sub) => s + sub.credits, 0)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <h2 className="font-semibold text-[#1B3A4B] mb-3">Materias</h2>
          <div className="space-y-3">
            {subjects.map((sub) => (
              <div key={sub.id} className="bg-white rounded-xl border border-[#E5E0D8] p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {sub.status === "risk"
                      ? <AlertTriangle size={14} className="text-[#C0614A]" />
                      : <CheckCircle2 size={14} className="text-[#7A9E7E]" />
                    }
                    <h3 className="font-medium text-sm text-[#1A1A1A]">{sub.name}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "text-sm font-bold",
                      sub.grade >= 4.0 ? "text-[#7A9E7E]" : sub.grade >= 3.5 ? "text-[#1B3A4B]" : "text-[#C0614A]"
                    )}>
                      {sub.grade.toFixed(1)}
                    </span>
                    <span className="text-xs text-gray-400">{sub.credits} cr</span>
                  </div>
                </div>
                <div className="h-1.5 bg-[#F0EDE8] rounded-full overflow-hidden mb-2">
                  <div
                    className={cn("h-full rounded-full", sub.status === "risk" ? "bg-[#C0614A]" : "bg-[#7A9E7E]")}
                    style={{ width: `${sub.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-400 flex items-center gap-1">
                    <Clock size={10} /> {sub.nextEvent}
                  </span>
                  <span className="text-[10px] text-gray-400">
                    {new Date(sub.nextDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-semibold text-[#1B3A4B] mb-3">Próximas fechas</h2>
          <div className="space-y-2">
            {pendingDeadlines.sort((a, b) => a.date.localeCompare(b.date)).map((d, i) => (
              <div key={i} className="bg-white rounded-xl border border-[#E5E0D8] p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-[#1A1A1A] leading-snug">{d.title}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{d.subject}</p>
                  </div>
                  <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full border shrink-0", typeStyles[d.type as keyof typeof typeStyles])}>
                    {typeLabel[d.type as keyof typeof typeLabel]}
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 mt-1.5">
                  {new Date(d.date).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" })}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
