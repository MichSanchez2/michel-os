import { Sidebar } from "@/components/dashboard/Sidebar"
import { MobileNav } from "@/components/dashboard/MobileNav"
import { FloatingCapture } from "@/components/dashboard/FloatingCapture"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#F9F7F4]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto pb-20 md:pb-6">
        {children}
      </main>
      <MobileNav />
      <FloatingCapture />
    </div>
  )
}
