import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function DocumentsPage() {
  const documents = [] // TODO: Fetch documents from API

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Documents</h1>
      </div>

      {documents.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-slate-500 mb-4">No documents generated yet</p>
          <Button>Generate Document</Button>
        </Card>
      ) : (
        <div className="grid gap-4">
          {/* TODO: Render documents list */}
        </div>
      )}
    </div>
  )
}
