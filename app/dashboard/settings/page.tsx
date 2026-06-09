export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-6 md:py-8">
      <h1 className="text-2xl font-semibold text-[#1B3A4B] mb-2">Configuración</h1>
      <p className="text-sm text-gray-400">Personaliza Michel OS aquí.</p>
      <div className="mt-8 bg-white rounded-2xl border border-[#E5E0D8] p-6 max-w-sm">
        <p className="text-sm font-medium text-[#1A1A1A] mb-4">Cuenta</p>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex justify-between"><span className="text-gray-400">Nombre</span><span>Michel Sánchez</span></div>
          <div className="flex justify-between"><span className="text-gray-400">Email</span><span>michel@michelosapp.co</span></div>
          <div className="flex justify-between"><span className="text-gray-400">Plan</span><span className="text-[#7A9E7E] font-medium">Personal</span></div>
        </div>
      </div>
    </div>
  )
}
