"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { QuickCapture } from "./QuickCapture"

export function FloatingCapture() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 bg-[#1B3A4B] text-white px-5 py-3 rounded-full shadow-xl hover:bg-[#2C4A5A] active:scale-95 transition-all font-medium text-sm"
      >
        <Plus size={18} />
        Capturar
      </button>
      <QuickCapture open={open} onClose={() => setOpen(false)} />
    </>
  )
}
