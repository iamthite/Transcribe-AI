import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { useAuthStore } from '@/store/authStore'
import { authService } from '@/services/auth.service'
import { AlertCircle, Mic2, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { setUser, setToken } = useAuthStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await authService.login(email, password)
      setUser(response.user)
      setToken(response.token)
      navigate('/transcriptions/new')
    } catch (err: any) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f1118] via-[#1a1f35] to-[#0f1118] relative overflow-hidden">
      {/* Background animated elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#7c3aed]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#7c3aed]/5 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 w-full max-w-md">
        <Card className="bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#7c3aed]/30 p-8 shadow-2xl">
          {/* Logo & Header */}
          <div className="flex items-center justify-center mb-8">
            <Mic2 className="w-8 h-8 text-[#7c3aed] mr-2" />
            <h1 className="text-2xl font-black text-white">TranscribeFlow AI</h1>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-gray-400">Sign in to your account to continue</p>
          </div>

          {error && (
            <div className="bg-[#7c3aed]/20 border border-[#7c3aed]/50 text-[#7c3aed] px-4 py-3 rounded-lg mb-6 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="email" className="text-white font-semibold text-sm">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="mt-2 bg-[#16182a] border border-[#7c3aed]/30 text-white placeholder-gray-500 focus:border-[#7c3aed] transition-colors"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-white font-semibold text-sm">Password</Label>
              <div className="relative mt-2">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="bg-[#16182a] border border-[#7c3aed]/30 text-white placeholder-gray-500 focus:border-[#7c3aed] transition-colors pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] hover:from-[#6d28d9] hover:to-[#5b21b6] text-white font-bold py-3 rounded-lg transition-all duration-200 shadow-lg shadow-[#7c3aed]/30"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#7c3aed]/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gradient-to-br from-[#1a1f35] to-[#16182a] text-gray-400">Don't have an account?</span>
            </div>
          </div>

          <Link to="/register">
            <Button
              type="button"
              className="w-full bg-[#7c3aed]/20 border border-[#7c3aed] text-[#7c3aed] hover:bg-[#7c3aed]/30 hover:text-white font-semibold py-3 rounded-lg transition-all"
            >
              Create New Account
            </Button>
          </Link>

          <p className="text-center mt-6 text-gray-400 text-sm">
            <Link to="/forgot-password" className="text-[#7c3aed] hover:text-[#6d28d9] font-semibold transition-colors">
              Forgot your password?
            </Link>
          </p>
        </Card>

        {/* Footer */}
        <p className="text-center mt-6 text-gray-500 text-sm">
          © 2025 TranscribeFlow AI. All rights reserved.
        </p>
      </div>
    </div>
  )
}
