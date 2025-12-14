import { useParams } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/common/LoadingSpinner'

export default function TranscriptionDetailPage() {
  const { id } = useParams()
  const loading = false // TODO: Fetch transcription details

  if (loading) return <LoadingSpinner />

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Transcription Details</h1>
        <Button>Generate Document</Button>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Transcript</h2>
        <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded">
          <p className="text-slate-600 dark:text-slate-400">
            Transcript content will be displayed here...
          </p>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Summary</h2>
        <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded">
          <p className="text-slate-600 dark:text-slate-400">
            Summary will be displayed here...
          </p>
        </div>
      </Card>
    </div>
  )
}
