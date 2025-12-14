import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  FileText, 
  Zap,
  FolderOpen, 
  Settings, 
  User,
  LogOut
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { useUIStore } from '@/store/uiStore'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Zap, label: 'New Transcription', path: '/transcriptions/new' },
  { icon: FileText, label: 'My Transcriptions', path: '/transcriptions' },
  { icon: FolderOpen, label: 'Documents', path: '/documents' },
  { icon: User, label: 'Profile', path: '/profile' },
  { icon: Settings, label: 'Settings', path: '/settings' },
]

export const Sidebar = () => {
  const location = useLocation()
  const sidebarOpen = useUIStore((state) => state.sidebarOpen)
  const logout = useAuthStore((state) => state.logout)

  return (
    <aside
      className={cn(
        "fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 bg-gradient-to-b from-[#1a1f35] via-[#242a3a] to-[#1a1f35] border-r border-[#3d4659]/40 transition-transform lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <nav className="flex flex-col h-full p-4 gap-1">
        {/* Main Navigation */}
        <div className="flex-1 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-white shadow-lg shadow-[#7c3aed]/30"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1 h-6 bg-white rounded-full"></div>
                )}
              </Link>
            )
          })}
        </div>

        {/* Logout Button at Bottom */}
        <div className="pt-4 border-t border-[#3d4659]/40">
          <Button
            onClick={logout}
            className="w-full flex items-center gap-3 bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] hover:from-[#6d28d9] hover:to-[#5b21b6] text-white font-semibold rounded-lg py-2 transition-all duration-200"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </Button>
        </div>
      </nav>
    </aside>
  )
}
