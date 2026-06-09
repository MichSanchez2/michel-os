"use client"

import { useState } from "react"
import { CheckCircle2, Circle, Flame, Plus, X, Pencil, Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Habit = {
  id: number; name: string; emoji: string; streak: number; target: number; color: string; history: boolean[]
}
type Goal = { id: number; title: string; progress: number; category: string; emoji: string }
type WorkoutDay = { day: string; done: boolean; type: string }
type ShopItem = { id: number; text: string; done: boolean; category: string }

const DAY_LABELS = ["D","L","M","X","J","V","S"]
const DAYS_ES = ["L","M","X","J","V","S","D"]

const initialHabits: Habit[] = [
  { id: 1, name: "Entrenar", emoji: "🏋️", streak: 4, target: 5, color: "#1B3A4B",
    history: [true,false,true,true,true,false,true,true,false,true,true,true,false,true,true,true,true,false,true,true,false] },
  { id: 2, name: "Meditar", emoji: "🧘", streak: 1, target: 7, color: "#7A9E7E",
    history: [true,true,false,false,true,true,false,true,false,false,true,false,false,true,false,false,true,false,false,false,true] },
  { id: 3, name: "Skin care", emoji: "✨", streak: 5, target: 7, color: "#C9A84C",
    history: [true,true,true,false,true,true,true,true,false,true,true,true,true,false,true,true,true,true,true,false,true] },
  { id: 4, name: "Tomar agua 2L", emoji: "💧", streak: 3, target: 7, color: "#4A90D9",
    history: [false,true,true,true,false,true,false,true,true,false,true,false,true,true,true,false,false,true,true,true,false] },
]

const initialGoals: Goal[] = [
  { id: 1, title: "Llegar a 10k seguidores en TikTok", progress: 68, category: "Contenido", emoji: "📱" },
  { id: 2, title: "Completar semestre con promedio 4.0+", progress: 82, category: "Universidad", emoji: "🎓" },
  { id: 3, title: "Ahorrar para viaje a finales de año", progress: 40, category: "Personal", emoji: "✈️" },
  { id: 4, title: "Correr 5K sin parar", progress: 55, category: "Fitness", emoji: "🏃" },
]

const initialWorkouts: WorkoutDay[] = [
  { day: "L", done: true,  type: "Piernas" },
  { day: "M", done: true,  type: "Espalda" },
  { day: "X", done: false, type: "Pecho" },
  { day: "J", done: false, type: "Hombros" },
  { day: "V", done: false, type: "Cardio" },
  { day: "S", done: false, type: "" },
  { day: "D", done: false, type: "Descanso" },
]

const initialShopping: ShopItem[] = [
  { id: 1, text: "Proteína whey", done: false, category: "Gym" },
  { id: 2, text: "Creatina", done: false, category: "Gym" },
  { id: 3, text: "Cuaderno nuevo", done: true, category: "Uni" },
  { id: 4, text: "Cable USB-C largo", done: false, category: "Tech" },
]

/* ─── HabitGrid ─────────────────────────────────────────────────────────── */
function HabitGrid({ history, todayDone, color, onToggleDay, onToggleToday }: {
  history: boolean[]; todayDone: boolean; color: string
  onToggleDay: (i: number) => void; onToggleToday: () => void
}) {
  const today = new Date()
  let lastMonth = -1
  const allDays = history.map((done, i) => {
    const d = new Date(today); d.setDate(today.getDate() - (history.length - i))
    return { done, dayLabel: DAY_LABELS[d.getDay()], dateNum: d.getDate(), month: d.getMonth(), isToday: false, index: i }
  }).concat([{ done: todayDone, dayLabel: DAY_LABELS[today.getDay()], dateNum: today.getDate(), month: today.getMonth(), isToday: true, index: -1 }])

  return (
    <div className="mt-2 flex gap-1 flex-wrap">
      {allDays.map((d, i) => {
        const showMonth = d.month !== lastMonth
        if (showMonth) lastMonth = d.month
        const monthName = new Date(new Date().getFullYear(), d.month).toLocaleDateString("es-CO", { month: "short" })
        return (
          <div key={i} className="flex flex-col items-center gap-0.5">
            <span className="font-mono text-[7px] text-[#C9A84C] leading-none h-3 font-semibold">{showMonth ? monthName : ""}</span>
            <button onClick={() => d.isToday ? onToggleToday() : onToggleDay(d.index)} className="flex flex-col items-center gap-0.5 group focus:outline-none" title={d.isToday ? "Hoy" : `${d.dayLabel} ${d.dateNum}`}>
              <span className="font-mono text-[8px] text-gray-400 group-hover:text-gray-600 leading-none">{d.dayLabel}</span>
              <div className="w-4 h-4 rounded-sm transition-all group-hover:scale-110" style={{ backgroundColor: d.done ? color : "#EDE9E3", outline: d.isToday ? `2px solid ${color}` : "none", outlineOffset: "1px" }} />
              <span className="font-mono text-[7px] text-gray-300 leading-none">{d.dateNum}</span>
            </button>
          </div>
        )
      })}
    </div>
  )
}

/* ─── Page ──────────────────────────────────────────────────────────────── */
export default function PersonalPage() {
  const [habits, setHabits] = useState(initialHabits)
  const [todayDone, setTodayDone] = useState<Set<number>>(new Set([1, 3, 4]))
  const [goals, setGoals] = useState(initialGoals)
  const [workouts, setWorkouts] = useState(initialWorkouts)
  const [shopping, setShopping] = useState(initialShopping)

  // modals / forms
  const [addingGoal, setAddingGoal] = useState(false)
  const [goalDraft, setGoalDraft] = useState({ title: "", progress: 0, category: "", emoji: "🎯" })
  const [addingShop, setAddingShop] = useState(false)
  const [shopDraft, setShopDraft] = useState({ text: "", category: "" })
  const [editingWorkout, setEditingWorkout] = useState<number | null>(null)
  const [addingHabit, setAddingHabit] = useState(false)
  const [habitDraft, setHabitDraft] = useState({ name: "", emoji: "⭐", color: "#1B3A4B", target: 7 })

  const toggleHabit = (id: number) => setTodayDone(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })

  const toggleHistoryDay = (habitId: number, dayIndex: number) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== habitId) return h
      const newHistory = [...h.history]; newHistory[dayIndex] = !newHistory[dayIndex]
      const streak = [...newHistory].reverse().findIndex(d => !d)
      return { ...h, history: newHistory, streak: streak === -1 ? newHistory.length : streak }
    }))
  }

  const doneCount = todayDone.size

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[#1B3A4B]">Vida Personal</h1>
        <p className="text-sm text-gray-400 mt-0.5">Tu espacio sin presión</p>
      </div>

      <div className="space-y-6">

        {/* ── Hábitos ──────────────────────────────────────────────────── */}
        <section className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#F0EDE8]">
            <div className="flex items-center gap-2">
              <Flame size={15} className="text-[#C0614A]" />
              <span className="font-semibold text-[#1B3A4B]">Hábitos</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400"><span className="font-bold text-[#1B3A4B]">{doneCount}</span>/{habits.length} hoy</span>
              <div className="w-20 h-1.5 bg-[#F0EDE8] rounded-full overflow-hidden">
                <div className="h-full bg-[#1B3A4B] rounded-full transition-all duration-500" style={{ width: `${(doneCount / habits.length) * 100}%` }} />
              </div>
              <button onClick={() => setAddingHabit(true)} className="w-6 h-6 rounded-lg bg-[#E8EFF3] flex items-center justify-center hover:bg-[#1B3A4B] hover:text-white transition-all text-[#1B3A4B]">
                <Plus size={13} />
              </button>
            </div>
          </div>

          <div className="divide-y divide-[#F9F7F4]">
            {habits.map(h => {
              const done = todayDone.has(h.id)
              return (
                <div key={h.id} className="px-5 py-4 flex items-center gap-4">
                  <button onClick={() => toggleHabit(h.id)} className="shrink-0 transition-transform active:scale-90">
                    {done ? <CheckCircle2 size={22} style={{ color: h.color }} /> : <Circle size={22} className="text-gray-200 hover:text-gray-400 transition-colors" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base">{h.emoji}</span>
                      <span className={cn("text-sm font-medium", done ? "text-[#1A1A1A]" : "text-gray-500")}>{h.name}</span>
                    </div>
                    <HabitGrid history={h.history} todayDone={done} color={h.color} onToggleDay={i => toggleHistoryDay(h.id, i)} onToggleToday={() => toggleHabit(h.id)} />
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="flex items-center gap-1 justify-end">
                      <Flame size={12} className={h.streak >= 3 ? "text-[#C0614A]" : "text-gray-300"} />
                      <span className="font-bold text-sm">{h.streak}</span>
                    </div>
                    <p className="text-[10px] text-gray-400">{Math.round((h.streak/h.target)*100)}%</p>
                  </div>
                  <button onClick={() => setHabits(prev => prev.filter(x => x.id !== h.id))} className="shrink-0 text-gray-200 hover:text-[#C0614A] transition-colors">
                    <X size={14} />
                  </button>
                </div>
              )
            })}
          </div>
        </section>

        {/* ── Semana de entreno ────────────────────────────────────────── */}
        <section className="bg-white rounded-2xl border border-[#E5E0D8] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1B3A4B]">Semana de entreno</h2>
            <span className="text-xs text-gray-400">Click para editar</span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {workouts.map((w, i) => (
              <div key={w.day} className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-[9px] uppercase text-gray-400">{w.day}</span>
                <button
                  onClick={() => setWorkouts(prev => prev.map((x, j) => j === i ? { ...x, done: !x.done } : x))}
                  className={cn("w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold border-2 transition-all",
                    w.done ? "bg-[#1B3A4B] border-[#1B3A4B] text-white" : "bg-transparent border-[#E5E0D8] text-gray-300 hover:border-[#1B3A4B]/40")}
                >
                  {w.done ? "✓" : "·"}
                </button>
                {editingWorkout === i ? (
                  <input
                    autoFocus
                    value={w.type}
                    onChange={e => setWorkouts(prev => prev.map((x, j) => j === i ? { ...x, type: e.target.value } : x))}
                    onBlur={() => setEditingWorkout(null)}
                    onKeyDown={e => e.key === "Enter" && setEditingWorkout(null)}
                    className="w-full text-center text-[9px] border-b border-[#1B3A4B] outline-none bg-transparent"
                  />
                ) : (
                  <button onClick={() => setEditingWorkout(i)} className="text-[9px] text-gray-400 text-center leading-tight hover:text-[#1B3A4B] transition-colors min-h-[18px]">
                    {w.type || <span className="text-gray-200">+</span>}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── Metas ────────────────────────────────────────────────────── */}
        <section className="bg-white rounded-2xl border border-[#E5E0D8] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1B3A4B]">Metas</h2>
            <button onClick={() => setAddingGoal(true)} className="flex items-center gap-1 text-xs font-medium text-[#1B3A4B] bg-[#E8EFF3] px-2.5 py-1.5 rounded-lg hover:bg-[#1B3A4B] hover:text-white transition-all">
              <Plus size={12} /> Agregar
            </button>
          </div>
          <div className="space-y-4">
            {goals.map(g => (
              <div key={g.id} className="group">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-sm shrink-0">{g.emoji}</span>
                    <p className="text-xs font-medium text-[#1A1A1A] truncate">{g.title}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <input
                      type="number" min="0" max="100" value={g.progress}
                      onChange={e => setGoals(prev => prev.map(x => x.id === g.id ? { ...x, progress: Math.min(100, Number(e.target.value)) } : x))}
                      className="w-12 text-xs font-bold text-[#1B3A4B] text-right bg-transparent focus:outline-none focus:border-b border-[#1B3A4B]"
                    />
                    <span className="text-xs text-gray-400">%</span>
                    <button onClick={() => setGoals(prev => prev.filter(x => x.id !== g.id))} className="opacity-0 group-hover:opacity-100 text-gray-200 hover:text-[#C0614A] transition-all">
                      <X size={13} />
                    </button>
                  </div>
                </div>
                <div className="h-1.5 bg-[#F0EDE8] rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${g.progress}%`, backgroundColor: g.progress >= 75 ? "#7A9E7E" : g.progress >= 50 ? "#C9A84C" : "#C0614A" }} />
                </div>
                <p className="text-[10px] text-gray-400 mt-0.5">{g.category}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Lista de compras ─────────────────────────────────────────── */}
        <section className="bg-white rounded-2xl border border-[#E5E0D8] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1B3A4B]">Lista de compras</h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">{shopping.filter(s => !s.done).length} pendientes</span>
              <button onClick={() => setAddingShop(true)} className="flex items-center gap-1 text-xs font-medium text-[#1B3A4B] bg-[#E8EFF3] px-2.5 py-1.5 rounded-lg hover:bg-[#1B3A4B] hover:text-white transition-all">
                <Plus size={12} /> Agregar
              </button>
            </div>
          </div>
          {addingShop && (
            <div className="flex gap-2 mb-3">
              <input autoFocus value={shopDraft.text} onChange={e => setShopDraft(p => ({ ...p, text: e.target.value }))}
                onKeyDown={e => { if (e.key === "Enter" && shopDraft.text.trim()) { setShopping(prev => [...prev, { id: Date.now(), text: shopDraft.text, done: false, category: shopDraft.category || "General" }]); setShopDraft({ text: "", category: "" }); setAddingShop(false) } if (e.key === "Escape") setAddingShop(false) }}
                placeholder="¿Qué necesitas?"
                className="flex-1 bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
              <input value={shopDraft.category} onChange={e => setShopDraft(p => ({ ...p, category: e.target.value }))}
                placeholder="Categoría"
                className="w-24 bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
              <button onClick={() => { if (shopDraft.text.trim()) { setShopping(prev => [...prev, { id: Date.now(), text: shopDraft.text, done: false, category: shopDraft.category || "General" }]); setShopDraft({ text: "", category: "" }); setAddingShop(false) } }} className="px-3 py-2 bg-[#1B3A4B] text-white rounded-xl text-sm">✓</button>
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {shopping.map(item => (
              <div key={item.id} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-[#F9F7F4] group transition-colors", item.done && "opacity-40")}
                onClick={() => setShopping(prev => prev.map(s => s.id === item.id ? { ...s, done: !s.done } : s))}>
                {item.done ? <CheckCircle2 size={16} className="text-[#7A9E7E] shrink-0" /> : <Circle size={16} className="text-gray-200 shrink-0" />}
                <span className={cn("text-sm text-[#1A1A1A] flex-1", item.done && "line-through")}>{item.text}</span>
                <span className="text-[10px] text-gray-400 bg-[#F0EDE8] px-2 py-0.5 rounded-full">{item.category}</span>
                <button onClick={e => { e.stopPropagation(); setShopping(prev => prev.filter(s => s.id !== item.id)) }} className="opacity-0 group-hover:opacity-100 text-gray-200 hover:text-[#C0614A] transition-all shrink-0"><X size={12} /></button>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* ── Modals ────────────────────────────────────────────────────── */}
      {addingGoal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E5E0D8] w-full max-w-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[#1B3A4B]">Nueva meta</h2>
              <button onClick={() => setAddingGoal(false)}><X size={18} className="text-gray-400" /></button>
            </div>
            <div className="space-y-3">
              <div className="flex gap-2">
                <input value={goalDraft.emoji} onChange={e => setGoalDraft(p => ({ ...p, emoji: e.target.value }))} className="w-12 text-center text-xl bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl py-2 focus:outline-none" />
                <input value={goalDraft.title} onChange={e => setGoalDraft(p => ({ ...p, title: e.target.value }))} placeholder="¿Cuál es tu meta?" className="flex-1 bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs text-gray-400 block mb-1">Categoría</label>
                  <input value={goalDraft.category} onChange={e => setGoalDraft(p => ({ ...p, category: e.target.value }))} placeholder="Fitness, Contenido..." className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
                </div>
                <div className="w-24">
                  <label className="text-xs text-gray-400 block mb-1">Progreso %</label>
                  <input type="number" min="0" max="100" value={goalDraft.progress} onChange={e => setGoalDraft(p => ({ ...p, progress: Number(e.target.value) }))} className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
                </div>
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={() => setAddingGoal(false)} className="flex-1 py-2.5 rounded-xl border border-[#E5E0D8] text-sm text-gray-500">Cancelar</button>
                <button onClick={() => { if (goalDraft.title.trim()) { setGoals(prev => [...prev, { id: Date.now(), ...goalDraft }]); setGoalDraft({ title: "", progress: 0, category: "", emoji: "🎯" }); setAddingGoal(false) } }} disabled={!goalDraft.title.trim()} className="flex-1 py-2.5 rounded-xl bg-[#1B3A4B] text-white text-sm font-semibold disabled:opacity-40">Guardar</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {addingHabit && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E5E0D8] w-full max-w-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[#1B3A4B]">Nuevo hábito</h2>
              <button onClick={() => setAddingHabit(false)}><X size={18} className="text-gray-400" /></button>
            </div>
            <div className="space-y-3">
              <div className="flex gap-2">
                <input value={habitDraft.emoji} onChange={e => setHabitDraft(p => ({ ...p, emoji: e.target.value }))} className="w-12 text-center text-xl bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl py-2 focus:outline-none" />
                <input value={habitDraft.name} onChange={e => setHabitDraft(p => ({ ...p, name: e.target.value }))} placeholder="Nombre del hábito" className="flex-1 bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
              </div>
              <div className="flex gap-3 items-center">
                <div className="flex-1">
                  <label className="text-xs text-gray-400 block mb-1">Color</label>
                  <input type="color" value={habitDraft.color} onChange={e => setHabitDraft(p => ({ ...p, color: e.target.value }))} className="w-full h-9 rounded-xl border border-[#E5E0D8] cursor-pointer" />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-400 block mb-1">Meta semanal (días)</label>
                  <input type="number" min="1" max="7" value={habitDraft.target} onChange={e => setHabitDraft(p => ({ ...p, target: Number(e.target.value) }))} className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
                </div>
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={() => setAddingHabit(false)} className="flex-1 py-2.5 rounded-xl border border-[#E5E0D8] text-sm text-gray-500">Cancelar</button>
                <button onClick={() => { if (habitDraft.name.trim()) { setHabits(prev => [...prev, { id: Date.now(), ...habitDraft, streak: 0, history: Array(21).fill(false) }]); setHabitDraft({ name: "", emoji: "⭐", color: "#1B3A4B", target: 7 }); setAddingHabit(false) } }} disabled={!habitDraft.name.trim()} className="flex-1 py-2.5 rounded-xl bg-[#1B3A4B] text-white text-sm font-semibold disabled:opacity-40">Agregar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
