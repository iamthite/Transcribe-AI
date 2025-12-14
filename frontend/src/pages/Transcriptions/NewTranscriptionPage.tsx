import { useState } from 'react'
import { Upload, Zap, Lock, Edit2, Globe, Sparkles, CheckCircle2, FileAudio, Volume2, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NewTranscriptionPage() {
  const [dragActive, setDragActive] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(e.type === 'dragenter' || e.type === 'dragover')
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-black text-white mb-2">Create New Transcription</h1>
        <p className="text-gray-400 text-lg">Upload audio or video and let AI do the work</p>
      </div>

      {/* Main Upload Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <div className="lg:col-span-2">
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`relative rounded-2xl border-2 border-dashed transition-all duration-300 p-12 text-center cursor-pointer ${
              dragActive
                ? 'border-[#7c3aed] bg-[#7c3aed]/10'
                : 'border-[#7c3aed]/30 bg-[#1a1f35]/50 hover:border-[#7c3aed]/60 hover:bg-[#1a1f35]/70'
            }`}
          >
            {selectedFile ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <FileAudio className="w-16 h-16 text-[#7c3aed]" />
                </div>
                <div>
                  <p className="text-xl font-bold text-white mb-1">{selectedFile.name}</p>
                  <p className="text-gray-400">{formatFileSize(selectedFile.size)}</p>
                </div>
                <div className="flex gap-4 justify-center pt-4">
                  <Button className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-bold px-8 py-3 rounded-lg">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Start Transcription
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedFile(null)}
                    className="text-white border-[#7c3aed]/50 hover:border-[#7c3aed] hover:bg-white/5 font-semibold"
                  >
                    Change File
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <input
                  type="file"
                  onChange={handleChange}
                  className="hidden"
                  id="file-input"
                  accept="audio/*,video/*"
                />
                <label htmlFor="file-input" className="cursor-pointer space-y-4">
                  <div className="flex justify-center">
                    <Upload className="w-16 h-16 text-[#7c3aed]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white mb-2">Drag and drop your file</p>
                    <p className="text-gray-400 mb-4">or click to browse</p>
                    <p className="text-sm text-gray-500">Supports MP3, WAV, M4A, MP4, WebM and more</p>
                  </div>
                </label>
              </>
            )}
          </div>

          {/* File Format Info */}
          <div className="mt-8 p-6 bg-[#1a1f35]/50 border border-[#7c3aed]/20 rounded-xl">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <FileAudio className="w-5 h-5 text-[#7c3aed]" />
              Supported Formats
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {['MP3', 'WAV', 'M4A', 'FLAC', 'OGG', 'MP4', 'WebM', 'MOV', 'MKV'].map((format) => (
                <div
                  key={format}
                  className="px-4 py-2 bg-[#16182a] border border-[#7c3aed]/30 rounded-lg text-center text-gray-300 font-semibold hover:border-[#7c3aed] transition-colors"
                >
                  {format}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Assistant Info Card */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-[#1a1f35] to-[#16182a] border border-[#7c3aed]/30 rounded-2xl p-8 space-y-6 sticky top-24">
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#7c3aed]" />
                AI Assistant
              </h2>
              <p className="text-gray-400">Your intelligent transcription companion</p>
            </div>

            {/* Features List */}
            <div className="space-y-4 border-t border-[#7c3aed]/20 pt-6">
              <div className="flex gap-4">
                <Volume2 className="w-5 h-5 text-[#7c3aed] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Crystal Clear Quality</p>
                  <p className="text-sm text-gray-400">99.9% accuracy with noise filtering</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Globe className="w-5 h-5 text-[#7c3aed] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">50+ Languages</p>
                  <p className="text-sm text-gray-400">Automatic language detection</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Clock className="w-5 h-5 text-[#7c3aed] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Lightning Fast</p>
                  <p className="text-sm text-gray-400">Results in seconds, not hours</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Lock className="w-5 h-5 text-[#7c3aed] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Military Grade Security</p>
                  <p className="text-sm text-gray-400">End-to-end AES-256 encryption</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="border-t border-[#7c3aed]/20 pt-6 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Max File Size</span>
                <span className="font-bold text-[#7c3aed]">2 GB</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Processing Speed</span>
                <span className="font-bold text-[#7c3aed]">&lt;30s</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Output Formats</span>
                <span className="font-bold text-[#7c3aed]">5+</span>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-[#7c3aed]/10 border border-[#7c3aed]/30 rounded-lg p-4 space-y-2">
              <p className="text-sm font-semibold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#7c3aed]" />
                Pro Tip
              </p>
              <p className="text-xs text-gray-300">
                For best results, use clear audio with minimal background noise
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            icon: Zap,
            title: 'Instant Results',
            description: 'Get transcripts in seconds'
          },
          {
            icon: Edit2,
            title: 'Editable Text',
            description: 'Easy to edit and refine'
          },
          {
            icon: Globe,
            title: 'Multi-Language',
            description: 'Support for 50+ languages'
          },
          {
            icon: Lock,
            title: 'Secure & Private',
            description: 'Your data is encrypted'
          }
        ].map((benefit, idx) => {
          const Icon = benefit.icon
          return (
            <div
              key={idx}
              className="p-6 bg-[#1a1f35]/50 border border-[#7c3aed]/20 rounded-xl hover:border-[#7c3aed]/50 transition-all group hover:shadow-lg hover:shadow-[#7c3aed]/20"
            >
              <Icon className="w-8 h-8 text-[#7c3aed] mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold text-white mb-1">{benefit.title}</h3>
              <p className="text-sm text-gray-400">{benefit.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
