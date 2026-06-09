"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowUpRight, Mail } from "lucide-react"

/* ─── Cursor ─────────────────────────────────────────────────────────────── */
function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!cursorRef.current) return
      cursorRef.current.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px) scale(${hovered ? 2.5 : 1})`
    }
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      setHovered(!!t.closest("a, button, [data-hover]"))
    }
    window.addEventListener("mousemove", move)
    window.addEventListener("mouseover", over)
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over) }
  }, [hovered])

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-black bg-white pointer-events-none z-[9999] transition-transform duration-300 ease-out hidden md:block"
      style={{ mixBlendMode: "difference" }}
    />
  )
}

/* ─── Reveal ─────────────────────────────────────────────────────────────── */
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ overflow: "hidden" }}>
      <div
        style={{
          transform: visible ? "translateY(0%)" : "translateY(100%)",
          transition: `transform 1s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        }}
      >
        {children}
      </div>
    </div>
  )
}

/* ─── Marquee ─────────────────────────────────────────────────────────────── */
const marqueeItems = [
  "Creadora de Contenido",
  "Ingeniería Civil",
  "Ingeniería de Sistemas",
  "Project Manager",
  "Infraestructura Urbana",
  "Automatización",
  "Colombia",
]

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="overflow-hidden border-t border-b border-black/10 py-4 group">
      <div
        className="flex gap-12 whitespace-nowrap group-hover:[animation-play-state:paused]"
        style={{ animation: "marquee 30s linear infinite" }}
      >
        {items.map((item, i) => (
          <span key={i} className="text-sm font-mono uppercase tracking-[0.1em] text-[#525252] shrink-0">
            {item} <span className="text-black/20 mx-2">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ─── Data ────────────────────────────────────────────────────────────────── */
const roles = [
  { num: "01", label: "Creadora de contenido" },
  { num: "02", label: "Ingeniera civil & sistemas" },
  { num: "03", label: "Project manager" },
  { num: "04", label: "Infraestructura urbana" },
]

const works = [
  { year: "2024", tag: "Infraestructura", title: "Metro de Bogotá", desc: "Análisis visual del proyecto de mayor inversión en movilidad urbana de Colombia.", metrics: "45.2K vistas · 9.2% eng." },
  { year: "2024", tag: "Infraestructura", title: "Viaducto de Bucaramanga", desc: "Cobertura del proceso constructivo del viaducto más moderno del nororiente colombiano.", metrics: "22.4K vistas · 8.8% eng." },
  { year: "2023", tag: "Educativo", title: "Tipos de pavimento", desc: "Carrusel técnico sobre diferencias entre pavimento rígido y flexible para audiencias no especializadas.", metrics: "8.9K vistas · 5.8% eng." },
  { year: "2024", tag: "Automatización", title: "Michel OS", desc: "Sistema personal de gestión: tareas, proyectos, reuniones y contenido en un solo lugar.", metrics: "Make.com · Notion · Next.js" },
]

const skills = [
  { num: "01", label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma", "Framer Motion"] },
  { num: "02", label: "Backend", items: ["Supabase", "PostgreSQL", "Vercel", "REST APIs", "Prisma"] },
  { num: "03", label: "Herramientas", items: ["Make.com", "Notion", "AutoCAD", "Revit", "Excel / Sheets"] },
]

const stats = [
  { value: "11K+", label: "seguidores" },
  { value: "8.5%", label: "engagement" },
  { value: "4+", label: "colaboraciones" },
  { value: "2", label: "ingenierías" },
]

/* ─── Page ────────────────────────────────────────────────────────────────── */
export default function PublicPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  return (
    <>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        * { cursor: none !important; }
        @media (max-width: 768px) { * { cursor: auto !important; } }
      `}</style>

      <CustomCursor />

      <div className="min-h-screen bg-white text-black" style={{ fontFamily: "'Inter', sans-serif" }}>

        {/* Nav */}
        <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-sm border-b border-black/10">
          <div className="max-w-6xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-black">
              Michel Sánchez
            </span>
            <nav className="hidden md:flex items-center gap-8">
              {["Trabajo", "Skills", "Contacto"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#525252] hover:text-black transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
            <Link
              href="/login"
              className="font-mono text-[11px] uppercase tracking-[0.1em] border border-black px-4 py-2 hover:bg-black hover:text-white transition-all duration-300"
            >
              Área privada
            </Link>
          </div>
        </header>

        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section className="min-h-screen flex flex-col justify-end px-6 md:px-12 pb-12 pt-24 max-w-6xl mx-auto">
          {/* Availability badge */}
          <div className="mb-10 overflow-hidden">
            <div
              className="flex items-center gap-2"
              style={{ animation: "1s cubic-bezier(0.16,1,0.3,1) 0.2s both", animationName: "none" }}
            >
              <Reveal delay={100}>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#525252] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-black inline-block animate-pulse" />
                  Disponible para colaboraciones — 2025
                </span>
              </Reveal>
            </div>
          </div>

          {/* Giant name */}
          <div className="mb-10">
            <div style={{ overflow: "hidden" }}>
              <h1
                className="font-bold text-black leading-[0.88] tracking-[-0.05em]"
                style={{
                  fontSize: "clamp(3.5rem, 13vw, 12rem)",
                  lineHeight: 0.88,
                  animation: "heroReveal 1s cubic-bezier(0.16,1,0.3,1) 0.1s both",
                }}
              >
                Michel
              </h1>
            </div>
            <div style={{ overflow: "hidden" }}>
              <h1
                className="font-bold text-black leading-[0.88] tracking-[-0.05em]"
                style={{
                  fontSize: "clamp(3.5rem, 13vw, 12rem)",
                  lineHeight: 0.88,
                  animation: "heroReveal 1s cubic-bezier(0.16,1,0.3,1) 0.25s both",
                }}
              >
                Sánchez.
              </h1>
            </div>
          </div>

          {/* Roles grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border-t border-black/10 mb-12">
            {roles.map((r, i) => (
              <Reveal key={r.num} delay={300 + i * 80}>
                <div className="flex items-baseline gap-3 py-4 border-b md:border-b-0 md:border-r border-black/10 last:border-r-0 pr-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#737373]">{r.num}</span>
                  <span className="text-sm font-medium text-black" style={{ letterSpacing: "-0.02em" }}>{r.label}</span>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Bottom row */}
          <div className="flex flex-wrap items-end justify-between gap-8">
            <Reveal delay={600}>
              <p className="text-sm text-[#525252] max-w-xs" style={{ letterSpacing: "-0.02em", lineHeight: 1.5 }}>
                Explico infraestructura urbana, ingeniería y tecnología de forma que cualquiera pueda entenderlos.
              </p>
            </Reveal>
            <Reveal delay={700}>
              <div className="flex items-center gap-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-bold text-black" style={{ letterSpacing: "-0.05em", lineHeight: 0.9 }}>{s.value}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#737373] mt-1">{s.label}</p>
                  </div>
                ))}
                <a
                  href="#contacto"
                  className="flex items-center gap-2 bg-black text-white text-xs font-mono uppercase tracking-[0.1em] px-5 py-3 hover:bg-[#0A0A0A] transition-all"
                >
                  Hablemos <ArrowUpRight size={12} />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Marquee */}
        <Marquee />

        {/* ── Work ─────────────────────────────────────────────────────── */}
        <section id="trabajo" className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="flex items-baseline justify-between mb-12">
            <Reveal>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#525252]">
                Trabajo selecto
              </h2>
            </Reveal>
            <span className="font-mono text-[11px] text-[#737373]">({works.length})</span>
          </div>

          <div className="space-y-0 divide-y divide-black/10">
            {works.map((w, i) => (
              <div
                key={i}
                data-hover
                className="group grid grid-cols-[3rem_1fr_auto] md:grid-cols-[5rem_1fr_auto] items-start gap-6 py-8 hover:bg-black/[0.02] -mx-4 px-4 transition-colors duration-300 cursor-pointer"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373] pt-1">{w.year}</span>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#525252] border border-black/10 px-2 py-0.5">
                      {w.tag}
                    </span>
                  </div>
                  <h3
                    className="text-xl md:text-2xl font-bold text-black mb-2 group-hover:translate-x-1 transition-transform duration-300"
                    style={{ letterSpacing: "-0.05em", lineHeight: 0.9 }}
                  >
                    {w.title}
                  </h3>
                  <p className="text-sm text-[#525252]" style={{ letterSpacing: "-0.02em", lineHeight: 1.5 }}>{w.desc}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373] mt-2">{w.metrics}</p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-black/20 group-hover:text-black transition-colors duration-300 mt-2 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Marquee 2 */}
        <Marquee />

        {/* ── Skills ───────────────────────────────────────────────────── */}
        <section id="skills" className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <Reveal>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#525252] mb-12">
              Stack & herramientas
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {skills.map((cat, i) => (
              <Reveal key={cat.num} delay={i * 100}>
                <div>
                  <div className="flex items-baseline gap-3 mb-6 pb-4 border-b border-black/10">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#737373]">[{cat.num}]</span>
                    <span className="font-bold text-black text-sm" style={{ letterSpacing: "-0.02em" }}>{cat.label}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[11px] uppercase tracking-[0.05em] border border-black/10 px-3 py-1.5 text-[#525252] hover:border-black hover:text-black transition-all duration-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── About strip ──────────────────────────────────────────────── */}
        <section className="bg-black py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <Reveal>
                <h2
                  className="font-bold text-white"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 4rem)", letterSpacing: "-0.05em", lineHeight: 0.9 }}
                >
                  Donde la<br />ingeniería se<br />vuelve historia.
                </h2>
              </Reveal>
              <div className="space-y-8">
                {[
                  { num: "01", text: "Transformo proyectos técnicos complejos en historias visuales claras para cualquier audiencia." },
                  { num: "02", text: "Trabajo con Make.com, Notion, Supabase y dashboards low-code para automatizar procesos reales." },
                  { num: "03", text: "Colaboro con marcas que quieren llegar a una audiencia de ingeniería, ciudad y tecnología." },
                ].map((item, i) => (
                  <Reveal key={item.num} delay={i * 100}>
                    <div className="flex items-start gap-5 pb-8 border-b border-white/10 last:border-0 last:pb-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/30 pt-1 shrink-0">{item.num}</span>
                      <p className="text-white/70 text-sm" style={{ letterSpacing: "-0.02em", lineHeight: 1.5 }}>{item.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────────────────── */}
        <section id="contacto" className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <Reveal>
                <h2
                  className="font-bold text-black mb-8"
                  style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", letterSpacing: "-0.05em", lineHeight: 0.88 }}
                >
                  Trabajemos<br />juntos.
                </h2>
              </Reveal>
              <Reveal delay={150}>
                <p className="text-sm text-[#525252] mb-10 max-w-xs" style={{ letterSpacing: "-0.02em", lineHeight: 1.5 }}>
                  Colaboraciones, proyectos de infraestructura, automatización o estrategia de contenido.
                </p>
              </Reveal>
              <div className="space-y-4">
                {[
                  { label: "Email", href: "mailto:hola@michelsanchez.co", value: "hola@michelsanchez.co" },
                  { label: "Instagram", href: "#", value: "@michelsanchez.ing" },
                  { label: "TikTok", href: "#", value: "@michelsanchez.ing" },
                ].map((link, i) => (
                  <Reveal key={link.label} delay={200 + i * 80}>
                    <a
                      href={link.href}
                      className="group flex items-center justify-between border-b border-black/10 pb-4 hover:border-black transition-colors duration-300"
                    >
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#737373] block mb-1">{link.label}</span>
                        <span className="text-sm font-medium text-black" style={{ letterSpacing: "-0.02em" }}>{link.value}</span>
                      </div>
                      <ArrowUpRight size={14} className="text-black/20 group-hover:text-black transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-200" />
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="md:pt-8">
              {sent ? (
                <div className="border border-black/10 p-12 text-center">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#737373] mb-2">Mensaje recibido</p>
                  <p className="font-bold text-black text-2xl" style={{ letterSpacing: "-0.05em" }}>Te respondo en 48 h.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-6">
                  {[
                    { key: "name", label: "Nombre", type: "text" },
                    { key: "email", label: "Email", type: "email" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#737373] block mb-2">
                        {field.label} *
                      </label>
                      <input
                        required
                        type={field.type}
                        value={form[field.key as keyof typeof form]}
                        onChange={(e) => setForm((p) => ({ ...p, [field.key]: e.target.value }))}
                        className="w-full bg-white border-b border-black/20 pb-3 text-sm text-black focus:outline-none focus:border-black transition-colors"
                        style={{ letterSpacing: "-0.02em" }}
                      />
                    </div>
                  ))}
                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#737373] block mb-2">
                      Mensaje *
                    </label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      rows={5}
                      className="w-full bg-white border-b border-black/20 pb-3 text-sm text-black focus:outline-none focus:border-black transition-colors resize-none"
                      style={{ letterSpacing: "-0.02em" }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-black text-white font-mono text-[11px] uppercase tracking-[0.1em] py-4 hover:bg-[#0A0A0A] transition-colors flex items-center justify-center gap-3"
                  >
                    Enviar mensaje <ArrowUpRight size={12} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ backgroundColor: "#0A0A0A" }} className="py-10">
          <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white">Michel Sánchez</span>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/30">
              Ingeniería · Contenido · Colombia · 2025
            </p>
            <Link href="/login" className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/30 hover:text-white transition-colors">
              Área privada →
            </Link>
          </div>
        </footer>
      </div>
    </>
  )
}
