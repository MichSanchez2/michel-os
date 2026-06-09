"use client"

import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

const platformStats = [
  {
    platform: "TikTok",
    emoji: "🎵",
    followers: 6840,
    followerChange: +320,
    avgViews: 12400,
    avgLikes: 890,
    posts: 8,
    topVideo: { title: "Proceso metro de Bogotá", views: 45200, likes: 3100 }
  },
  {
    platform: "Instagram",
    emoji: "📸",
    followers: 4210,
    followerChange: +95,
    avgViews: 3800,
    avgLikes: 340,
    posts: 12,
    topVideo: { title: "Carrusel: tipos de pavimento", views: 8900, likes: 720 }
  },
]

const recentPosts = [
  { date: "2026-06-01", platform: "TikTok", title: "Proceso metro de Bogotá", views: 45200, likes: 3100, saves: 890, engagement: 9.2 },
  { date: "2026-06-01", platform: "Instagram", title: "Tipos de pavimento", views: 8900, likes: 720, saves: 340, engagement: 5.8 },
  { date: "2026-05-29", platform: "TikTok", title: "¿Cuánto cuesta un puente?", views: 18600, likes: 1400, saves: 520, engagement: 8.1 },
  { date: "2026-05-27", platform: "Instagram", title: "Mi setup de trabajo", views: 4200, likes: 380, saves: 180, engagement: 7.2 },
  { date: "2026-05-25", platform: "TikTok", title: "Viaducto Bucaramanga", views: 22400, likes: 1800, saves: 680, engagement: 8.8 },
]

const competitors = [
  { name: "Ingeniera Explica", platform: "TikTok", followers: 28000, avgViews: 35000, niche: "Infraestructura" },
  { name: "Arquitectura Simple", platform: "Instagram", followers: 42000, avgViews: 8000, niche: "Arquitectura" },
  { name: "CivilViral", platform: "TikTok", followers: 15000, avgViews: 18000, niche: "Ingeniería civil" },
]

function Trend({ value }: { value: number }) {
  if (value > 0) return <span className="flex items-center gap-0.5 text-[#7A9E7E] text-xs font-medium"><TrendingUp size={12} />+{value}</span>
  if (value < 0) return <span className="flex items-center gap-0.5 text-[#C0614A] text-xs font-medium"><TrendingDown size={12} />{value}</span>
  return <span className="flex items-center gap-0.5 text-gray-400 text-xs"><Minus size={12} />0</span>
}

export default function MetricsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#1B3A4B]">Métricas</h1>
        <p className="text-sm text-gray-400 mt-1">Mayo 2026 — datos ingresados manualmente</p>
      </div>

      {/* Platform cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {platformStats.map((p) => (
          <div key={p.platform} className="bg-white rounded-2xl border border-[#E5E0D8] p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">{p.emoji}</span>
              <h3 className="font-semibold text-[#1B3A4B]">{p.platform}</h3>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Seguidores</p>
                <p className="text-xl font-bold text-[#1B3A4B]">{p.followers.toLocaleString()}</p>
                <Trend value={p.followerChange} />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Vistas prom.</p>
                <p className="text-xl font-bold text-[#1B3A4B]">{p.avgViews.toLocaleString()}</p>
              </div>
            </div>
            <div className="bg-[#F9F7F4] rounded-xl p-3">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Top publicación</p>
              <p className="text-xs font-medium text-[#1A1A1A]">{p.topVideo.title}</p>
              <div className="flex items-center gap-3 mt-1 text-[10px] text-gray-400">
                <span>▶ {p.topVideo.views.toLocaleString()} vistas</span>
                <span>♥ {p.topVideo.likes.toLocaleString()} likes</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent posts table */}
      <section className="mb-8">
        <h2 className="font-semibold text-[#1B3A4B] mb-3">Publicaciones recientes</h2>
        <div className="bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#F0EDE8]">
                  {["Publicación", "Plataforma", "Vistas", "Likes", "Guardados", "Engagement"].map((h) => (
                    <th key={h} className="text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wide px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentPosts.map((post, i) => (
                  <tr key={i} className={cn("border-b border-[#F9F7F4] hover:bg-[#F9F7F4] transition-colors", i === recentPosts.length - 1 && "border-0")}>
                    <td className="px-4 py-3 font-medium text-[#1A1A1A] max-w-[200px]">
                      <p className="truncate">{post.title}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{new Date(post.date).toLocaleDateString("es-CO", { day: "numeric", month: "short" })}</p>
                    </td>
                    <td className="px-4 py-3 text-sm">{post.platform === "TikTok" ? "🎵" : "📸"} {post.platform}</td>
                    <td className="px-4 py-3 font-semibold text-[#1B3A4B]">{post.views.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{post.likes.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{post.saves.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        "text-xs font-bold px-2 py-0.5 rounded-full",
                        post.engagement >= 8 ? "bg-[#EBF3EC] text-[#3D6B42]" : post.engagement >= 5 ? "bg-[#F5EDD8] text-[#8B6914]" : "bg-gray-100 text-gray-600"
                      )}>
                        {post.engagement}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Competitors */}
      <section>
        <h2 className="font-semibold text-[#1B3A4B] mb-3">Referentes y competidores</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {competitors.map((c) => (
            <div key={c.name} className="bg-white rounded-xl border border-[#E5E0D8] p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-sm text-[#1A1A1A]">{c.name}</h3>
                <span className="text-sm">{c.platform === "TikTok" ? "🎵" : "📸"}</span>
              </div>
              <p className="text-[10px] text-gray-400 mb-3">{c.niche}</p>
              <div className="space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span className="text-gray-400">Seguidores</span>
                  <span className="font-semibold">{c.followers.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Vistas prom.</span>
                  <span className="font-semibold">{c.avgViews.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
