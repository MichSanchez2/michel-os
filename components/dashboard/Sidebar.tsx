"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home, Inbox, CheckSquare, FolderOpen, Calendar,
  Video, Megaphone, NotebookPen, Handshake,
  GraduationCap, Heart, BarChart2, Archive,
  Settings, ChevronLeft, ChevronRight, Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const navGroups = [
  {
    label: null,
    items: [
      { label: "Inicio", icon: Home, href: "/dashboard" },
      { label: "Tareas", icon: CheckSquare, href: "/dashboard/tasks" },
      { label: "Calendario", icon: Calendar, href: "/dashboard/calendar" },
    ],
  },
  {
    label: "Trabajo",
    items: [
      { label: "Proyectos", icon: FolderOpen, href: "/dashboard/projects" },
      { label: "Reuniones", icon: NotebookPen, href: "/dashboard/meetings" },
      { label: "Colaboraciones", icon: Handshake, href: "/dashboard/collaborations" },
    ],
  },
  {
    label: "Contenido",
    items: [
      { label: "Content Studio", icon: Video, href: "/dashboard/content" },
      { label: "Social Media", icon: Megaphone, href: "/dashboard/social" },
      { label: "Métricas", icon: BarChart2, href: "/dashboard/metrics" },
    ],
  },
  {
    label: "Personal",
    items: [
      { label: "Estudio", icon: GraduationCap, href: "/dashboard/university" },
      { label: "Vida Personal", icon: Heart, href: "/dashboard/personal" },
      { label: "Inspiración", icon: Sparkles, href: "/dashboard/inspiration" },
      { label: "Archivo", icon: Archive, href: "/dashboard/archive" },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col h-screen sticky top-0 z-20 transition-all duration-200",
        "bg-[#111E26] text-white border-r",
        collapsed ? "w-[60px]" : "w-[220px]"
      )}
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      {/* Logo row */}
      <div
        className={cn(
          "flex items-center h-14 px-4 border-b shrink-0",
          collapsed ? "justify-center" : "justify-between"
        )}
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        {!collapsed && (
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/50">
            Michel OS
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-6 h-6 flex items-center justify-center rounded text-white/30 hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-5">
        {navGroups.map((group, gi) => (
          <div key={gi}>
            {/* Group label */}
            {group.label && !collapsed && (
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/25 px-2 mb-1.5">
                {group.label}
              </p>
            )}
            {group.label && collapsed && <div className="h-px bg-white/8 mx-2 mb-2" />}

            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href
                const Icon = item.icon
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      title={collapsed ? item.label : undefined}
                      className={cn(
                        "flex items-center gap-3 px-2 py-2 rounded-lg text-sm transition-all duration-150 group",
                        active
                          ? "bg-white/12 text-white"
                          : "text-white/45 hover:text-white/80 hover:bg-white/6",
                        collapsed && "justify-center px-0"
                      )}
                    >
                      <Icon
                        size={15}
                        className={cn(
                          "shrink-0 transition-colors",
                          active ? "text-white" : "text-white/40 group-hover:text-white/70"
                        )}
                      />
                      {!collapsed && (
                        <span className="truncate text-[13px] font-medium">{item.label}</span>
                      )}
                      {!collapsed && active && (
                        <span className="ml-auto w-1 h-1 rounded-full bg-white/60 shrink-0" />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div
        className="shrink-0 border-t py-3 px-2 space-y-0.5"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <Link
          href="/dashboard/settings"
          title={collapsed ? "Configuración" : undefined}
          className={cn(
            "flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-white/35 hover:text-white/70 hover:bg-white/6 transition-all",
            collapsed && "justify-center px-0"
          )}
        >
          <Settings size={15} className="shrink-0" />
          {!collapsed && <span className="text-[13px] font-medium">Configuración</span>}
        </Link>

        {/* Avatar */}
        <div className={cn(
          "flex items-center gap-2.5 px-2 py-2 rounded-lg",
          collapsed && "justify-center px-0"
        )}>
          <div className="w-6 h-6 rounded-full bg-[#C9A84C] flex items-center justify-center text-[#111E26] text-[10px] font-bold shrink-0">
            MS
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-[12px] font-semibold text-white/80 truncate leading-tight">Michel Sánchez</p>
              <p className="text-[10px] text-white/30 truncate">michel@michelosapp.co</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
