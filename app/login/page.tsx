"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    if (!email || !password) { setError("Completa todos los campos."); return }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      router.push("/dashboard")
    }, 800)
  }

  return (
    <div className="min-h-screen bg-[#F9F7F4] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Back to public */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#1B3A4B] transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Volver al inicio
        </Link>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-[#E5E0D8] shadow-sm p-8">
          {/* Logo */}
          <div className="mb-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-[#1B3A4B] flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
              M
            </div>
            <h1 className="text-xl font-semibold text-[#1B3A4B]">Michel OS</h1>
            <p className="text-sm text-gray-400 mt-1">Accede a tu espacio personal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20 focus:border-[#1B3A4B]/30 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1.5">Contraseña</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#F9F7F4] border border-[#E5E0D8] rounded-xl px-4 py-3 pr-11 text-sm text-[#1A1A1A] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B3A4B]/20 focus:border-[#1B3A4B]/30 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-[#C0614A] bg-[#F8ECE9] px-3 py-2 rounded-lg">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className={cn(
                "w-full py-3 rounded-xl text-sm font-semibold transition-all",
                loading
                  ? "bg-[#1B3A4B]/60 text-white cursor-not-allowed"
                  : "bg-[#1B3A4B] text-white hover:bg-[#2C4A5A] active:scale-[0.98]"
              )}
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-6">
            Demo: usa cualquier email y contraseña
          </p>
        </div>
      </div>
    </div>
  )
}
