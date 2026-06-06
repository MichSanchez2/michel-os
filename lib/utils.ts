import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { Area, Priority, TaskStatus, ProjectStatus, ContentStatus, CollabStatus } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return "Buenos días"
  if (hour < 18) return "Buenas tardes"
  return "Buenas noches"
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" })
}

export function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString("es-CO", { day: "numeric", month: "short" })
}

export function isToday(dateStr: string): boolean {
  const today = new Date()
  const date = new Date(dateStr)
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  )
}

export function isThisWeek(dateStr: string): boolean {
  const today = new Date()
  const date = new Date(dateStr)
  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - today.getDay())
  const endOfWeek = new Date(startOfWeek)
  endOfWeek.setDate(startOfWeek.getDate() + 6)
  return date >= startOfWeek && date <= endOfWeek
}

export const areaLabels: Record<Area, string> = {
  turismo: "Turismo & Auto.",
  infraestructura: "Infraestructura",
  universidad: "Universidad",
  contenido: "Contenido",
  colaboraciones: "Colaboraciones",
  "vida-personal": "Vida Personal",
  "proyectos-propios": "Proyectos Propios",
}

export const areaColors: Record<Area, string> = {
  turismo: "bg-blue-100 text-blue-800",
  infraestructura: "bg-amber-100 text-amber-800",
  universidad: "bg-violet-100 text-violet-800",
  contenido: "bg-pink-100 text-pink-800",
  colaboraciones: "bg-teal-100 text-teal-800",
  "vida-personal": "bg-green-100 text-green-800",
  "proyectos-propios": "bg-orange-100 text-orange-800",
}

export const priorityLabels: Record<Priority, string> = {
  high: "Alta",
  medium: "Media",
  low: "Baja",
}

export const priorityColors: Record<Priority, string> = {
  high: "text-terracotta",
  medium: "text-amber-600",
  low: "text-slate-400",
}

export const statusLabels: Record<TaskStatus, string> = {
  inbox: "Bandeja",
  todo: "Por hacer",
  "in-progress": "En proceso",
  waiting: "Esperando",
  scheduled: "Programado",
  completed: "Completado",
  archived: "Archivado",
}

export const projectStatusLabels: Record<ProjectStatus, string> = {
  idea: "Idea",
  planning: "Planeando",
  active: "Activo",
  paused: "En pausa",
  waiting: "Esperando",
  completed: "Completado",
  archived: "Archivado",
}

export const projectStatusColors: Record<ProjectStatus, string> = {
  idea: "bg-slate-100 text-slate-600",
  planning: "bg-blue-100 text-blue-700",
  active: "bg-green-100 text-green-700",
  paused: "bg-amber-100 text-amber-700",
  waiting: "bg-orange-100 text-orange-700",
  completed: "bg-sage text-white",
  archived: "bg-slate-200 text-slate-500",
}

export const contentStatusLabels: Record<ContentStatus, string> = {
  saved: "Guardado",
  research: "Investigar",
  scripting: "Guion",
  "ready-to-record": "Listo para grabar",
  recorded: "Grabado",
  editing: "Editando",
  scheduled: "Programado",
  published: "Publicado",
  reuse: "Reutilizar",
}

export const collabStatusLabels: Record<CollabStatus, string> = {
  lead: "Lead",
  contacted: "Contactado",
  "in-conversation": "En conversación",
  "proposal-sent": "Propuesta enviada",
  negotiating: "Negociando",
  approved: "Aprobado",
  executing: "Ejecutando",
  "pending-payment": "Pdte. de pago",
  completed: "Finalizado",
  lost: "Perdido",
}

export const platformIcons: Record<string, string> = {
  instagram: "📸",
  tiktok: "🎵",
  youtube: "▶️",
  pinterest: "📌",
  other: "🌐",
}
