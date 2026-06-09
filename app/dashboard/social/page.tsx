"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  TrendingUp, TrendingDown, Flame, Search, Plus,
  ArrowUpRight, Copy, CheckCheck, Calendar, Send,
  Zap, Eye, Heart, Bookmark, Users, BarChart3
} from "lucide-react"

// ── Types ──────────────────────────────────────────────────────────────────
type Tab = "analytics" | "hooks" | "competitors" | "scheduler" | "calendar" | "trending"

// ── Mock data ─────────────────────────────────────────────────────────────
const mockMetrics = {
  ig: {
    views7:   { value: 28400, change: +62  },
    saves7:   { value: 1240,  change: +44  },
    follows7: { value: 210,   change: +31  },
    profile7: { value: 5600,  change: +18  },
  },
  tt: {
    views7:   { value: 54200, change: +108 },
    saves7:   { value: 3100,  change: +71  },
    follows7: { value: 320,   change: +55  },
    profile7: { value: 0,     change: 0    },
  },
}

const allPosts = [
  { id: "p1", title: "Proceso metro de Bogotá", platform: "tiktok", views: 45200, likes: 3100, saves: 890, date: "2026-06-01", hook: "¿Sabes cuánto tardará realmente el metro?" },
  { id: "p2", title: "Viaducto de Bucaramanga — detrás de cámaras", platform: "tiktok", views: 22400, likes: 1800, saves: 680, date: "2026-05-25", hook: "Estuve en la obra del viaducto más grande del año" },
  { id: "p3", title: "¿Cuánto cuesta construir un puente?", platform: "tiktok", views: 18600, likes: 1400, saves: 520, date: "2026-05-29", hook: "La respuesta te va a sorprender" },
  { id: "p4", title: "Tipos de pavimento — carrusel", platform: "instagram", views: 8900, likes: 720, saves: 340, date: "2026-06-01", hook: "Por qué no todas las calles son iguales" },
  { id: "p5", title: "Mi setup de trabajo como PM", platform: "tiktok", views: 9200, likes: 610, saves: 280, date: "2026-05-27", hook: "Manejo 6 proyectos al tiempo con este sistema" },
  { id: "p6", title: "Diferencia entre hormigón y concreto", platform: "instagram", views: 4100, likes: 310, saves: 150, date: "2026-05-20", hook: "Te lo explico en 30 segundos" },
]
const median30Views = 12000
const heaters = allPosts.filter(p => p.views >= median30Views * 2).sort((a, b) => b.views - a.views)

// sparkline tiny data (mock, relative values)
const sparkIG =  [40, 55, 48, 70, 63, 82, 100]
const sparkTT =  [30, 50, 44, 68, 75, 90, 100]
const sparkSav = [35, 45, 55, 60, 70, 80, 100]
const sparkFol = [50, 55, 60, 62, 70, 85, 100]

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const w = 60, h = 24
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / range) * h
    return `${x},${y}`
  }).join(" ")
  return (
    <svg width={w} height={h} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ── Hooks data ─────────────────────────────────────────────────────────────
type HookType = "contrarian" | "claim" | "swap" | "list" | "build" | "question"
const hookTypeColors: Record<HookType, string> = {
  contrarian: "bg-red-100 text-red-700",
  claim:      "bg-orange-100 text-orange-700",
  swap:       "bg-blue-100 text-blue-700",
  list:       "bg-purple-100 text-purple-700",
  build:      "bg-teal-100 text-teal-700",
  question:   "bg-[#E8EFF3] text-[#1B3A4B]",
}
const mockHooks = [
  { id: "h1", template: '"[NÚMERO] cosas que nadie te dice sobre [TEMA]"', type: "list" as HookType, uses: 38, views: 42000, creator: "@michelsanchez", topic: "Infraestructura" },
  { id: "h2", template: '"Por qué [COSA COMÚN] es mentira"', type: "contrarian" as HookType, uses: 24, views: 28000, creator: "@referente_arq", topic: "Construcción" },
  { id: "h3", template: '"Construí [PROYECTO] en [TIEMPO]. Así fue"', type: "build" as HookType, uses: 19, views: 21000, creator: "@ingeniero_vlg", topic: "Proyectos" },
  { id: "h4", template: '"Dejé de hacer [X] y pasó esto"', type: "swap" as HookType, uses: 15, views: 17500, creator: "@michelsanchez", topic: "Productividad" },
  { id: "h5", template: '"La verdad sobre [PROCESO TÉCNICO] que nadie explica"', type: "claim" as HookType, uses: 12, views: 14200, creator: "@civilviral", topic: "Infraestructura" },
  { id: "h6", template: '"¿Sabes cuánto cuesta [PROYECTO]? La respuesta te sorprende"', type: "question" as HookType, uses: 11, views: 18600, creator: "@michelsanchez", topic: "Infraestructura" },
  { id: "h7", template: '"[NÚMERO] errores que cometen los [ROL] en [ÁREA]"', type: "list" as HookType, uses: 9, views: 11000, creator: "@arq_digital", topic: "Ingeniería" },
  { id: "h8", template: '"Nadie habla de [TENDENCIA]. Yo sí"', type: "contrarian" as HookType, uses: 7, views: 9800, creator: "@referente_arq", topic: "Tendencias" },
]

// ── Competitors ────────────────────────────────────────────────────────────
const mockCompetitors = [
  { id: "c1", handle: "@ingenieria_explica", platform: "tiktok", followers: 28400, avgViews: 35000, newHooks: 8, niche: "Infraestructura", lastCheck: "Hoy" },
  { id: "c2", handle: "@arquitectura_simple", platform: "instagram", followers: 42000, avgViews: 8000, newHooks: 3, niche: "Arquitectura", lastCheck: "Hace 2 días" },
  { id: "c3", handle: "@civilviral", platform: "tiktok", followers: 15000, avgViews: 18000, newHooks: 15, niche: "Ingeniería civil", lastCheck: "Hoy" },
  { id: "c4", handle: "@obras_colombia", platform: "instagram", followers: 9800, avgViews: 4200, newHooks: 6, niche: "Construcción", lastCheck: "Hace 1 día" },
  { id: "c5", handle: "@pm_latam", platform: "tiktok", followers: 22000, avgViews: 26000, newHooks: 12, niche: "Project management", lastCheck: "Hoy" },
]

// ── Scheduler ─────────────────────────────────────────────────────────────
const pendingReels = [
  { id: "r1", title: "Cómo se construye un puente en Colombia", hook: "¿Sabes cuánto cuesta construir un puente? La respuesta te va a sorprender", status: "ready-to-record" },
  { id: "r2", title: "Tipos de pavimento y cuándo se usa cada uno", hook: "Por qué no todas las calles son iguales (y no es por presupuesto)", status: "editing" },
  { id: "r3", title: "Viaducto de Bucaramanga — detrás de cámaras", hook: "Estuve en la obra del viaducto más grande del año", status: "recorded" },
]
const platforms = ["instagram", "tiktok", "youtube"] as const
type Platform = typeof platforms[number]
const platformEmoji: Record<Platform, string> = { instagram: "📸", tiktok: "🎵", youtube: "▶️" }

// ── Page ──────────────────────────────────────────────────────────────────
export default function SocialPage() {
  const [tab, setTab] = useState<Tab>("analytics")

  const tabs: { key: Tab; label: string; emoji: string }[] = [
    { key: "analytics",   label: "Analytics",      emoji: "📊" },
    { key: "hooks",       label: "Hook Vault",     emoji: "⚡" },
    { key: "competitors", label: "Competidores",   emoji: "🔭" },
    { key: "scheduler",   label: "Scheduler",      emoji: "📅" },
    { key: "calendar",    label: "Calendario",     emoji: "🗓️" },
    { key: "trending",    label: "What's Trending", emoji: "🔥" },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#1B3A4B]">Social Media Hub</h1>
          <p className="text-sm text-gray-400 mt-0.5">@michelsanchez.ing · 11K seguidores</p>
        </div>
        <div className="w-2 h-2 rounded-full bg-[#7A9E7E] animate-pulse" title="Activo" />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 mb-7">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "flex items-center gap-2 whitespace-nowrap px-4 py-2.5 rounded-xl text-sm font-medium transition-all shrink-0",
              tab === t.key
                ? "bg-[#1B3A4B] text-white shadow-sm"
                : "bg-white text-gray-500 border border-[#E5E0D8] hover:border-[#1B3A4B]/30"
            )}
          >
            <span>{t.emoji}</span> {t.label}
          </button>
        ))}
      </div>

      {tab === "analytics"   && <AnalyticsTab />}
      {tab === "hooks"       && <HookVaultTab />}
      {tab === "competitors" && <CompetitorsTab />}
      {tab === "scheduler"   && <SchedulerTab />}
      {tab === "calendar"    && <ContentCalendarTab />}
      {tab === "trending"    && <TrendingTab />}
    </div>
  )
}

// ── Analytics Tab ─────────────────────────────────────────────────────────
function AnalyticsTab() {
  const [period, setPeriod] = useState<"7" | "30" | "90">("7")
  const [platform, setPlatform] = useState<"ig" | "tt">("tt")

  const m = platform === "tt" ? mockMetrics.tt : mockMetrics.ig

  const statCards = [
    { label: "Vistas", value: m.views7.value, change: m.views7.change, spark: platform === "tt" ? sparkTT : sparkIG, color: "#1B3A4B" },
    { label: "Guardados", value: m.saves7.value, change: m.saves7.change, spark: sparkSav, color: "#7A9E7E" },
    { label: "Nuevos seguidores", value: m.follows7.value, change: m.follows7.change, spark: sparkFol, color: "#C9A84C" },
  ]

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex rounded-xl border border-[#E5E0D8] overflow-hidden bg-white">
          {(["tt", "ig"] as const).map(p => (
            <button key={p} onClick={() => setPlatform(p)}
              className={cn("px-4 py-2 text-sm font-medium transition-colors",
                platform === p ? "bg-[#1B3A4B] text-white" : "text-gray-500")}>
              {p === "tt" ? "🎵 TikTok" : "📸 Instagram"}
            </button>
          ))}
        </div>
        <div className="flex rounded-xl border border-[#E5E0D8] overflow-hidden bg-white">
          {(["7", "30", "90"] as const).map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={cn("px-3 py-2 text-sm font-medium transition-colors",
                period === p ? "bg-[#1B3A4B] text-white" : "text-gray-500")}>
              {p}d
            </button>
          ))}
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statCards.map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-[#E5E0D8] p-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">{s.label} · {period}d</p>
            <p className="text-2xl font-bold text-[#1B3A4B] mb-2">
              {s.value >= 1000 ? `${(s.value / 1000).toFixed(1)}K` : s.value.toLocaleString()}
            </p>
            <div className="flex items-end justify-between">
              <span className={cn("flex items-center gap-1 text-xs font-semibold",
                s.change >= 0 ? "text-[#7A9E7E]" : "text-[#C0614A]")}>
                {s.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {s.change >= 0 ? "+" : ""}{s.change}%
              </span>
              <Sparkline data={s.spark} color={s.color} />
            </div>
          </div>
        ))}
      </div>

      {/* Heaters */}
      <div className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-[#F0EDE8]">
          <Flame size={16} className="text-[#C0614A]" />
          <h2 className="font-semibold text-[#1B3A4B]">Top Heaters — últimos 30 días</h2>
          <span className="ml-auto text-[10px] text-gray-400 bg-[#F8ECE9] text-[#C0614A] font-semibold px-2 py-0.5 rounded-full">
            2× el promedio
          </span>
        </div>
        <div>
          {heaters.map((p, i) => (
            <div key={p.id} className={cn(
              "flex items-center gap-4 px-5 py-3.5",
              i < heaters.length - 1 && "border-b border-[#F9F7F4]"
            )}>
              <span className="text-lg font-bold text-gray-200 w-5 text-center shrink-0">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#1A1A1A] truncate">{p.title}</p>
                {p.hook && (
                  <p className="text-[11px] text-gray-400 italic truncate mt-0.5">"{p.hook}"</p>
                )}
              </div>
              <div className="flex items-center gap-4 shrink-0 text-right">
                <div>
                  <p className="text-sm font-bold text-[#1B3A4B]">{(p.views / 1000).toFixed(0)}K</p>
                  <p className="text-[10px] text-gray-400">vistas</p>
                </div>
                <span className="text-xs font-bold text-[#7A9E7E]">
                  +{Math.round((p.views / median30Views - 1) * 100)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All posts table */}
      <div className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#F0EDE8]">
          <h2 className="font-semibold text-[#1B3A4B]">Publicaciones recientes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#F0EDE8]">
                {["Publicación", "👁 Vistas", "♥ Likes", "🔖 Guardados", "Fecha"].map(h => (
                  <th key={h} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wide px-4 py-2.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allPosts.map((p, i) => (
                <tr key={p.id} className={cn("hover:bg-[#F9F7F4] transition-colors", i < allPosts.length - 1 && "border-b border-[#F9F7F4]")}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{p.platform === "tiktok" ? "🎵" : "📸"}</span>
                      <span className="font-medium text-[#1A1A1A] truncate max-w-[180px]">{p.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#1B3A4B]">{(p.views / 1000).toFixed(1)}K</td>
                  <td className="px-4 py-3 text-gray-600">{p.likes.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-600">{p.saves.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-400 text-xs">
                    {new Date(p.date).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// ── Hook Vault Tab ────────────────────────────────────────────────────────
function HookVaultTab() {
  const [search, setSearch] = useState("")
  const [filterType, setFilterType] = useState<HookType | "all">("all")
  const [copied, setCopied] = useState<string | null>(null)

  const types: (HookType | "all")[] = ["all", "list", "contrarian", "claim", "swap", "build", "question"]
  const typeLabels: Record<string, string> = {
    all: "Todos", list: "Lista", contrarian: "Contrario", claim: "Afirmación",
    swap: "Swap", build: "Build", question: "Pregunta"
  }

  const filtered = mockHooks.filter(h => {
    if (filterType !== "all" && h.type !== filterType) return false
    if (search && !h.template.toLowerCase().includes(search.toLowerCase()) && !h.topic.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  function copyHook(id: string, text: string) {
    navigator.clipboard.writeText(text).catch(() => {})
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{mockHooks.length} hooks guardados</p>
        <button className="flex items-center gap-1.5 text-sm font-medium text-[#1B3A4B] bg-[#E8EFF3] px-3 py-1.5 rounded-full hover:bg-[#1B3A4B] hover:text-white transition-all">
          <Plus size={14} /> Agregar hook
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar hook o tema..."
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-[#E5E0D8] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {types.map(t => (
          <button key={t} onClick={() => setFilterType(t)}
            className={cn("whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-all shrink-0",
              filterType === t ? "bg-[#1B3A4B] text-white" : "bg-white text-gray-500 border border-[#E5E0D8]")}>
            {typeLabels[t]}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {filtered.map(hook => (
          <div key={hook.id} className="group bg-white rounded-xl border border-[#E5E0D8] px-5 py-4 hover:shadow-sm transition-all">
            <div className="flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#1A1A1A] text-sm leading-relaxed mb-2">{hook.template}</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className={cn("text-[10px] font-semibold px-2 py-0.5 rounded-full", hookTypeColors[hook.type])}>
                    {typeLabels[hook.type]}
                  </span>
                  <span className="text-[10px] text-gray-400">{hook.topic}</span>
                  <span className="text-[10px] text-gray-400">Usado {hook.uses}×</span>
                  <span className="text-[10px] text-[#1B3A4B] font-semibold">
                    ~{(hook.views / 1000).toFixed(0)}K vistas prom.
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button
                  onClick={() => copyHook(hook.id, hook.template)}
                  className={cn(
                    "flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all",
                    copied === hook.id
                      ? "bg-[#EBF3EC] text-[#7A9E7E]"
                      : "bg-[#F0EDE8] text-gray-600 hover:bg-[#1B3A4B] hover:text-white"
                  )}
                >
                  {copied === hook.id ? <><CheckCheck size={12} /> Copiado</> : <><Copy size={12} /> Copiar</>}
                </button>
                <button className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#E8EFF3] text-[#1B3A4B] hover:bg-[#1B3A4B] hover:text-white transition-all">
                  <Zap size={12} /> Usar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Competitors Tab ────────────────────────────────────────────────────────
function CompetitorsTab() {
  const [savedHooks, setSavedHooks] = useState<Set<string>>(new Set())

  function saveHook(id: string) {
    setSavedHooks(prev => { const n = new Set(prev); n.add(id); return n })
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{mockCompetitors.length} creadores monitoreados</p>
        <div className="flex items-center gap-2 text-[10px] text-gray-400 bg-[#E8EFF3] px-3 py-1.5 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-[#7A9E7E]" />
          Actualizado hoy
        </div>
      </div>

      <div className="space-y-3">
        {mockCompetitors.sort((a, b) => b.followers - a.followers).map(c => (
          <div key={c.id} className="bg-white rounded-2xl border border-[#E5E0D8] p-5">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8EFF3] to-[#1B3A4B]/20 flex items-center justify-center text-[#1B3A4B] font-bold text-sm shrink-0">
                  {c.handle.charAt(1).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1A1A1A]">{c.handle}</p>
                  <p className="text-[10px] text-gray-400">{c.niche} · {c.platform === "tiktok" ? "🎵" : "📸"}</p>
                </div>
              </div>
              <div className="flex gap-4 text-right shrink-0">
                <div>
                  <p className="text-sm font-bold text-[#1B3A4B]">{(c.followers / 1000).toFixed(0)}K</p>
                  <p className="text-[10px] text-gray-400">seguidores</p>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1B3A4B]">{(c.avgViews / 1000).toFixed(0)}K</p>
                  <p className="text-[10px] text-gray-400">vistas prom.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between bg-[#F9F7F4] rounded-xl px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold text-[#C0614A] bg-[#F8ECE9] px-2 py-0.5 rounded-full">
                  {c.newHooks} hooks nuevos
                </span>
                <span className="text-[10px] text-gray-400">{c.lastCheck}</span>
              </div>
              <button
                onClick={() => saveHook(c.id)}
                className={cn(
                  "flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all",
                  savedHooks.has(c.id)
                    ? "bg-[#EBF3EC] text-[#7A9E7E] cursor-default"
                    : "bg-white border border-[#E5E0D8] text-gray-600 hover:bg-[#1B3A4B] hover:text-white hover:border-[#1B3A4B]"
                )}
              >
                {savedHooks.has(c.id) ? <><CheckCheck size={12} /> Guardado</> : <><Bookmark size={12} /> Guardar hooks</>}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Scheduler Tab ──────────────────────────────────────────────────────────
function SchedulerTab() {
  const [selectedReel, setSelectedReel] = useState(pendingReels[0].id)
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<Platform>>(new Set(["instagram", "tiktok"]))
  const [date, setDate] = useState("")
  const [time, setTime] = useState("09:00")
  const [caption, setCaption] = useState("")
  const [scheduled, setScheduled] = useState(false)

  const reel = pendingReels.find(r => r.id === selectedReel)!

  function togglePlatform(p: Platform) {
    setSelectedPlatforms(prev => {
      const n = new Set(prev)
      if (n.has(p)) n.delete(p)
      else n.add(p)
      return n
    })
  }

  function generateCaption() {
    setCaption(`${reel.hook}\n\n¿Sabías esto? Te lo explico paso a paso 👇\n\n¿Qué otro proyecto quieres que explique? 💬\n\n#ingenieria #infraestructura #colombia #construccion #ingenieracivil`)
  }

  function handleSchedule() {
    if (!date || selectedPlatforms.size === 0) return
    setScheduled(true)
    setTimeout(() => setScheduled(false), 3000)
  }

  return (
    <div className="space-y-5 max-w-2xl">
      {/* Select reel */}
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Selecciona un reel</p>
        <div className="space-y-2">
          {pendingReels.map(r => (
            <button key={r.id} onClick={() => { setSelectedReel(r.id); setCaption(""); setScheduled(false) }}
              className={cn(
                "w-full text-left rounded-xl border px-4 py-3 transition-all",
                selectedReel === r.id
                  ? "border-[#1B3A4B] bg-[#E8EFF3]"
                  : "border-[#E5E0D8] bg-white hover:border-[#1B3A4B]/30"
              )}>
              <p className="font-medium text-sm text-[#1A1A1A]">{r.title}</p>
              <p className="text-[10px] text-gray-400 italic mt-0.5">"{r.hook}"</p>
            </button>
          ))}
        </div>
      </div>

      {/* Platforms */}
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Plataformas</p>
        <div className="flex gap-2">
          {platforms.map(p => (
            <button key={p} onClick={() => togglePlatform(p)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all",
                selectedPlatforms.has(p)
                  ? "bg-[#1B3A4B] text-white border-[#1B3A4B]"
                  : "bg-white text-gray-500 border-[#E5E0D8]"
              )}>
              {platformEmoji[p]} {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Date + time */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">Fecha</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)}
            className="w-full bg-white border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 mb-1.5 block">Hora</label>
          <input type="time" value={time} onChange={e => setTime(e.target.value)}
            className="w-full bg-white border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
        </div>
      </div>

      {/* Caption */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-medium text-gray-500">Caption</label>
          <button onClick={generateCaption}
            className="flex items-center gap-1.5 text-xs font-medium text-[#C9A84C] hover:text-[#8B6914] transition-colors">
            <Zap size={12} /> Autogenerar con IA
          </button>
        </div>
        <textarea value={caption} onChange={e => setCaption(e.target.value)}
          placeholder="Escribe o genera el caption automáticamente..."
          rows={5}
          className="w-full bg-white border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20" />
        {caption && (
          <p className="text-[10px] text-gray-400 mt-1 text-right">{caption.length} caracteres</p>
        )}
      </div>

      {/* Schedule button */}
      <button
        onClick={handleSchedule}
        disabled={!date || selectedPlatforms.size === 0}
        className={cn(
          "w-full py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all",
          scheduled
            ? "bg-[#7A9E7E] text-white"
            : date && selectedPlatforms.size > 0
              ? "bg-[#1B3A4B] text-white hover:bg-[#2C4A5A] active:scale-[0.98]"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
        )}>
        {scheduled ? <><CheckCheck size={16} /> ¡Programado!</> : <><Send size={16} /> Programar en {selectedPlatforms.size} plataforma{selectedPlatforms.size !== 1 ? "s" : ""}</>}
      </button>
    </div>
  )
}

// ── Content Calendar Tab ───────────────────────────────────────────────────
type CalendarPost = {
  id: string; day: number; time: string; title: string
  platform: string; format: string; hook: string
  script?: string; caption?: string; color: string
}

const calendarPosts: CalendarPost[] = [
  { id: "cp1", day: 3,  time: "7:30a",  title: "Proceso metro de Bogotá",          platform: "IG",  format: "Reel",     hook: "¿Sabes cuánto tardará?",                    color: "bg-[#E8EFF3] text-[#1B3A4B] border-[#1B3A4B]/20",   script: "Guion: Intro 3s → Datos clave → CTA\n\nTiempo total: 45s\n\nB-roll: imágenes de la obra, renders oficiales", caption: "¿Sabías que el metro de Bogotá será el proyecto de movilidad más grande de Colombia? Te cuento todo lo que necesitas saber 👇\n\n#metro #bogota #infraestructura #colombia" },
  { id: "cp2", day: 5,  time: "7:30a",  title: "Tipos de pavimento",               platform: "IG",  format: "Carrusel", hook: "No todas las calles son iguales",            color: "bg-[#F5EDD8] text-[#8B6914] border-[#C9A84C]/30",   script: "Slide 1: Hook visual\nSlide 2-6: Tipos (rígido, flexible, articulado...)\nSlide 7: CTA", caption: "Guarda esto para entender por qué algunas calles duran más que otras 📌\n\n#pavimento #ingenieria #infraestructura" },
  { id: "cp3", day: 8,  time: "7:30a",  title: "Setup trabajo PM automatización",  platform: "TT",  format: "TikTok",   hook: "Manejo 6 proyectos con este sistema",        color: "bg-[#F8ECE9] text-[#C0614A] border-[#C0614A]/20",   caption: "POV: llevas 6 proyectos activos y no se te escapa nada 🤌 #productividad #makecom #projectmanager" },
  { id: "cp4", day: 10, time: "5:00p",  title: "Viaducto Bucaramanga",             platform: "YT",  format: "Video",    hook: "Estuve en la obra del viaducto",             color: "bg-[#EDE9F7] text-[#5B3D8C] border-[#8B6CC7]/30",   script: "Intro 30s → Contexto histórico → Proceso constructivo → Impacto\n\nDuración: 4-6 minutos", caption: "Visita exclusiva a la obra del viaducto más importante del nororiente colombiano 🏗️" },
  { id: "cp5", day: 12, time: "7:30a",  title: "Metro Bogotá — Carrusel datos",    platform: "IG",  format: "Carrusel", hook: "5 datos del metro que nadie explica",        color: "bg-[#F5EDD8] text-[#8B6914] border-[#C9A84C]/30" },
  { id: "cp6", day: 15, time: "6:00a",  title: "¿Cuánto cuesta construir un puente?", platform: "IG", format: "Reel", hook: "La respuesta te va a sorprender",            color: "bg-[#E8EFF3] text-[#1B3A4B] border-[#1B3A4B]/20" },
  { id: "cp7", day: 15, time: "5:00p",  title: "Historia colaboración Argos",      platform: "IG",  format: "Historia", hook: "Detrás de cámaras",                         color: "bg-[#EBF3EC] text-[#3D6B42] border-[#7A9E7E]/30" },
  { id: "cp8", day: 17, time: "7:30a",  title: "Hormigón vs concreto",             platform: "TT",  format: "TikTok",   hook: "Te lo explico en 30 segundos",              color: "bg-[#F8ECE9] text-[#C0614A] border-[#C0614A]/20" },
  { id: "cp9", day: 19, time: "9:00a",  title: "Errores en obra — Carrusel",       platform: "IG",  format: "Carrusel", hook: "Errores que nadie admite en construcción",  color: "bg-[#F5EDD8] text-[#8B6914] border-[#C9A84C]/30" },
  { id:"cp10", day: 22, time: "7:30a",  title: "Mi día como ingeniera + creadora", platform: "TT",  format: "TikTok",   hook: "6am-10pm: lo que nadie muestra",            color: "bg-[#F8ECE9] text-[#C0614A] border-[#C0614A]/20" },
  { id:"cp11", day: 24, time: "5:00p",  title: "Tendencias infraestructura 2026",  platform: "IG",  format: "Carrusel", hook: "Lo que viene en obras para Colombia",       color: "bg-[#F5EDD8] text-[#8B6914] border-[#C9A84C]/30" },
  { id:"cp12", day: 26, time: "7:30a",  title: "Automatización con Make.com",      platform: "TT",  format: "TikTok",   hook: "Dejé de hacer tareas repetitivas",          color: "bg-[#F8ECE9] text-[#C0614A] border-[#C0614A]/20" },
]

function ContentCalendarTab() {
  const now = new Date()
  const [year, setYear]   = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth())
  const [selected, setSelected] = useState<CalendarPost | null>(null)

  const monthName  = new Date(year, month, 1).toLocaleDateString("es-CO", { month: "long", year: "numeric" })
  const firstDay   = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const platformColors: Record<string, string> = {
    IG: "bg-pink-500", TT: "bg-black", YT: "bg-red-600"
  }

  const stats = {
    total: calendarPosts.length,
    platforms: [...new Set(calendarPosts.map(p => p.platform))].length,
  }

  const days = Array.from({ length: 42 }, (_, i) => {
    const day = i - firstDay + 1
    return (day >= 1 && day <= daysInMonth) ? day : null
  })

  return (
    <div className="space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => { if (month === 0) { setYear(y => y-1); setMonth(11) } else setMonth(m => m-1) }}
            className="p-1.5 rounded-lg hover:bg-[#F0EDE8] transition-colors">
            <Eye size={14} className="text-gray-400 rotate-180" />
          </button>
          <h2 className="font-semibold text-[#1B3A4B] capitalize">{monthName}</h2>
          <button onClick={() => { if (month === 11) { setYear(y => y+1); setMonth(0) } else setMonth(m => m+1) }}
            className="p-1.5 rounded-lg hover:bg-[#F0EDE8] transition-colors">
            <Eye size={14} className="text-gray-400" />
          </button>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span className="font-semibold text-[#1B3A4B]">{stats.total} items</span>
          · {stats.platforms} plataformas
        </div>
      </div>

      <div className={cn("grid gap-3", selected ? "grid-cols-1 lg:grid-cols-3" : "grid-cols-1")}>
        {/* Calendar grid */}
        <div className={selected ? "lg:col-span-2" : ""}>
          <div className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden">
            {/* Day headers */}
            <div className="grid grid-cols-7 border-b border-[#F0EDE8]">
              {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map(d => (
                <div key={d} className="text-center text-[10px] font-semibold text-gray-400 uppercase py-2.5">{d}</div>
              ))}
            </div>
            {/* Days */}
            <div className="grid grid-cols-7">
              {days.map((day, i) => {
                const posts = calendarPosts.filter(p => p.day === day)
                const isToday = day === now.getDate() && month === now.getMonth() && year === now.getFullYear()
                return (
                  <div key={i} className={cn(
                    "min-h-[72px] p-1.5 border-b border-r border-[#F9F7F4]",
                    !day && "bg-[#FAFAF8]",
                    i % 7 === 6 && "border-r-0"
                  )}>
                    {day && (
                      <>
                        <span className={cn(
                          "inline-flex w-5 h-5 items-center justify-center rounded-full text-[11px] font-medium mb-1",
                          isToday ? "bg-[#1B3A4B] text-white" : "text-gray-400"
                        )}>{day}</span>
                        <div className="space-y-0.5">
                          {posts.map(p => (
                            <button key={p.id} onClick={() => setSelected(selected?.id === p.id ? null : p)}
                              className={cn(
                                "w-full text-left rounded px-1.5 py-0.5 border text-[9px] font-medium leading-tight truncate transition-all",
                                p.color,
                                selected?.id === p.id && "ring-1 ring-[#1B3A4B]"
                              )}>
                              <span className="opacity-70">{p.time}</span>
                              <span className={cn("ml-0.5 inline-block w-1.5 h-1.5 rounded-full shrink-0", platformColors[p.platform])} />
                              {" "}{p.title.length > 14 ? p.title.slice(0,14)+"…" : p.title}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-3 text-[10px] text-gray-400">
            {Object.entries(platformColors).map(([k, v]) => (
              <span key={k} className="flex items-center gap-1">
                <span className={cn("w-2 h-2 rounded-full", v)} />{k}
              </span>
            ))}
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-[#F5EDD8] border border-[#C9A84C]/30" />Carrusel</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-[#EBF3EC] border border-[#7A9E7E]/30" />Historia</span>
          </div>
        </div>

        {/* Side panel */}
        {selected && (
          <div className="bg-white rounded-2xl border border-[#1B3A4B]/20 overflow-hidden">
            <div className={cn("px-4 py-3 border-b border-[#F0EDE8]", selected.color)}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wide">{selected.platform} · {selected.format}</span>
                <button onClick={() => setSelected(null)} className="text-current opacity-50 hover:opacity-100 text-xs">✕</button>
              </div>
              <p className="font-semibold text-sm leading-snug">{selected.title}</p>
              <p className="text-[11px] opacity-70 mt-0.5">{selected.time} · {new Date(year, month, selected.day).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "short" })}</p>
            </div>

            <div className="px-4 py-3 space-y-3">
              <div>
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Hook</p>
                <p className="text-xs text-gray-700 italic">"{selected.hook}"</p>
              </div>

              {selected.script && (
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Guion / Estructura</p>
                  <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-wrap bg-[#F9F7F4] rounded-lg p-2.5">{selected.script}</p>
                </div>
              )}

              {selected.caption && (
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Caption</p>
                  <p className="text-xs text-gray-700 leading-relaxed bg-[#F9F7F4] rounded-lg p-2.5 whitespace-pre-wrap">{selected.caption}</p>
                </div>
              )}

              {!selected.script && !selected.caption && (
                <p className="text-xs text-gray-400 text-center py-3">Sin guion ni caption aún.<br/>Usa el Scheduler para generarlos.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Trending Tab ───────────────────────────────────────────────────────────
type TrendTag = "hook" | "explain" | "skip"

type TrendItem = {
  id: string; title: string; source: string; tag: TrendTag
  summary?: string; savedToVault?: boolean
}

const trendTagStyles: Record<TrendTag, string> = {
  hook:    "bg-[#F8ECE9] text-[#C0614A] border-[#C0614A]/20",
  explain: "bg-[#F5EDD8] text-[#8B6914] border-[#C9A84C]/20",
  skip:    "bg-gray-100 text-gray-400 border-gray-200",
}
const trendTagLabel: Record<TrendTag, string> = {
  hook: "HOOK", explain: "EXPLICAR", skip: "SKIP"
}

const mockTrending: TrendItem[] = [
  { id: "tr1", title: "Colombia aprueba el mayor presupuesto de infraestructura vial de su historia: $18 billones para 2026–2028", source: "El Tiempo", tag: "hook", summary: "El gobierno anuncia el plan más ambicioso de carreteras y puentes. Perfecto para gancho: ¿sabes qué proyectos tocan tu ciudad?" },
  { id: "tr2", title: "Bogotá lanza convocatoria para rehabilitación de 200 km de ciclovías", source: "Alcaldía de Bogotá", tag: "hook", summary: "Tema de alto interés ciudadano. Puedes hacer un carrusel explicando cómo se diseña una ciclovía." },
  { id: "tr3", title: "Nuevo estudio: el 40% del concreto usado en Colombia tiene problemas de calidad", source: "Revista Ingeniería", tag: "explain", summary: "Excelente para un reel técnico: ¿qué significa eso y cómo te afecta si estás construyendo?" },
  { id: "tr4", title: "Make.com lanza integraciones nativas con Notion y Google Calendar", source: "Make.com Blog", tag: "hook", summary: "Tu audiencia de automatización va a querer saber esto. Tutorial rápido de configuración sería viral." },
  { id: "tr5", title: "Metro de Bogotá: nueva actualización del cronograma confirma inicio de operaciones en 2028", source: "TransMilenio", tag: "explain", summary: "Mucha confusión pública sobre las fechas. Puedes hacer el carrusel definitivo que aclara todo." },
  { id: "tr6", title: "La firma de ingeniería española FCC gana licitación para viaducto en Cali", source: "Construcción & Obras", tag: "explain", summary: "Contexto técnico interesante sobre procesos de licitación en Colombia." },
  { id: "tr7", title: "Tendencia TikTok: 'POV trabajas en obra'", source: "TikTok Trends", tag: "hook", summary: "Formato de alta viralidad. Puedes adaptarlo: POV: ingeniera en obra de infraestructura pública." },
  { id: "tr8", title: "Congreso debate nuevo código de construcción sismo-resistente NSR-10 actualización", source: "Ministerio de Vivienda", tag: "skip", summary: "Demasiado técnico para tu audiencia actual. Guardar para cuando tengas audiencia más especializada." },
  { id: "tr9", title: "App de gestión de obras lanza en Colombia: Buildertrend disponible en español", source: "TechLATAM", tag: "skip", summary: "No hay ángulo de contenido relevante para tu nicho por ahora." },
]

function TrendingTab() {
  const [items, setItems] = useState(mockTrending)
  const [savedVault, setSavedVault] = useState<Set<string>>(new Set())
  const hookCount = items.filter(i => i.tag === "hook").length

  function saveToVault(id: string) {
    setSavedVault(prev => { const n = new Set(prev); n.add(id); return n })
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">
            Feed de hoy · <span className="font-semibold text-[#1B3A4B]">{items.length} fuentes</span>
          </p>
          <p className="text-xs text-gray-400 mt-0.5">Infraestructura, automatización, tendencias TikTok</p>
        </div>
        <div className="flex items-center gap-2 bg-[#F8ECE9] px-3 py-1.5 rounded-full">
          <Flame size={13} className="text-[#C0614A]" />
          <span className="text-xs font-bold text-[#C0614A]">{hookCount} hook-worthy</span>
        </div>
      </div>

      {/* Hook-worthy highlight */}
      <div className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 bg-[#F8ECE9] border-b border-[#F0EDE8]">
          <Flame size={14} className="text-[#C0614A]" />
          <span className="text-xs font-bold text-[#C0614A] uppercase tracking-wide">Top hooks del día</span>
        </div>
        {items.filter(i => i.tag === "hook").map((item, idx) => (
          <div key={item.id} className={cn(
            "flex items-start gap-4 px-5 py-3.5",
            idx < items.filter(i => i.tag === "hook").length - 1 && "border-b border-[#F9F7F4]"
          )}>
            <span className="text-lg font-bold text-gray-200 w-5 shrink-0 text-center">{idx + 1}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#1A1A1A] leading-snug">{item.title}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">{item.source}</p>
              {item.summary && (
                <p className="text-[11px] text-gray-500 mt-1.5 leading-relaxed bg-[#F9F7F4] rounded-lg px-2.5 py-1.5">
                  💡 {item.summary}
                </p>
              )}
            </div>
            <button
              onClick={() => saveToVault(item.id)}
              className={cn(
                "shrink-0 flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1.5 rounded-lg transition-all border",
                savedVault.has(item.id)
                  ? "bg-[#EBF3EC] text-[#3D6B42] border-[#7A9E7E]/30 cursor-default"
                  : "bg-white text-[#1B3A4B] border-[#E5E0D8] hover:bg-[#1B3A4B] hover:text-white hover:border-[#1B3A4B]"
              )}>
              {savedVault.has(item.id) ? <><CheckCheck size={11} />Guardado</> : <><Zap size={11} />→ Hook Vault</>}
            </button>
          </div>
        ))}
      </div>

      {/* All items */}
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Feed completo</p>
        <div className="space-y-2">
          {items.map(item => (
            <div key={item.id} className={cn(
              "bg-white rounded-xl border border-[#E5E0D8] px-4 py-3 flex items-start gap-3",
              item.tag === "skip" && "opacity-50"
            )}>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#1A1A1A] leading-snug">{item.title}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{item.source}</p>
              </div>
              <span className={cn(
                "shrink-0 text-[9px] font-bold px-2 py-1 rounded-full border uppercase tracking-wide",
                trendTagStyles[item.tag]
              )}>
                {trendTagLabel[item.tag]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
