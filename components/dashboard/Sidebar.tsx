"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home, Inbox, CheckSquare, FolderOpen, Calendar,
  Video, Handshake, GraduationCap, Heart, BarChart2,
  Archive, Settings, ChevronLeft, ChevronRight
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const navItems = [
  { label: "Inicio", icon: Home, href: "/dashboard" },
  { label: "Bandeja de entrada", icon: Inbox, href: "/dashboard/inbox" },
  { label: "Tareas", icon: CheckSquare, href: "/dashboard/tasks" },
  { label: "Proyectos", icon: FolderOpen, href: "/dashboard/projects" },
  { label: "Calendario", icon: Calendar, href: "/dashboard/calendar" },
  { label: "Content Studio", icon: Video, href: "/dashboard/content" },
  { label: "Colaboraciones", icon: Handshake, href: "/dashboard/collaborations" },
  { label: "Universidad", icon: GraduationCap, href: "/dashboard/university" },
  { label: "Vida Personal", icon: Heart, href: "/dashboard/personal" },
  { label: "Métricas", icon: BarChart2, href: "/dashboard/metrics" },
  { label: "Archivo", icon: Archive, href: "/dashboard/archive" },
]

const bottomItems = [
  { label: "Configuración", icon: Settings, href: "/dashboard/settings" },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col h-screen sticky top-0 border-r transition-all duration-200 z-20",
        "bg-[#1B3A4B] text-white",
        collapsed ? "w-16" : "w-56"
      )}
      style={{ borderColor: "rgba(255,255,255,0.08)" }}
    >
      {/* Logo */}
      <div className={cn(
        "flex items-center h-16 px-4 border-b",
        collapsed ? "justify-center" : "justify-between"
      )}
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        {!collapsed && (
          <span className="font-display font-semibold text-base tracking-wide text-white">
            Michel OS
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-7 h-7 rounded-md flex items-center justify-center hover:bg-white/10 transition-colors text-white/60 hover:text-white"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-0.5 px-2">
          {navItems.map((item) => {
            const active = pathname === item.href
            const Icon = item.icon
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "flex items-center gap-3 px-2 py-2 rounded-lg text-sm transition-all duration-150",
                    active
                      ? "bg-white/15 text-white font-medium"
                      : "text-white/60 hover:text-white hover:bg-white/8",
                    collapsed && "justify-center px-2"
                  )}
                >
                  <Icon size={16} className="shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Bottom */}
      <div className="py-3 px-2 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        {bottomItems.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={cn(
                "flex items-center gap-3 px-2 py-2 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/8 transition-all",
                collapsed && "justify-center"
              )}
            >
              <Icon size={16} className="shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}

        {/* Avatar */}
        <div className={cn(
          "flex items-center gap-3 px-2 py-2 mt-1",
          collapsed && "justify-center"
        )}>
          <div className="w-7 h-7 rounded-full bg-[#C9A84C] flex items-center justify-center text-[#1B3A4B] text-xs font-semibold shrink-0">
            MS
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">Michel Sánchez</p>
              <p className="text-[10px] text-white/40 truncate">michel@michelosapp.co</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
