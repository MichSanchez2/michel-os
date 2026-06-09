"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { BookOpen, Clock, CheckCircle2, Plus, X, GraduationCap, Mic } from "lucide-react"

type CourseType = "universidad" | "libre"
type CourseStatus = "ok" | "bien" | "atencion"

type Course = {
  id: number
  name: string
  credits: number
  grade: number
  status: CourseStatus
  type: CourseType
  nextEvent?: string
  nextDate?: string
  progress: number
  semester?: string
}

const initialCourses: Course[] = [
  { id: 1, name: "Mecánica de Suelos", credits: 4, grade: 3.8, status: "ok", type: "universidad", nextEvent: "Parcial 3", nextDate: "2026-06-08", progress: 65, semester: "2026-1" },
  { id: 2, name: "Hidrología", credits: 3, grade: 4.1, status: "ok", type: "universidad", nextEvent: "Entrega taller", nextDate: "2026-06-10", progress: 70, semester: "2026-1" },
  { id: 3, name: "Estructuras II", credits: 4, grade: 3.4, status: "atencion", type: "universidad", nextEvent: "Quiz", nextDate: "2026-06-07", progress: 50, semester: "2026-1" },
  { id: 4, name: "Cálculo III", credits: 4, grade: 4.3, status: "ok", type: "universidad", nextEvent: "Parcial 3", nextDate: "2026-06-12", progress: 75, semester: "2026-1" },
  { id: 5, name: "Arquitectura de Software", credits: 3, grade: 4.5, status: "ok", type: "universidad", nextEvent: "Proyecto final", nextDate: "2026-06-20", progress: 80, semester: "2026-1" },
  { id: 6, name: "Oratoria & Comunicación", credits: 0, grade: 4.8, status: "ok", type: "libre", nextEvent: "Práctica discurso", nextDate: "2026-06-09", progress: 60 },
]

const EMPTY_COURSE: Omit<Course, "id"> = {
  name: "", credits: 3, grade: 3.5, status: "ok", type: "universidad",
  nextEvent: "", nextDate: "", progress: 0, semester: "2026-1"
}

export default function UniversityPage() {
  const [courses, setCourses] = useState(initialCourses)
  const [filter, setFilter] = useState<"all" | CourseType>("all")
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState({ ...EMPTY_COURSE })

  const uniCourses = courses.filter(c => c.type === "universidad")
  const freeCourses = courses.filter(c => c.type === "libre")
  const displayed = filter === "all" ? courses : courses.filter(c => c.type === filter)

  const ponderado = uniCourses.length
    ? uniCourses.reduce((s, c) => s + c.grade * c.credits, 0) / uniCourses.reduce((s, c) => s + c.credits, 0)
    : 0

  const upcoming = courses
    .filter(c => c.nextDate)
    .sort((a, b) => (a.nextDate ?? "").localeCompare(b.nextDate ?? ""))
    .slice(0, 6)

  function saveCourse() {
    if (!draft.name.trim()) return
    setCourses(prev => [...prev, { ...draft, id: Date.now() }])
    setAdding(false)
    setDraft({ ...EMPTY_COURSE })
  }

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1B3A4B]">Estudio</h1>
          <p className="text-sm text-gray-400 mt-0.5">Universidad · Cursos libres · Vacaciones</p>
        </div>
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-2 bg-[#1B3A4B] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#2C4A5A] transition-all"
        >
          <Plus size={15} /> Agregar curso
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-xl border border-[#E5E0D8] p-4">
          <p className="text-xs text-gray-400 mb-1">Promedio ponderado</p>
          <p className="text-2xl font-bold text-[#1B3A4B]">{ponderado.toFixed(2)}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">Universidad</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E5E0D8] p-4">
          <p className="text-xs text-gray-400 mb-1">Materias</p>
          <p className="text-2xl font-bold text-[#1B3A4B]">{uniCourses.length}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">{courses.reduce((s, c) => s + c.credits, 0)} créditos</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E5E0D8] p-4">
          <p className="text-xs text-gray-400 mb-1">Cursos libres</p>
          <p className="text-2xl font-bold text-[#C9A84C]">{freeCourses.length}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">Extra-uni</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E5E0D8] p-4">
          <p className="text-xs text-gray-400 mb-1">Con atención</p>
          <p className="text-2xl font-bold text-[#C0614A]">{courses.filter(c => c.status === "atencion").length}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">materias</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-5">
        {([["all","Todos"], ["universidad","Universidad"], ["libre","Cursos libres"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)}
            className={cn("px-4 py-1.5 rounded-full text-xs font-medium transition-all",
              filter === k ? "bg-[#1B3A4B] text-white" : "bg-white border border-[#E5E0D8] text-gray-500")}>
            {l}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-3">
          {displayed.map(c => (
            <div key={c.id} className="bg-white rounded-xl border border-[#E5E0D8] p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {c.type === "libre"
                    ? <Mic size={14} className="text-[#C9A84C]" />
                    : c.status === "atencion"
                      ? <span className="text-[#C0614A] text-xs font-bold">!</span>
                      : <CheckCircle2 size={14} className="text-[#7A9E7E]" />
                  }
                  <h3 className="font-medium text-sm text-[#1A1A1A]">{c.name}</h3>
                  {c.type === "libre" && (
                    <span className="text-[9px] font-semibold bg-[#F5EDD8] text-[#8B6914] px-1.5 py-0.5 rounded-full">Libre</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn("text-sm font-bold",
                    c.grade >= 4.0 ? "text-[#7A9E7E]" : c.grade >= 3.5 ? "text-[#1B3A4B]" : "text-[#C0614A]")}>
                    {c.grade.toFixed(1)}
                  </span>
                  {c.credits > 0 && <span className="text-xs text-gray-400">{c.credits} cr</span>}
                </div>
              </div>
              <div className="h-1.5 bg-[#F0EDE8] rounded-full overflow-hidden mb-2">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${c.progress}%`,
                    backgroundColor: c.status === "atencion" ? "#C0614A" : c.type === "libre" ? "#C9A84C" : "#7A9E7E"
                  }}
                />
              </div>
              {c.nextEvent && (
                <div className="flex items-center justify-between text-[10px] text-gray-400">
                  <span className="flex items-center gap-1"><Clock size={10} />{c.nextEvent}</span>
                  {c.nextDate && <span>{new Date(c.nextDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}</span>}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-semibold text-[#1B3A4B] mb-3">Próximas fechas</h2>
          <div className="space-y-2">
            {upcoming.map((c, i) => (
              <div key={i} className="bg-white rounded-xl border border-[#E5E0D8] p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-[#1A1A1A] leading-snug">{c.nextEvent}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
                      {c.type === "libre" ? <Mic size={9} /> : <BookOpen size={9} />}
                      {c.name}
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold text-[#1B3A4B] bg-[#E8EFF3] px-2 py-0.5 rounded-full shrink-0">
                    {c.nextDate && new Date(c.nextDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add course modal */}
      {adding && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E5E0D8] w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-[#1B3A4B]">Agregar curso</h2>
              <button onClick={() => setAdding(false)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1.5">Nombre *</label>
                <input value={draft.name} onChange={e => setDraft(p => ({ ...p, name: e.target.value }))}
                  placeholder="Ej: Oratoria & Comunicación"
                  className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Tipo</label>
                  <select value={draft.type} onChange={e => setDraft(p => ({ ...p, type: e.target.value as CourseType }))}
                    className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20">
                    <option value="universidad">🎓 Universidad</option>
                    <option value="libre">✨ Curso libre</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Créditos</label>
                  <input type="number" min="0" max="10" value={draft.credits}
                    onChange={e => setDraft(p => ({ ...p, credits: Number(e.target.value) }))}
                    className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Próximo evento</label>
                  <input value={draft.nextEvent ?? ""} onChange={e => setDraft(p => ({ ...p, nextEvent: e.target.value }))}
                    placeholder="Ej: Parcial 1"
                    className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 block mb-1.5">Fecha</label>
                  <input type="date" value={draft.nextDate ?? ""} onChange={e => setDraft(p => ({ ...p, nextDate: e.target.value }))}
                    className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
                </div>
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={() => setAdding(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#E5E0D8] text-sm text-gray-500 hover:bg-[#F9F7F4] transition-colors">
                  Cancelar
                </button>
                <button onClick={saveCourse} disabled={!draft.name.trim()}
                  className="flex-1 py-2.5 rounded-xl bg-[#1B3A4B] text-white text-sm font-semibold hover:bg-[#2C4A5A] disabled:opacity-40 transition-all">
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
