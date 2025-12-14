import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { authService } from '@/services/auth.service'
import { AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react'

interface PasswordRequirement {
  label: string
  met: boolean
}

export default function RegisterPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPasswordRequirements, setShowPasswordRequirements] = useState(false)
  const navigate = useNavigate()

  // Password validation rules
  const passwordRequirements: PasswordRequirement[] = [
    { label: 'At least 7 characters', met: password.length >= 7 },
    { label: 'Maximum 25 characters', met: password.length <= 25 },
    { label: 'At least one uppercase letter (A-Z)', met: /[A-Z]/.test(password) },
    { label: 'At least one lowercase letter (a-z)', met: /[a-z]/.test(password) },
    { label: 'At least one number (0-9)', met: /\d/.test(password) },
  ]

  const isPasswordValid = passwordRequirements.every((req) => req.met)
  const passwordsMatch = password && confirmPassword && password === confirmPassword
  const isFormValid = fullName && email && isPasswordValid && passwordsMatch

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Final validation
    if (!isPasswordValid) {
      setError('Password does not meet requirements')
      return
    }

    if (!passwordsMatch) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    try {
      await authService.register(email, password, fullName)
      navigate('/login', { state: { message: 'Registration successful! Please login with your credentials.' } })
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || err.message || 'Registration failed'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] px-4">
      <Card className="w-full max-w-md p-8 bg-white shadow-2xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-center text-slate-900">Create Account</h1>
          <p className="text-center text-slate-600 mt-2">Join TranscribeFlow AI today</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Registration Error</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div>
            <Label htmlFor="fullName" className="text-slate-700 font-semibold">
              Full Name
            </Label>
            <Input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="John Doe"
              required
              className="mt-2 border-slate-300 focus:border-cyan-500 focus:ring-cyan-500"
            />
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" className="text-slate-700 font-semibold">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="mt-2 border-slate-300 focus:border-cyan-500 focus:ring-cyan-500"
            />
          </div>

          {/* Password */}
          <div>
            <Label htmlFor="password" className="text-slate-700 font-semibold">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setShowPasswordRequirements(true)}
              placeholder="••••••••"
              required
              className={`mt-2 border-slate-300 focus:ring-cyan-500 transition-colors ${
                password && !isPasswordValid
                  ? 'border-red-300 focus:border-red-500'
                  : 'focus:border-cyan-500'
              }`}
            />
            
            {/* Password Requirements */}
            {showPasswordRequirements && password && (
              <div className="mt-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <p className="text-sm font-semibold text-slate-700 mb-3">Password Requirements:</p>
                <div className="space-y-2">
                  {passwordRequirements.map((req, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      {req.met ? (
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0" />
                      )}
                      <span className={`text-sm ${req.met ? 'text-green-700 font-medium' : 'text-red-700'}`}>
                        {req.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {password && !isPasswordValid && !showPasswordRequirements && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" />
                Password does not meet requirements
              </p>
            )}

            {password && isPasswordValid && (
              <p className="mt-2 text-sm text-green-600 flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                Password is strong
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <Label htmlFor="confirmPassword" className="text-slate-700 font-semibold">
              Confirm Password
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
              className={`mt-2 border-slate-300 focus:ring-cyan-500 transition-colors ${
                confirmPassword && !passwordsMatch
                  ? 'border-red-300 focus:border-red-500'
                  : 'focus:border-cyan-500'
              }`}
            />
            
            {confirmPassword && !passwordsMatch && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" />
                Passwords do not match
              </p>
            )}

            {confirmPassword && passwordsMatch && (
              <p className="mt-2 text-sm text-green-600 flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                Passwords match
              </p>
            )}
          </div>

          <Button
            type="submit"
            className={`w-full font-semibold text-lg py-3 rounded-lg transition-all ${
              isFormValid
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg hover:shadow-cyan-500/50'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!isFormValid || loading}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </Button>
        </form>

        {/* Password Tips Box */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm font-semibold text-blue-900 mb-2">💡 Password Tips:</p>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• Use a mix of uppercase and lowercase letters</li>
            <li>• Include at least one number</li>
            <li>• Avoid using personal information</li>
            <li>• Make it unique and memorable</li>
          </ul>
        </div>

        <p className="text-center mt-6 text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="text-cyan-600 font-semibold hover:text-cyan-700">
            Login here
          </Link>
        </p>
      </Card>
    </div>
  )
}
