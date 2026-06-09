"use client"

import { useState } from "react"
import { Plus, ChevronRight, CheckCircle2, Circle, Clock, Users, Calendar, ArrowRight, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

type MeetingArea = "turismo" | "infraestructura" | "personal"
type Agreement = { id: string; text: string; converted: boolean; person?: string; dueDate?: string; taskDueDate?: string }
type Meeting = {
  id: string
  title: string
  area: MeetingArea
  date: string
  attendees: string
  notes: string
  agreements: Agreement[]
  createdAt: string
}

const mockMeetings: Meeting[] = [
  {
    id: "m1",
    title: "Reunión técnica — Diagnóstico vial",
    area: "infraestructura",
    date: "2026-06-05",
    attendees: "Secretaría Infraestructura, Michel, Ing. Ramírez",
    notes: "Se revisó el estado de la vía principal. Hay 3 tramos críticos identificados. El presupuesto aprobado es de $800M. Se requiere levantamiento topográfico antes del 15 de junio.",
    agreements: [
      { id: "a1", text: "Michel entrega informe de diagnóstico el viernes", converted: false, person: "Michel", dueDate: "2026-06-07" },
      { id: "a2", text: "Ing. Ramírez consigue cotizaciones de topografía", converted: false, person: "Ramírez", dueDate: "2026-06-10" },
      { id: "a3", text: "Secretaría confirma cronograma de obra", converted: false, person: "Secretaría" },
    ],
    createdAt: "2026-06-05T08:00:00Z",
  },
  {
    id: "m2",
    title: "Seguimiento cliente automatización",
    area: "turismo",
    date: "2026-06-03",
    attendees: "Cliente Turismo, Michel",
    notes: "El cliente está satisfecho con las automatizaciones de reservas. Quiere ampliar a sistema de pagos en julio. Se discutió posibilidad de nuevo módulo para reportes automáticos.",
    agreements: [
      { id: "a4", text: "Enviar cotización módulo de pagos", converted: true, person: "Michel", dueDate: "2026-06-05" },
      { id: "a5", text: "Preparar demo de reportes automáticos", converted: false, person: "Michel", dueDate: "2026-06-12" },
    ],
    createdAt: "2026-06-03T14:30:00Z",
  },
]

const areaStyles: Record<MeetingArea, { bg: string; text: string; label: string; emoji: string }> = {
  turismo:        { bg: "bg-blue-100",  text: "text-blue-800",  label: "Turismo & Auto.", emoji: "✈️" },
  infraestructura:{ bg: "bg-amber-100", text: "text-amber-800", label: "Infraestructura", emoji: "🏗️" },
  personal:       { bg: "bg-rose-100",  text: "text-rose-800",  label: "Personal",        emoji: "💚" },
}

const NEW_MEETING_TEMPLATE: Omit<Meeting, "id" | "createdAt"> = {
  title: "",
  area: "infraestructura",
  date: new Date().toISOString().split("T")[0],
  attendees: "",
  notes: "",
  agreements: [],
}

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<Meeting[]>(mockMeetings)
  const [selected, setSelected] = useState<string | null>("m1")
  const [creating, setCreating] = useState(false)
  const [draft, setDraft] = useState({ ...NEW_MEETING_TEMPLATE })
  const [newAgreement, setNewAgreement] = useState("")
  const [filter, setFilter] = useState<MeetingArea | "all">("all")
  const [convertingId, setConvertingId] = useState<string | null>(null)
  const [taskDate, setTaskDate] = useState("")

  const displayed = meetings.filter(m => filter === "all" || m.area === filter)
  const activeMeeting = meetings.find(m => m.id === selected)

  function addAgreement() {
    if (!newAgreement.trim() || !selected) return
    setMeetings(prev => prev.map(m => m.id === selected
      ? { ...m, agreements: [...m.agreements, { id: `a${Date.now()}`, text: newAgreement, converted: false }] }
      : m
    ))
    setNewAgreement("")
  }

  function convertToTask(meetingId: string, agId: string, dueDate: string) {
    setMeetings(prev => prev.map(m => m.id === meetingId
      ? { ...m, agreements: m.agreements.map(a => a.id === agId ? { ...a, converted: true, taskDueDate: dueDate || undefined } : a) }
      : m
    ))
    setConvertingId(null)
    setTaskDate("")
  }

  const allPendingTasks = meetings.flatMap(m =>
    m.agreements
      .filter(a => a.converted)
      .map(a => ({ ...a, meetingTitle: m.title, meetingArea: m.area }))
  )

  function saveNewMeeting() {
    if (!draft.title.trim()) return
    const newM: Meeting = {
      ...draft,
      id: `m${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    setMeetings(prev => [newM, ...prev])
    setSelected(newM.id)
    setCreating(false)
    setDraft({ ...NEW_MEETING_TEMPLATE })
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1B3A4B]">Notas de reuniones</h1>
          <p className="text-sm text-gray-400 mt-0.5">Turismo & Automatización · Secretaría e Infraestructura</p>
        </div>
        <button
          onClick={() => { setCreating(true); setSelected(null) }}
          className="flex items-center gap-2 bg-[#1B3A4B] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#2C4A5A] transition-all active:scale-95"
        >
          <Plus size={16} /> Nueva reunión
        </button>
      </div>

      {/* Pending tasks strip */}
      {allPendingTasks.length > 0 && (
        <div className="mb-5 bg-[#F9F7F4] border border-[#E5E0D8] rounded-2xl p-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3 flex items-center gap-2">
            <CheckCircle2 size={13} className="text-[#7A9E7E]" />
            Tareas pendientes de reuniones
            <span className="ml-auto font-normal normal-case text-[#C0614A]">{allPendingTasks.length} total</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {allPendingTasks.map(t => (
              <div key={t.id} className="flex items-center gap-2 bg-white border border-[#E5E0D8] rounded-xl px-3 py-2">
                <Circle size={12} className="text-gray-300 shrink-0" />
                <span className="text-xs text-[#1A1A1A] font-medium">{t.text}</span>
                {t.taskDueDate && (
                  <span className="flex items-center gap-1 text-[10px] text-[#C0614A] font-semibold ml-1">
                    <Clock size={9} />
                    {new Date(t.taskDueDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
                  </span>
                )}
                {t.person && (
                  <span className="text-[10px] text-gray-400 flex items-center gap-0.5 ml-1">
                    <Users size={9} />{t.person}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Left: list */}
        <div className="lg:col-span-2 space-y-3">
          {/* Area filter */}
          <div className="flex gap-2">
            {([["all","Todas"], ["turismo","✈️ Turismo"], ["infraestructura","🏗️ Infra"], ["personal","💚 Personal"]] as const).map(([f, l]) => (
              <button key={f} onClick={() => setFilter(f)}
                className={cn(
                  "flex-1 py-1.5 rounded-lg text-xs font-medium transition-all",
                  filter === f ? "bg-[#1B3A4B] text-white" : "bg-white border border-[#E5E0D8] text-gray-500"
                )}>
                {l}
              </button>
            ))}
          </div>

          {displayed.map(m => (
            <button key={m.id} onClick={() => { setSelected(m.id); setCreating(false) }}
              className={cn(
                "w-full text-left bg-white rounded-xl border p-4 transition-all hover:shadow-sm",
                selected === m.id ? "border-[#1B3A4B] shadow-sm" : "border-[#E5E0D8]"
              )}>
              <div className="flex items-start gap-2 mb-2">
                <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0", areaStyles[m.area].bg, areaStyles[m.area].text)}>
                  {areaStyles[m.area].emoji} {areaStyles[m.area].label}
                </span>
              </div>
              <p className="font-medium text-sm text-[#1A1A1A] leading-snug mb-1">{m.title}</p>
              <div className="flex items-center gap-3 text-[10px] text-gray-400">
                <span className="flex items-center gap-1"><Calendar size={9} />{new Date(m.date).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}</span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={9} />
                  {m.agreements.filter(a => a.converted).length}/{m.agreements.length} convertidos
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Right: detail or new form */}
        <div className="lg:col-span-3">
          {creating && (
            <NewMeetingForm
              draft={draft}
              onChange={setDraft}
              onSave={saveNewMeeting}
              onCancel={() => setCreating(false)}
            />
          )}

          {!creating && activeMeeting && (
            <MeetingDetail
              meeting={activeMeeting}
              newAgreement={newAgreement}
              onNewAgreementChange={setNewAgreement}
              onAddAgreement={addAgreement}
              onConvert={convertToTask}
              convertingId={convertingId}
              setConvertingId={setConvertingId}
              taskDate={taskDate}
              setTaskDate={setTaskDate}
            />
          )}

          {!creating && !activeMeeting && (
            <div className="h-full flex items-center justify-center bg-white rounded-2xl border border-dashed border-[#E5E0D8] min-h-[300px]">
              <div className="text-center">
                <p className="text-3xl mb-2">📋</p>
                <p className="text-sm text-gray-400">Selecciona una reunión o crea una nueva</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function MeetingDetail({ meeting: m, newAgreement, onNewAgreementChange, onAddAgreement, onConvert, convertingId, setConvertingId, taskDate, setTaskDate }: {
  meeting: Meeting
  newAgreement: string
  onNewAgreementChange: (v: string) => void
  onAddAgreement: () => void
  onConvert: (mId: string, aId: string, dueDate: string) => void
  convertingId: string | null
  setConvertingId: (id: string | null) => void
  taskDate: string
  setTaskDate: (d: string) => void
}) {
  const pending = m.agreements.filter(a => !a.converted)
  const converted = m.agreements.filter(a => a.converted)

  return (
    <div className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden">
      {/* Top */}
      <div className="px-5 py-4 border-b border-[#F0EDE8]">
        <div className="flex items-center gap-2 mb-2">
          <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full",
            areaStyles[m.area].bg, areaStyles[m.area].text)}>
            {areaStyles[m.area].emoji} {areaStyles[m.area].label}
          </span>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Calendar size={11} />
            {new Date(m.date).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" })}
          </span>
        </div>
        <h2 className="font-semibold text-[#1B3A4B] text-lg">{m.title}</h2>
        <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
          <Users size={11} /> {m.attendees}
        </p>
      </div>

      {/* Notes */}
      <div className="px-5 py-4 border-b border-[#F0EDE8]">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Notas</p>
        <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{m.notes}</p>
      </div>

      {/* Agreements */}
      <div className="px-5 py-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
          Acuerdos y compromisos
          <span className="ml-2 text-[#C0614A] normal-case font-normal">
            {pending.length} pendientes
          </span>
        </p>

        <div className="space-y-2 mb-4">
          {pending.map(a => (
            <div key={a.id} className="flex items-start gap-3 bg-[#F9F7F4] rounded-xl px-4 py-3">
              <Circle size={16} className="text-gray-300 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#1A1A1A] leading-snug">{a.text}</p>
                <div className="flex items-center gap-3 mt-1 text-[10px] text-gray-400">
                  {a.person && <span className="flex items-center gap-1"><Users size={9} />{a.person}</span>}
                  {a.dueDate && <span className="flex items-center gap-1"><Clock size={9} />{new Date(a.dueDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}</span>}
                </div>
              </div>
              {convertingId === a.id ? (
                <div className="shrink-0 flex items-center gap-2">
                  <input
                    type="date"
                    value={taskDate}
                    onChange={e => setTaskDate(e.target.value)}
                    className="text-[11px] border border-[#E5E0D8] rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20 w-32"
                  />
                  <button
                    onClick={() => onConvert(m.id, a.id, taskDate)}
                    className="text-[10px] font-semibold bg-[#1B3A4B] text-white px-2.5 py-1.5 rounded-lg hover:bg-[#2C4A5A] transition-all"
                  >
                    ✓ Listo
                  </button>
                  <button
                    onClick={() => setConvertingId(null)}
                    className="text-[10px] text-gray-400 hover:text-gray-600 px-1"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setConvertingId(a.id); setTaskDate(a.dueDate ?? "") }}
                  className="shrink-0 flex items-center gap-1 text-[10px] font-semibold text-[#1B3A4B] bg-[#E8EFF3] px-2.5 py-1.5 rounded-lg hover:bg-[#1B3A4B] hover:text-white transition-all"
                >
                  <ArrowRight size={10} /> Convertir en tarea
                </button>
              )}
            </div>
          ))}

          {converted.length > 0 && (
            <div className="space-y-1.5 opacity-50">
              {converted.map(a => (
                <div key={a.id} className="flex items-center gap-3 px-4 py-2.5">
                  <CheckCircle2 size={16} className="text-[#7A9E7E] shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-500 line-through">{a.text}</p>
                    {a.taskDueDate && (
                      <span className="text-[10px] text-[#C0614A] flex items-center gap-1 mt-0.5">
                        <Clock size={9} />
                        {new Date(a.taskDueDate).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
                      </span>
                    )}
                  </div>
                  <span className="ml-auto text-[10px] text-[#7A9E7E] font-medium shrink-0">→ En tareas</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add agreement */}
        <div className="flex gap-2">
          <input
            value={newAgreement}
            onChange={e => onNewAgreementChange(e.target.value)}
            onKeyDown={e => e.key === "Enter" && onAddAgreement()}
            placeholder="Agregar acuerdo o compromiso..."
            className="flex-1 bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20"
          />
          <button
            onClick={onAddAgreement}
            disabled={!newAgreement.trim()}
            className="px-4 py-2 bg-[#1B3A4B] text-white rounded-xl text-sm font-medium hover:bg-[#2C4A5A] disabled:opacity-40 transition-all"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

function NewMeetingForm({ draft, onChange, onSave, onCancel }: {
  draft: Omit<Meeting, "id" | "createdAt">
  onChange: (d: Omit<Meeting, "id" | "createdAt">) => void
  onSave: () => void
  onCancel: () => void
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden">
      <div className="px-5 py-4 border-b border-[#F0EDE8]">
        <h2 className="font-semibold text-[#1B3A4B]">Nueva reunión</h2>
      </div>
      <div className="px-5 py-4 space-y-4">
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">Título *</label>
          <input value={draft.title} onChange={e => onChange({ ...draft, title: e.target.value })}
            placeholder="Ej: Reunión seguimiento cliente turismo"
            className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Área</label>
            <select value={draft.area} onChange={e => onChange({ ...draft, area: e.target.value as MeetingArea })}
              className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20">
              <option value="infraestructura">🏗️ Infraestructura</option>
              <option value="turismo">✈️ Turismo & Auto.</option>
              <option value="personal">💚 Personal</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1.5 block">Fecha</label>
            <input type="date" value={draft.date} onChange={e => onChange({ ...draft, date: e.target.value })}
              className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
          </div>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">Asistentes</label>
          <input value={draft.attendees} onChange={e => onChange({ ...draft, attendees: e.target.value })}
            placeholder="Ej: Michel, Cliente, Ing. López"
            className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">Notas</label>
          <textarea value={draft.notes} onChange={e => onChange({ ...draft, notes: e.target.value })}
            placeholder="Resumen de lo discutido..."
            rows={4}
            className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-2.5 rounded-xl border border-[#E5E0D8] text-sm font-medium text-gray-500 hover:bg-[#F0EDE8] transition-colors">
            Cancelar
          </button>
          <button onClick={onSave} disabled={!draft.title.trim()}
            className="flex-1 py-2.5 rounded-xl bg-[#1B3A4B] text-white text-sm font-semibold hover:bg-[#2C4A5A] disabled:opacity-40 transition-all">
            Guardar reunión
          </button>
        </div>
      </div>
    </div>
  )
}
