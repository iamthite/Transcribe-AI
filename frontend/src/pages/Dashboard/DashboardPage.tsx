import { useQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/card'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'
import { transcriptionService } from '@/services/transcription.service'
import { BarChart3, FileText, Clock, Zap, TrendingUp, ArrowRight, Activity, Download, Plus, Settings, AlertCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const { data: transcriptions, isLoading } = useQuery({
    queryKey: ['transcriptions'],
    queryFn: () => transcriptionService.getAll(1),
  })

  if (isLoading) return <LoadingSpinner />

  const stats = {
    totalTranscriptions: transcriptions?.items?.length || 0,
    totalMinutes: (transcriptions?.items?.length || 0) * 45,
    documentsGenerated: Math.floor((transcriptions?.items?.length || 0) * 0.6),
    monthlyUsage: Math.round(Math.random() * 100) + '%',
  }

  const recentItems = transcriptions?.items?.slice(0, 5) || []

  return (
    <div className="space-y-8 pb-8">
      {/* Dashboard Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
            Your <span className="text-[#7c3aed]">Transcription Dashboard</span>
          </h1>
          <p className="text-gray-400 text-lg">Manage, analyze, and download your transcriptions with ease</p>
        </div>
      </div>

      {/* Stats Grid - Enhanced */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat Card 1 */}
        <Card className="relative overflow-hidden p-6 bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#7c3aed]/30 hover:border-[#7c3aed]/60 hover:shadow-lg hover:shadow-[#7c3aed]/20 transition-all group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#7c3aed]/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Transcriptions</p>
              <div className="p-2 bg-[#7c3aed]/20 rounded-lg group-hover:bg-[#7c3aed]/30 transition-colors">
                <FileText className="w-5 h-5 text-[#7c3aed]" />
              </div>
            </div>
            <div>
              <p className="text-4xl font-black text-white">{stats.totalTranscriptions}</p>
              <p className="text-gray-500 text-xs mt-1">Total processed</p>
            </div>
          </div>
        </Card>

        {/* Stat Card 2 */}
        <Card className="relative overflow-hidden p-6 bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#06b6d4]/30 hover:border-[#06b6d4]/60 hover:shadow-lg hover:shadow-[#06b6d4]/20 transition-all group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#06b6d4]/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Minutes</p>
              <div className="p-2 bg-[#06b6d4]/20 rounded-lg group-hover:bg-[#06b6d4]/30 transition-colors">
                <Clock className="w-5 h-5 text-[#06b6d4]" />
              </div>
            </div>
            <div>
              <p className="text-4xl font-black text-white">{stats.totalMinutes}</p>
              <p className="text-gray-500 text-xs mt-1">Total transcribed</p>
            </div>
          </div>
        </Card>

        {/* Stat Card 3 */}
        <Card className="relative overflow-hidden p-6 bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#10b981]/30 hover:border-[#10b981]/60 hover:shadow-lg hover:shadow-[#10b981]/20 transition-all group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#10b981]/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Documents</p>
              <div className="p-2 bg-[#10b981]/20 rounded-lg group-hover:bg-[#10b981]/30 transition-colors">
                <Download className="w-5 h-5 text-[#10b981]" />
              </div>
            </div>
            <div>
              <p className="text-4xl font-black text-white">{stats.documentsGenerated}</p>
              <p className="text-gray-500 text-xs mt-1">Generated</p>
            </div>
          </div>
        </Card>

        {/* Stat Card 4 */}
        <Card className="relative overflow-hidden p-6 bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#f97316]/30 hover:border-[#f97316]/60 hover:shadow-lg hover:shadow-[#f97316]/20 transition-all group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#f97316]/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Usage</p>
              <div className="p-2 bg-[#f97316]/20 rounded-lg group-hover:bg-[#f97316]/30 transition-colors">
                <BarChart3 className="w-5 h-5 text-[#f97316]" />
              </div>
            </div>
            <div>
              <p className="text-4xl font-black text-white">{stats.monthlyUsage}</p>
              <p className="text-gray-500 text-xs mt-1">Monthly quota</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Transcriptions Section */}
      <Card className="p-8 bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#7c3aed]/30 hover:border-[#7c3aed]/50 transition-all">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
              <Activity className="w-6 h-6 text-[#7c3aed]" />
              Recent Activity
            </h2>
            <p className="text-gray-400 text-sm">Your latest transcriptions and documents</p>
          </div>
          <Link to="/transcriptions">
            <Button className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold shadow-lg shadow-[#7c3aed]/30">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {recentItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-flex p-4 bg-[#7c3aed]/10 rounded-full mb-4">
              <Zap className="w-8 h-8 text-[#7c3aed]" />
            </div>
            <p className="text-gray-400 text-lg font-semibold mb-2">No transcriptions yet</p>
            <p className="text-gray-500 mb-6">Start by uploading your first audio or video file</p>
            <Link to="/transcriptions/new">
              <Button className="bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] hover:from-[#6d28d9] hover:to-[#5b21b6] text-white font-bold px-8 py-3 shadow-lg shadow-[#7c3aed]/30">
                <Plus className="w-4 h-4 mr-2" />
                Create First Transcription
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentItems.map((item: any) => (
              <Link key={item.id} to={`/transcriptions/${item.id}`}>
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#16182a]/50 to-[#16182a] border border-[#7c3aed]/20 rounded-lg hover:border-[#7c3aed]/50 hover:bg-gradient-to-r hover:from-[#16182a]/80 hover:to-[#16182a]/50 transition-all group cursor-pointer">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="p-3 bg-[#7c3aed]/20 rounded-lg group-hover:bg-[#7c3aed]/30 transition-colors">
                      <FileText className="w-5 h-5 text-[#7c3aed]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-white truncate">{item.file_name}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                        <span>{new Date(item.created_at).toLocaleDateString()}</span>
                        <span className="text-[#10b981]">✓ Completed</span>
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-[#7c3aed] transition-colors flex-shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </Card>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Quick Upload */}
        <Card className="p-6 bg-gradient-to-br from-[#7c3aed]/20 to-[#1a1f35] border border-[#7c3aed]/30 hover:border-[#7c3aed]/60 transition-all group cursor-pointer h-full">
          <div className="space-y-4 h-full flex flex-col">
            <div className="inline-flex p-3 bg-[#7c3aed]/30 rounded-lg group-hover:bg-[#7c3aed]/40 transition-colors w-fit">
              <Zap className="w-6 h-6 text-[#7c3aed]" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-2">New Transcription</h3>
              <p className="text-gray-400 text-sm mb-4">Upload and transcribe audio or video files instantly</p>
            </div>
            <Link to="/transcriptions/new" className="w-full">
              <Button className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold w-full">
                <Plus className="w-4 h-4 mr-2" />
                Start Now
              </Button>
            </Link>
          </div>
        </Card>

        {/* Analytics */}
        <Card className="p-6 bg-gradient-to-br from-[#06b6d4]/20 to-[#1a1f35] border border-[#06b6d4]/30 hover:border-[#06b6d4]/60 transition-all group cursor-pointer h-full">
          <div className="space-y-4 h-full flex flex-col">
            <div className="inline-flex p-3 bg-[#06b6d4]/30 rounded-lg group-hover:bg-[#06b6d4]/40 transition-colors w-fit">
              <TrendingUp className="w-6 h-6 text-[#06b6d4]" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-2">Usage Analytics</h3>
              <p className="text-gray-400 text-sm mb-4">View detailed statistics and usage insights</p>
            </div>
            <Button className="bg-[#06b6d4] hover:bg-[#0891b2] text-white font-semibold w-full">
              View Analytics
            </Button>
          </div>
        </Card>

        {/* Settings */}
        <Card className="p-6 bg-gradient-to-br from-[#10b981]/20 to-[#1a1f35] border border-[#10b981]/30 hover:border-[#10b981]/60 transition-all group cursor-pointer h-full">
          <div className="space-y-4 h-full flex flex-col">
            <div className="inline-flex p-3 bg-[#10b981]/30 rounded-lg group-hover:bg-[#10b981]/40 transition-colors w-fit">
              <Settings className="w-6 h-6 text-[#10b981]" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-2">Settings</h3>
              <p className="text-gray-400 text-sm mb-4">Manage your account and preferences</p>
            </div>
            <Link to="/settings" className="w-full">
              <Button className="bg-[#10b981] hover:bg-[#059669] text-white font-semibold w-full">
                Configure
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Pro Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pro Tip */}
        <Card className="p-6 bg-gradient-to-r from-[#7c3aed]/20 via-[#1a1f35] to-[#1a1f35] border border-[#7c3aed]/30">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-[#7c3aed]/20 rounded-lg flex-shrink-0 mt-1">
              <Zap className="w-5 h-5 text-[#7c3aed]" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">💡 Pro Tip</h3>
              <p className="text-gray-300 text-sm">
                Upload high-quality audio files for best transcription accuracy. Our AI automatically removes background noise and enhances clarity for perfect results.
              </p>
            </div>
          </div>
        </Card>

        {/* Account Status */}
        <Card className="p-6 bg-gradient-to-r from-[#06b6d4]/20 via-[#1a1f35] to-[#1a1f35] border border-[#06b6d4]/30">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-[#06b6d4]/20 rounded-lg flex-shrink-0 mt-1">
              <AlertCircle className="w-5 h-5 text-[#06b6d4]" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">📊 Your Plan</h3>
              <p className="text-gray-300 text-sm">
                You're on the <span className="text-[#06b6d4] font-semibold">Free Plan</span>. Upgrade anytime to unlock unlimited transcriptions and advanced features.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
