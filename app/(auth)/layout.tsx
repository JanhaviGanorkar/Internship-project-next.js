"use client"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Background UI (dashboard ka preview/blur) */}
      {/* <div className="absolute inset-0 bg-[url('/dashboard-preview.png')] bg-cover bg-center blur-sm" /> */}

      {/* Overlay black tint */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Auth box */}
      <div className="relative z-10 bg-white rounded-xl shadow-xl p-8 w-[400px]">
        {children}
      </div>
    </div>
  )
}
