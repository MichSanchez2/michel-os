"use client"

import { useState, useEffect } from "react"
import { useSession, signIn, signOut } from "next-auth/react"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, RefreshCw, LogIn, LogOut, Calendar } from "lucide-react"

type GCalEvent = {
  id: string
  summary: string
  start: { dateTime?: string; date?: string }
  end: { dateTime?: string; date?: string }
  colorId?: string
}

const GCAL_COLORS: Record<string, string> = {
  "1": "#7986CB", "2": "#33B679", "3": "#8E24AA", "4": "#E67C73",
  "5": "#F6BF26", "6": "#F4511E", "7": "#039BE5", "8": "#616161",
  "9": "#3F51B5", "10": "#0B8043", "11": "#D50000",
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function eventTime(e: GCalEvent) {
  if (e.start.dateTime) return new Date(e.start.dateTime).toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })
  return "Todo el día"
}

function eventDay(e: GCalEvent): string {
  const raw = e.start.dateTime ?? e.start.date ?? ""
  return raw.slice(0, 10)
}

export default function CalendarPage() {
  const { data: session, status } = useSession()
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())
  const [events, setEvents] = useState<GCalEvent[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedDay, setSelectedDay] = useState<number>(now.getDate())

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = getDaysInMonth(year, month)
  const todayNum = now.getDate()
  const isCurrentMonth = now.getMonth() === month && now.getFullYear() === year

  const monthName = new Date(year, month, 1).toLocaleDateString("es-CO", { month: "long", year: "numeric" })

  function prevMonth() { if (month === 0) { setYear(y => y - 1); setMonth(11) } else setMonth(m => m - 1) }
  function nextMonth() { if (month === 11) { setYear(y => y + 1); setMonth(0) } else setMonth(m => m + 1) }

  async function fetchEvents() {
    if (!session) return
    setLoading(true)
    try {
      const res = await fetch("/api/calendar")
      const data = await res.json()
      setEvents(data.items ?? [])
    } catch { /* ignore */ }
    setLoading(false)
  }

  useEffect(() => {
    if (session) fetchEvents()
  }, [session, month, year])

  const days = Array.from({ length: 42 }, (_, i) => {
    const day = i - firstDay + 1
    return day >= 1 && day <= daysInMonth ? day : null
  })

  const selectedDateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(selectedDay).padStart(2, "0")}`
  const selectedEvents = events.filter(e => eventDay(e) === selectedDateStr)
    .sort((a, b) => (a.start.dateTime ?? "").localeCompare(b.start.dateTime ?? ""))

  // Dots per day
  const eventsByDay: Record<number, GCalEvent[]> = {}
  events.forEach(e => {
    const d = new Date(e.start.dateTime ?? e.start.date ?? "")
    if (d.getMonth() === month && d.getFullYear() === year) {
      const day = d.getDate()
      if (!eventsByDay[day]) eventsByDay[day] = []
      eventsByDay[day].push(e)
    }
  })

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1B3A4B]">Calendario</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {session ? `Conectado como ${session.user?.email}` : "Conecta Google Calendar para ver tus eventos"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {session ? (
            <>
              <button onClick={fetchEvents} disabled={loading}
                className="flex items-center gap-1.5 text-xs font-medium text-[#1B3A4B] bg-[#E8EFF3] px-3 py-2 rounded-xl hover:bg-[#1B3A4B] hover:text-white transition-all disabled:opacity-40">
                <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Sincronizar
              </button>
              <button onClick={() => signOut()}
                className="flex items-center gap-1.5 text-xs font-medium text-gray-500 border border-[#E5E0D8] px-3 py-2 rounded-xl hover:bg-[#F0EDE8] transition-all">
                <LogOut size={13} /> Desconectar
              </button>
            </>
          ) : (
            <button onClick={() => signIn("google")}
              className="flex items-center gap-2 bg-[#1B3A4B] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-[#2C4A5A] transition-all">
              <LogIn size={15} /> Conectar Google Calendar
            </button>
          )}
        </div>
      </div>

      {/* Not connected state */}
      {!session && status !== "loading" && (
        <div className="bg-white rounded-2xl border border-[#E5E0D8] p-12 text-center mb-6">
          <Calendar size={40} className="text-[#E5E0D8] mx-auto mb-4" />
          <h3 className="font-semibold text-[#1B3A4B] mb-2">Conecta tu Google Calendar</h3>
          <p className="text-sm text-gray-400 mb-6 max-w-xs mx-auto">
            Ve todos tus eventos reales de Google Calendar directamente aquí.
          </p>
          <button onClick={() => signIn("google")}
            className="inline-flex items-center gap-2 bg-[#1B3A4B] text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-[#2C4A5A] transition-all">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#fff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#fff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#fff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Conectar con Google
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar grid */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E5E0D8] p-5">
          <div className="flex items-center justify-between mb-5">
            <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-[#F0EDE8] transition-colors">
              <ChevronLeft size={18} className="text-[#1B3A4B]" />
            </button>
            <h2 className="font-semibold text-[#1B3A4B] capitalize">{monthName}</h2>
            <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-[#F0EDE8] transition-colors">
              <ChevronRight size={18} className="text-[#1B3A4B]" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"].map(d => (
              <div key={d} className="text-center text-[10px] font-semibold text-gray-400 uppercase py-1">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, i) => {
              const dayEvents = day ? (eventsByDay[day] ?? []) : []
              const isToday = day === todayNum && isCurrentMonth
              const isSelected = day === selectedDay
              return (
                <div key={i} onClick={() => day && setSelectedDay(day)}
                  className={cn(
                    "aspect-square flex flex-col items-center justify-start pt-1.5 rounded-xl text-sm transition-all cursor-pointer relative",
                    !day && "invisible pointer-events-none",
                    day && !isToday && !isSelected && "hover:bg-[#F0EDE8]",
                    isToday && !isSelected && "bg-[#1B3A4B] text-white",
                    isSelected && !isToday && "bg-[#E8EFF3] text-[#1B3A4B] font-semibold",
                    isSelected && isToday && "bg-[#1B3A4B] text-white ring-2 ring-[#C9A84C] ring-offset-1",
                  )}>
                  <span className="text-xs font-medium leading-none">{day}</span>
                  {dayEvents.length > 0 && (
                    <div className="flex gap-0.5 mt-1 flex-wrap justify-center">
                      {dayEvents.slice(0, 3).map((e, j) => (
                        <div key={j} className="w-1 h-1 rounded-full"
                          style={{ backgroundColor: GCAL_COLORS[e.colorId ?? "7"] ?? "#039BE5" }} />
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Day detail */}
        <div>
          <h2 className="font-semibold text-[#1B3A4B] mb-3">
            {new Date(year, month, selectedDay).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" })}
          </h2>

          {loading && (
            <div className="text-center py-8 text-gray-400 text-sm">
              <RefreshCw size={18} className="animate-spin mx-auto mb-2" /> Cargando eventos...
            </div>
          )}

          {!loading && selectedEvents.length === 0 && (
            <div className="bg-white rounded-xl border border-dashed border-[#E5E0D8] py-8 text-center">
              <p className="text-sm text-gray-400">{session ? "Sin eventos este día" : "Conecta Google Calendar"}</p>
            </div>
          )}

          <div className="space-y-2">
            {selectedEvents.map(e => (
              <div key={e.id} className="bg-white rounded-xl border border-[#E5E0D8] px-4 py-3 hover:shadow-sm transition-all"
                style={{ borderLeftWidth: 3, borderLeftColor: GCAL_COLORS[e.colorId ?? "7"] ?? "#039BE5" }}>
                <p className="font-mono text-[10px] text-gray-400 mb-1">{eventTime(e)}</p>
                <p className="text-sm font-medium text-[#1A1A1A] leading-snug">{e.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
