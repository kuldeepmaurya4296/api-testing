import { Header } from "@/components/header/Header"
import { Sidebar } from "@/components/sidebar/Sidebar"
import { RequestPanel } from "@/components/request/RequestPanel"

export default function Home() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar className="hidden md:block w-64 flex-none" />
        <main className="flex-1 overflow-hidden bg-background relative">
          <RequestPanel />
        </main>
      </div>
    </div>
  )
}
