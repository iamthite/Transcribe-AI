import { FileUploader } from '@/components/transcription/FileUploader'
import { Card } from '@/components/ui/card'

export default function NewTranscriptionPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">New Transcription</h1>

      <Card className="p-8">
        <h2 className="text-xl font-bold mb-6">Upload Audio or Video File</h2>
        <FileUploader />
      </Card>

      <Card className="p-6 bg-blue-50 dark:bg-blue-900/20">
        <h3 className="font-semibold mb-2">Supported Formats</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Audio: MP3, WAV, M4A, FLAC, OGG, AAC, WMA
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Video: MP4, AVI, MOV, MKV, WebM
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          Maximum file size: 2 GB
        </p>
      </Card>
    </div>
  )
}
