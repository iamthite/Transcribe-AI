import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, File } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

interface FileUploaderProps {
  onUpload: (files: File[]) => void
  accept?: string[]
  maxSize?: number
  multiple?: boolean
}

export const FileUploader = ({ 
  onUpload, 
  accept = ['audio/*', 'video/*'],
  maxSize = 2 * 1024 * 1024 * 1024,
  multiple = true 
}: FileUploaderProps) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    onUpload(acceptedFiles)
  }, [onUpload])

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept: accept.reduce((acc, type) => ({ ...acc, [type]: [] }), {}),
    maxSize,
    multiple
  })

  return (
    <div
      {...getRootProps()}
      className={cn(
        "border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors",
        isDragActive ? "border-primary bg-primary/5" : "border-gray-300 hover:border-primary/50"
      )}
    >
      <input {...getInputProps()} />
      <Upload className="mx-auto h-16 w-16 text-gray-400 mb-4" />
      
      {isDragActive ? (
        <p className="text-lg font-medium">Drop files here...</p>
      ) : (
        <>
          <p className="text-lg font-medium mb-2">
            Drag & drop files here, or click to select
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Supports audio (MP3, WAV, M4A) and video (MP4, MOV, AVI) files up to 2GB
          </p>
        </>
      )}
      
      <Button variant="outline" type="button">
        <File className="mr-2 h-4 w-4" />
        Select Files
      </Button>

      {fileRejections.length > 0 && (
        <div className="mt-4 text-sm text-destructive">
          {fileRejections[0].errors[0].message}
        </div>
      )}
    </div>
  )
}
