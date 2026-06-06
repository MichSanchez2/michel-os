"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, CheckSquare, Plus, Calendar, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { QuickCapture } from "./QuickCapture"

const mobileItems = [
  { label: "Inicio", icon: Home, href: "/dashboard" },
  { label: "Tareas", icon: CheckSquare, href: "/dashboard/tasks" },
  { label: "Calendario", icon: Calendar, href: "/dashboard/calendar" },
  { label: "Más", icon: MoreHorizontal, href: "/dashboard/projects" },
]

export function MobileNav() {
  const pathname = usePathname()
  const [captureOpen, setCaptureOpen] = useState(false)

  return (
    <>
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#E5E0D8] safe-area-pb">
        <div className="flex items-center justify-around h-16 px-2">
          {mobileItems.slice(0, 2).map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors",
                  active ? "text-[#1B3A4B]" : "text-gray-400"
                )}
              >
                <Icon size={20} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            )
          })}

          {/* Central create button */}
          <button
            onClick={() => setCaptureOpen(true)}
            className="w-12 h-12 rounded-full bg-[#1B3A4B] text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform"
          >
            <Plus size={20} />
          </button>

          {mobileItems.slice(2).map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors",
                  active ? "text-[#1B3A4B]" : "text-gray-400"
                )}
              >
                <Icon size={20} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      <QuickCapture open={captureOpen} onClose={() => setCaptureOpen(false)} />
    </>
  )
}
