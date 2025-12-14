import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/utils/cn'

export const MainLayout = () => {
  const sidebarOpen = useUIStore((state) => state.sidebarOpen)

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f1118] via-[#1a1f35] to-[#16182a]">
      <Header />
      <Sidebar />
      
      <main
        className={cn(
          "min-h-[calc(100vh-4rem)] transition-all lg:pl-64",
          sidebarOpen && "pl-64"
        )}
      >
        <div className="max-w-7xl mx-auto p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
