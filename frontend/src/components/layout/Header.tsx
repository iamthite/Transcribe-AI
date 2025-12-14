import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu, Bell, User, LogOut, Mic2, ArrowLeft, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'

export const Header = () => {
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const toggleSidebar = useUIStore((state) => state.toggleSidebar)
  const navigate = useNavigate()
  const location = useLocation()

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const showBackButton = isAuthenticated && location.pathname !== '/dashboard' && location.pathname !== '/transcriptions/new'

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#1a1f35] via-[#2d3142] to-[#1a1f35] border-b border-[#3d4659]/40 backdrop-blur supports-[backdrop-filter]:bg-gradient-to-r supports-[backdrop-filter]:from-[#1a1f35]/95 supports-[backdrop-filter]:via-[#2d3142]/95 supports-[backdrop-filter]:to-[#1a1f35]/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <div className="flex items-center gap-3 md:gap-4">
          {/* Mobile Menu Button */}
          {isAuthenticated && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="lg:hidden text-gray-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}

          {/* Back Button */}
          {showBackButton && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="text-gray-300 hover:text-white hover:bg-white/10 transition-all"
              title="Go Back"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          )}

          {/* Logo / Home Button */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 group hover:opacity-80 transition-opacity"
            title="Go to Home"
          >
            <Mic2 className="h-7 w-7 text-[#7c3aed] group-hover:scale-110 transition-transform" />
            <span className="font-black text-xl text-white hidden sm:inline-block bg-clip-text">TranscribeFlow AI</span>
          </Link>
        </div>

        <div className="flex items-center gap-1 sm:gap-4">
          {isAuthenticated ? (
            <>
              {/* Home Button */}
              <Link to="/">
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="text-gray-300 hover:text-[#7c3aed] hover:bg-white/10 transition-all"
                  title="Go to Home"
                >
                  <Home className="h-5 w-5" />
                </Button>
              </Link>

              <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white hover:bg-white/10 transition-all">
                <Bell className="h-5 w-5" />
              </Button>
              
              <div className="flex items-center gap-2 border-l border-[#3d4659]/40 pl-2 sm:pl-4 ml-2 sm:ml-4">
                <Button variant="ghost" size="icon" asChild className="text-gray-300 hover:text-white hover:bg-white/10 transition-all">
                  <Link to="/profile">
                    <User className="h-5 w-5" />
                  </Link>
                </Button>
                <span className="text-sm font-semibold hidden md:inline-block text-white">
                  {user?.full_name || 'User'}
                </span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={logout}
                  className="text-gray-300 hover:text-[#7c3aed] hover:bg-white/10 transition-all"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            </>
          ) : (
            <>
              <Link to="/">
                <Button variant="ghost" className="text-gray-300 hover:text-white font-semibold">
                  Home
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
