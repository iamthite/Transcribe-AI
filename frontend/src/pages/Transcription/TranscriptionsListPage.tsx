import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

export default function TranscriptionsListPage() {
  const navigate = useNavigate()

  // TODO: Fetch transcriptions from API
  const transcriptions = []

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Transcriptions</h1>
        <Button onClick={() => navigate('/transcriptions/new')}>
          + New Transcription
        </Button>
      </div>

      {transcriptions.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-slate-500 mb-4">No transcriptions yet</p>
          <Button onClick={() => navigate('/transcriptions/new')}>
            Create First Transcription
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4">
          {/* TODO: Render transcription list */}
        </div>
      )}
    </div>
  )
}
