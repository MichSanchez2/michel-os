export type Area =
  | "turismo"
  | "infraestructura"
  | "universidad"
  | "contenido"
  | "colaboraciones"
  | "vida-personal"
  | "proyectos-propios"

export type TaskStatus =
  | "inbox"
  | "todo"
  | "in-progress"
  | "waiting"
  | "scheduled"
  | "completed"
  | "archived"

export type Priority = "high" | "medium" | "low"

export type Task = {
  id: string
  title: string
  description?: string
  area: Area
  projectId?: string
  status: TaskStatus
  priority: Priority
  dueDate?: string
  scheduledDate?: string
  estimatedMinutes?: number
  person?: string
  tags?: string[]
  link?: string
  notes?: string
  checklist?: { id: string; text: string; done: boolean }[]
  createdAt: string
  updatedAt: string
}

export type ProjectStatus =
  | "idea"
  | "planning"
  | "active"
  | "paused"
  | "waiting"
  | "completed"
  | "archived"

export type Project = {
  id: string
  name: string
  area: Area
  description?: string
  status: ProjectStatus
  progress: number
  nextStep?: string
  dueDate?: string
  taskIds?: string[]
  people?: string[]
  links?: { label: string; url: string }[]
  notes?: string
  priority: Priority
  createdAt: string
  updatedAt: string
}

export type ContentStatus =
  | "saved"
  | "research"
  | "scripting"
  | "ready-to-record"
  | "recorded"
  | "editing"
  | "scheduled"
  | "published"
  | "reuse"

export type ContentFormat = "reel" | "tiktok" | "carousel" | "story" | "long-video"

export type Platform = "instagram" | "tiktok" | "youtube" | "pinterest" | "other"

export type ContentIdea = {
  id: string
  title: string
  referenceLink?: string
  platform: Platform
  topic?: string
  hook?: string
  whatILiked?: string
  adaptation?: string
  format: ContentFormat
  projectId?: string
  priority: Priority
  status: ContentStatus
  thumbnail?: string
  notes?: string
  scheduledDate?: string
  createdAt: string
  updatedAt: string
}

export type CollabStatus =
  | "lead"
  | "contacted"
  | "in-conversation"
  | "proposal-sent"
  | "negotiating"
  | "approved"
  | "executing"
  | "pending-payment"
  | "completed"
  | "lost"

export type Collaboration = {
  id: string
  brand: string
  contact?: string
  contactChannel?: string
  email?: string
  phone?: string
  type?: string
  status: CollabStatus
  proposedValue?: number
  agreedValue?: number
  followUpDate?: string
  deliverables?: string[]
  notes?: string
  proposalLink?: string
  nextAction?: string
  createdAt: string
  updatedAt: string
}

export type InboxItem = {
  id: string
  text: string
  type: "task" | "idea" | "link" | "pending" | "reminder" | "content" | "note"
  area?: Area
  date?: string
  priority?: Priority
  link?: string
  person?: string
  processed: boolean
  createdAt: string
}
