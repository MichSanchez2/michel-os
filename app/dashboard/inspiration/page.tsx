"use client"

import { useState, useEffect } from "react"
import { Plus, X, Sparkles, RefreshCw, ImageIcon, Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Figure = {
  id: number
  name: string
  role: string
  origin: string
  quote: string
  color: string
  emoji: string
  tags: string[]
  imageUrl: string
}

const initialFigures: Figure[] = [
  {
    id: 1,
    name: "Satoru Gojo",
    role: "El más fuerte",
    origin: "Jujutsu Kaisen",
    quote: "En el mundo de las maldiciones, yo soy el más fuerte. Sin excepciones.",
    color: "#1B3A4B",
    emoji: "👁️",
    tags: ["Confianza", "Poder", "Sin límites"],
    imageUrl: "",
  },
  {
    id: 2,
    name: "Sung Jin-Woo",
    role: "El Monarca de las Sombras",
    origin: "Solo Leveling",
    quote: "Vine aquí para volverme más fuerte. Eso es todo.",
    color: "#4A2D6B",
    emoji: "⚔️",
    tags: ["Leveling up", "Disciplina", "Evolución"],
    imageUrl: "",
  },
  {
    id: 3,
    name: "Demitra Kalogeras",
    role: "Creadora & Referente",
    origin: "TikTok · Contenido · Vida",
    quote: "Ser auténtica es tu mayor poder. No hay nadie más que tú en el mundo.",
    color: "#C9A84C",
    emoji: "✨",
    tags: ["Energía", "Autenticidad", "Inspiración"],
    imageUrl: "",
  },
]

const defaultManifestaciones = [
  "Soy magnética. Las personas se sienten naturalmente atraídas por mi energía y presencia.",
  "Soy poderosa. Tengo exactamente lo que necesito para construir la vida que quiero.",
  "Soy Michel Sánchez — eso es suficiente, más que suficiente.",
  "El dinero fluye hacia mí con facilidad y abundancia. Gano haciendo lo que amo.",
  "La suerte me favorece. Estoy en el lugar correcto, en el momento correcto, siempre.",
  "Soy una ingeniera que inspira a miles a ver el mundo de otra forma.",
  "Mi cuerpo es fuerte, sano y hermoso. Lo cuido y me lo agradece.",
  "Soy disciplinada, creativa y constante. Cada día soy mejor versión de mí.",
  "Merezco absolutamente todo lo bueno que llega a mi vida.",
  "Soy imparable. Los obstáculos me hacen más fuerte, no me detienen.",
  "Mi contenido cambia vidas. Eso tiene un valor enorme en el mundo.",
  "Atraigo oportunidades extraordinarias con solo ser yo misma.",
  "El dinero y la abundancia me buscan a mí, no al revés.",
  "Soy brillante, capaz y decidida. Nada de lo que quiero está fuera de mi alcance.",
  "La vida me trata con generosidad porque yo la trato con gratitud.",
]

/* ─── FigureCard ─────────────────────────────────────────────────────────── */
function FigureCard({ figure, onUpdate }: { figure: Figure; onUpdate: (f: Figure) => void }) {
  const [editingImg, setEditingImg] = useState(false)
  const [imgInput, setImgInput] = useState(figure.imageUrl)

  function saveImg() {
    onUpdate({ ...figure, imageUrl: imgInput })
    setEditingImg(false)
  }

  return (
    <div className="relative bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden hover:shadow-md transition-all">
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ backgroundColor: figure.color }} />

      {/* Image area */}
      <div className="relative w-full h-48 overflow-hidden" style={{ backgroundColor: figure.color + "12" }}>
        {figure.imageUrl ? (
          <img
            src={figure.imageUrl}
            alt={figure.name}
            className="w-full h-full object-cover object-top"
            onError={e => { (e.target as HTMLImageElement).style.display = "none" }}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            <span className="text-5xl">{figure.emoji}</span>
            <p className="text-xs text-gray-400">Pega una URL de imagen</p>
          </div>
        )}

        {/* Edit image button */}
        <button
          onClick={() => { setImgInput(figure.imageUrl); setEditingImg(!editingImg) }}
          className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow hover:bg-white transition-all"
          title="Cambiar imagen"
        >
          <ImageIcon size={13} className="text-gray-600" />
        </button>
      </div>

      {/* Image URL input */}
      {editingImg && (
        <div className="px-4 py-2 bg-[#F9F7F4] border-b border-[#E5E0D8] flex gap-2">
          <input
            autoFocus
            value={imgInput}
            onChange={e => setImgInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") saveImg(); if (e.key === "Escape") setEditingImg(false) }}
            placeholder="Pega aquí la URL de la imagen..."
            className="flex-1 text-xs bg-white border border-[#E5E0D8] rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20"
          />
          <button onClick={saveImg} className="w-7 h-7 bg-[#1B3A4B] text-white rounded-lg flex items-center justify-center">
            <Check size={12} />
          </button>
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-[#1A1A1A] text-lg leading-tight">{figure.name}</h3>
        <p className="text-xs font-semibold mt-0.5" style={{ color: figure.color }}>{figure.role}</p>
        <p className="text-[10px] text-gray-400 mb-3">{figure.origin}</p>

        <blockquote className="text-sm text-gray-600 leading-relaxed italic border-l-2 pl-3 mb-4" style={{ borderColor: figure.color }}>
          "{figure.quote}"
        </blockquote>

        <div className="flex flex-wrap gap-1.5">
          {figure.tags.map(t => (
            <span key={t} className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: figure.color + "15", color: figure.color }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Page ──────────────────────────────────────────────────────────────── */
export default function InspirationPage() {
  const [figures, setFigures] = useState<Figure[]>(() => {
    if (typeof window === "undefined") return initialFigures
    try {
      const saved = localStorage.getItem("inspiration_figures")
      return saved ? JSON.parse(saved) : initialFigures
    } catch { return initialFigures }
  })
  const [manifestaciones, setManifestaciones] = useState<string[]>(() => {
    if (typeof window === "undefined") return defaultManifestaciones
    try {
      const saved = localStorage.getItem("inspiration_manifests")
      return saved ? JSON.parse(saved) : defaultManifestaciones
    } catch { return defaultManifestaciones }
  })
  const [current, setCurrent] = useState(0)
  const [newText, setNewText] = useState("")
  const [addingManif, setAddingManif] = useState(false)

  useEffect(() => {
    localStorage.setItem("inspiration_figures", JSON.stringify(figures))
  }, [figures])

  useEffect(() => {
    localStorage.setItem("inspiration_manifests", JSON.stringify(manifestaciones))
  }, [manifestaciones])

  function next() { setCurrent(c => (c + 1) % manifestaciones.length) }
  function prev() { setCurrent(c => (c - 1 + manifestaciones.length) % manifestaciones.length) }

  function addManif() {
    if (!newText.trim()) return
    setManifestaciones(prev => [...prev, newText.trim()])
    setNewText("")
    setAddingManif(false)
    setCurrent(manifestaciones.length)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[#1B3A4B]">Inspiración</h1>
        <p className="text-sm text-gray-400 mt-0.5">Figuras que te motivan · Manifestaciones diarias</p>
      </div>

      {/* ── Figuras ──────────────────────────────────────────────────── */}
      <section className="mb-10">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Mis referencias</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {figures.map(f => (
            <FigureCard
              key={f.id}
              figure={f}
              onUpdate={updated => setFigures(prev => prev.map(x => x.id === updated.id ? updated : x))}
            />
          ))}
        </div>
        <p className="text-[10px] text-gray-400 mt-3 text-center">
          Click en 🖼 en cada tarjeta para agregar la foto — pega cualquier URL de imagen (Google, Instagram, etc.)
        </p>
      </section>

      {/* ── Manifestaciones ──────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide flex items-center gap-2">
            <Sparkles size={13} className="text-[#C9A84C]" />
            Manifestaciones — {manifestaciones.length} afirmaciones
          </p>
          <button
            onClick={() => setAddingManif(true)}
            className="flex items-center gap-1.5 text-xs font-medium text-[#1B3A4B] bg-[#E8EFF3] px-3 py-1.5 rounded-lg hover:bg-[#1B3A4B] hover:text-white transition-all"
          >
            <Plus size={12} /> Agregar
          </button>
        </div>

        {/* Main display card */}
        <div className="bg-[#1B3A4B] rounded-2xl p-8 mb-6 relative overflow-hidden min-h-[180px] flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/4 -translate-y-16 translate-x-16" />
          <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-[#C9A84C]/8 translate-y-10 -translate-x-8" />

          <div className="relative">
            <p className="text-[#C9A84C] font-mono text-[10px] uppercase tracking-[0.15em] mb-4">
              {String(current + 1).padStart(2, "0")} / {String(manifestaciones.length).padStart(2, "0")}
            </p>
            <p className="text-white text-xl md:text-2xl font-medium leading-snug" style={{ letterSpacing: "-0.02em" }}>
              "{manifestaciones[current]}"
            </p>
          </div>

          <div className="flex items-center justify-between mt-6 relative">
            <div className="flex gap-1.5">
              {manifestaciones.slice(0, 12).map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className={cn("h-1 rounded-full transition-all", i === current ? "bg-[#C9A84C] w-5" : "bg-white/25 w-1.5")} />
              ))}
              {manifestaciones.length > 12 && <span className="text-white/30 text-xs">+{manifestaciones.length - 12}</span>}
            </div>
            <div className="flex gap-2">
              <button onClick={prev} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white">←</button>
              <button onClick={next} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white">→</button>
              <button onClick={() => setCurrent(Math.floor(Math.random() * manifestaciones.length))}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white">
                <RefreshCw size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* Grid list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {manifestaciones.map((m, i) => (
            <div key={i} onClick={() => setCurrent(i)}
              className={cn("group flex items-start gap-3 bg-white border rounded-xl px-4 py-3 cursor-pointer transition-all hover:shadow-sm",
                i === current ? "border-[#1B3A4B] bg-[#E8EFF3]" : "border-[#E5E0D8]")}>
              <span className="font-mono text-[10px] text-[#C9A84C] mt-0.5 shrink-0 font-bold">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-xs text-gray-700 leading-relaxed flex-1">{m}</p>
              <button onClick={e => { e.stopPropagation(); setManifestaciones(prev => { const n = [...prev]; n.splice(i, 1); setCurrent(0); return n }) }}
                className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-[#C0614A] transition-all shrink-0">
                <X size={12} />
              </button>
            </div>
          ))}
        </div>

        {addingManif && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl border border-[#E5E0D8] w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-[#1B3A4B]">Nueva manifestación</h2>
                <button onClick={() => setAddingManif(false)}><X size={18} className="text-gray-400" /></button>
              </div>
              <textarea autoFocus value={newText} onChange={e => setNewText(e.target.value)}
                placeholder="Ej: El dinero me busca a mí con facilidad..."
                rows={3}
                className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20 mb-4" />
              <div className="flex gap-3">
                <button onClick={() => setAddingManif(false)} className="flex-1 py-2.5 rounded-xl border border-[#E5E0D8] text-sm text-gray-500">Cancelar</button>
                <button onClick={addManif} disabled={!newText.trim()} className="flex-1 py-2.5 rounded-xl bg-[#1B3A4B] text-white text-sm font-semibold disabled:opacity-40">Guardar</button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
