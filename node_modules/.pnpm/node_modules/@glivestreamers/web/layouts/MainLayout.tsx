import { Outlet } from "react-router-dom"
import { Footer } from "@/components/common/Footer"
import { Header } from "@/components/common/Header"

export function MainLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
