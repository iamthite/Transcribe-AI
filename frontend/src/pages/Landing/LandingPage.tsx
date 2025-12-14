import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store/authStore'
import { ChevronRight, Zap, Brain, FileText, Clock, Shield, BarChart3, Mic2 } from 'lucide-react'

export default function LandingPage() {
  const navigate = useNavigate()
  const { token } = useAuthStore()

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1f35] via-[#16182a] to-[#0f1118] text-white overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#1a1f35]/80 border-b border-[#7c3aed]/20">
        <div className="w-full px-6 py-4 flex justify-between items-center">
          {/* Logo - Left Side */}
          <button 
            onClick={() => window.scrollTo(0, 0)}
            className="flex items-center gap-2 group hover:opacity-80 transition-opacity flex-shrink-0"
          >
            <Mic2 className="w-10 h-10 text-[#7c3aed] group-hover:scale-110 transition-transform" />
            <div className="text-3xl font-black text-white">TranscribeFlow AI</div>
          </button>

          {/* Navigation Menu & Right Side - All to the right */}
          <div className="hidden md:flex items-center gap-10 ml-auto">
            {/* Navigation Menu Items */}
            <div className="flex items-center gap-8">
              <button 
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-white hover:text-[#7c3aed] font-bold transition-colors text-base"
              >
                Features
              </button>
              <button 
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-white hover:text-[#7c3aed] font-bold transition-colors text-base"
              >
                How It Works
              </button>
              <button 
                onClick={() => document.getElementById('guide')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-white hover:text-[#7c3aed] font-bold transition-colors text-base"
              >
                Guide
              </button>
              <a 
                href="#pricing"
                className="text-white hover:text-[#7c3aed] font-bold transition-colors text-base"
              >
                Pricing
              </a>
            </div>

            {/* Divider */}
            <div className="w-px h-6 bg-white/20"></div>

            {/* Right Side Buttons */}
            <div className="flex items-center gap-4">
              {token ? (
                <Button 
                  onClick={() => navigate('/dashboard')}
                  className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold text-base px-7 py-3 rounded-lg transition-all"
                >
                  Dashboard
                </Button>
              ) : (
                <>
                  <Button 
                    variant="ghost" 
                    onClick={() => navigate('/login')}
                    className="text-white hover:text-[#7c3aed] font-bold hover:bg-white/10 px-6 py-3 text-base"
                  >
                    Login
                  </Button>
                  <Button 
                    onClick={() => navigate('/register')}
                    className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold px-6 py-2.5 rounded-lg transition-all"
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative">
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#7c3aed]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#7c3aed]/5 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-[#7c3aed]/5 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob animation-delay-4000"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-[#7c3aed]/20 border border-[#7c3aed]/50 rounded-full">
            <span className="text-sm font-semibold text-[#7c3aed]">🎯 Advanced AI Technology</span>
          </div>
          
          <h1 className="text-7xl font-black mb-8 leading-tight">
            Professional AI-Powered
            <br />
            <span className="text-[#7c3aed]">
              Transcription & Summarization
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Transform your audio and video files into accurate, searchable transcripts in just seconds. 
            Leverage cutting-edge artificial intelligence to automatically generate intelligent summaries, 
            extract critical insights, and produce professional-quality documents—all powered by advanced machine learning algorithms.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              onClick={() => navigate(token ? '/dashboard' : '/register')}
              className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold text-xl px-12 py-4 rounded-lg shadow-lg shadow-[#7c3aed]/50 hover:shadow-[#7c3aed]/75 transition-all"
            >
              Get Started Free
              <ChevronRight className="ml-2 w-6 h-6" />
            </Button>
            <Button 
              onClick={() => navigate('/login')}
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-xl px-12 py-4 rounded-lg transition-all"
            >
              Sign In
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto text-sm">
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="text-4xl font-bold text-[#7c3aed] mb-2">99.9%</div>
              <div className="text-gray-300">Accuracy Rate</div>
              <p className="text-xs text-gray-400 mt-2">Industry-leading precision</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="text-4xl font-bold text-[#7c3aed] mb-2">&lt;30s</div>
              <div className="text-gray-300">Processing Speed</div>
              <p className="text-xs text-gray-400 mt-2">Lightning-fast results</p>
            </div>
            <div className="flex flex-col items-center p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="text-4xl font-bold text-[#7c3aed] mb-2">50+</div>
              <div className="text-gray-300">Languages</div>
              <p className="text-xs text-gray-400 mt-2">Global support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="relative py-32 bg-gradient-to-b from-transparent via-[#1a1f35]/50 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Everything you need to transcribe, analyze, and generate professional documents with ease
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Feature 1 */}
            <div className="group p-8 bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#7c3aed]/20 rounded-2xl hover:border-[#7c3aed]/50 hover:shadow-lg hover:shadow-[#7c3aed]/20 transition-all">
              <div className="w-14 h-14 bg-[#7c3aed] rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Advanced Transcription</h3>
              <p className="text-gray-300 mb-4 text-lg">
                Convert audio and video files into crystal-clear, searchable transcripts using state-of-the-art AI technology.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Real-time transcription with speaker identification
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Automatic timestamps for easy navigation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Support for 50+ languages and dialects
                </li>
              </ul>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#7c3aed]/20 rounded-2xl hover:border-[#7c3aed]/50 hover:shadow-lg hover:shadow-[#7c3aed]/20 transition-all">
              <div className="w-14 h-14 bg-[#7c3aed] rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Intelligent Summarization</h3>
              <p className="text-gray-300 mb-4 text-lg">
                Get AI-powered summaries that capture the essence of long conversations in seconds.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Extract key points and important concepts
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Customizable summary length and detail level
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Action items and decision highlights
                </li>
              </ul>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#7c3aed]/20 rounded-2xl hover:border-[#7c3aed]/50 hover:shadow-lg hover:shadow-[#7c3aed]/20 transition-all">
              <div className="w-14 h-14 bg-[#7c3aed] rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Document Generation</h3>
              <p className="text-gray-300 mb-4 text-lg">
                Export transcripts in multiple professional formats with custom formatting and branding.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  PDF, Word, PowerPoint, and Markdown export
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Professional templates and custom styling
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Batch processing for multiple files
                </li>
              </ul>
            </div>

            {/* Feature 4 */}
            <div className="group p-8 bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#7c3aed]/20 rounded-2xl hover:border-[#7c3aed]/50 hover:shadow-lg hover:shadow-[#7c3aed]/20 transition-all">
              <div className="w-14 h-14 bg-[#7c3aed] rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Advanced Analytics</h3>
              <p className="text-gray-300 mb-4 text-lg">
                Track your transcription usage, processing metrics, and productivity insights.
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Detailed usage statistics and reports
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Performance metrics and quality analysis
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7c3aed] rounded-full"></span>
                  Team collaboration insights
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div id="how-it-works" className="relative py-32 bg-gradient-to-b from-transparent to-[#1a1f35]/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-4">How It Works</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Get started in just three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#7c3aed] rounded-full flex items-center justify-center mb-6 text-3xl font-bold text-white shadow-lg shadow-[#7c3aed]/50">
                  1
                </div>
                <h3 className="text-2xl font-bold mb-3">Upload Your File</h3>
                <p className="text-gray-300 text-lg">
                  Upload audio or video files up to 2GB. Supports MP3, WAV, MP4, and more formats.
                </p>
              </div>
              <div className="hidden md:block absolute top-20 -right-12 text-[#7c3aed]/40 text-4xl">→</div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#7c3aed] rounded-full flex items-center justify-center mb-6 text-3xl font-bold text-white shadow-lg shadow-[#7c3aed]/50">
                  2
                </div>
                <h3 className="text-2xl font-bold mb-3">AI Processing</h3>
                <p className="text-gray-300 text-lg">
                  Advanced AI instantly analyzes and transcribes your content with 99.9% accuracy.
                </p>
              </div>
              <div className="hidden md:block absolute top-20 -right-12 text-[#7c3aed]/40 text-4xl">→</div>
            </div>

            {/* Step 3 */}
            <div>
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#7c3aed] rounded-full flex items-center justify-center mb-6 text-3xl font-bold text-white shadow-lg shadow-[#7c3aed]/50">
                  3
                </div>
                <h3 className="text-2xl font-bold mb-3">Download & Share</h3>
                <p className="text-gray-300 text-lg">
                  Export in your preferred format and share with your team instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Guide Section */}
      <div id="guide" className="relative py-32 bg-gradient-to-b from-[#1a1f35]/50 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-4">Getting Started Guide</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Learn how to make the most of TranscribeFlow AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Guide Item 1 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#7c3aed]">
                  <Clock className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Quick Start (5 Minutes)</h3>
                <p className="text-gray-300 text-lg mb-3">
                  Create your account, upload your first file, and get your first transcript instantly.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li>• Sign up and verify your email</li>
                  <li>• Upload an audio or video file</li>
                  <li>• Wait for AI processing to complete</li>
                </ul>
              </div>
            </div>

            {/* Guide Item 2 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#7c3aed]">
                  <Brain className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Best Practices</h3>
                <p className="text-gray-300 text-lg mb-3">
                  Follow these tips to get the best transcription and summarization results.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li>• Use high-quality audio files for accuracy</li>
                  <li>• Select the correct language before processing</li>
                  <li>• Review and edit transcripts as needed</li>
                </ul>
              </div>
            </div>

            {/* Guide Item 3 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#7c3aed]">
                  <FileText className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Document Export</h3>
                <p className="text-gray-300 text-lg mb-3">
                  Learn how to export and format your transcripts for different purposes.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li>• Choose appropriate export format</li>
                  <li>• Apply professional templates</li>
                  <li>• Share with your team seamlessly</li>
                </ul>
              </div>
            </div>

            {/* Guide Item 4 */}
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#7c3aed]">
                  <Shield className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Security & Privacy</h3>
                <p className="text-gray-300 text-lg mb-3">
                  Your data is protected with enterprise-grade security measures.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li>• AES-256 end-to-end encryption</li>
                  <li>• GDPR and SOC 2 compliant</li>
                  <li>• 99.99% uptime guarantee</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-24 bg-gradient-to-r from-[#7c3aed]/20 via-[#1a1f35] to-[#7c3aed]/10 border-t border-[#7c3aed]/20 border-b border-[#7c3aed]/20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of professionals using TranscribeFlow AI for accurate transcription and document generation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              onClick={() => navigate(token ? '/dashboard' : '/register')}
              className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold text-lg px-10 py-4 rounded-lg shadow-lg shadow-[#7c3aed]/50 transition-all"
            >
              Start Free Trial
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              onClick={() => navigate('/login')}
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-lg px-10 py-4 rounded-lg transition-all"
            >
              Sign In to Account
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1a1f35]/50 border-t border-[#7c3aed]/10 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-[#7c3aed]">TranscribeFlow AI</h3>
              <p className="text-gray-400">
                Professional AI-powered transcription and document generation for modern teams.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#7c3aed] transition">Features</a></li>
                <li><a href="#" className="hover:text-[#7c3aed] transition">Pricing</a></li>
                <li><a href="#" className="hover:text-[#7c3aed] transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#7c3aed] transition">About</a></li>
                <li><a href="#" className="hover:text-[#7c3aed] transition">Blog</a></li>
                <li><a href="#" className="hover:text-[#7c3aed] transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#7c3aed] transition">Privacy</a></li>
                <li><a href="#" className="hover:text-[#7c3aed] transition">Terms</a></li>
                <li><a href="#" className="hover:text-[#7c3aed] transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#7c3aed]/10 pt-8 text-center text-gray-400">
            <p>&copy; 2025 TranscribeFlow AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
