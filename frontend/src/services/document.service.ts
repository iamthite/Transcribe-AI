import api from './api'
import { ApiResponse } from '@/types'

export interface Document {
  id: string
  transcription_id: string
  format: 'pdf' | 'docx' | 'pptx' | 'txt' | 'md'
  file_name: string
  file_size: number
  created_at: string
  updated_at: string
  download_url: string
}

export interface DocumentResponse {
  items: Document[]
  total: number
  page: number
  per_page: number
}

export interface GenerateDocumentRequest {
  transcription_id: string
  format: 'pdf' | 'docx' | 'pptx' | 'txt' | 'md'
  template?: string
  include_summary?: boolean
  include_timestamps?: boolean
}

export const documentService = {
  // Get all documents
  async getAll(page: number = 1, perPage: number = 10): Promise<DocumentResponse> {
    const response = await api.get<ApiResponse<DocumentResponse>>(
      `/api/v1/documents?page=${page}&per_page=${perPage}`
    )
    return response.data.data
  },

  // Get single document
  async getById(id: string): Promise<Document> {
    const response = await api.get<ApiResponse<Document>>(
      `/api/v1/documents/${id}`
    )
    return response.data.data
  },

  // Generate new document from transcription
  async generate(request: GenerateDocumentRequest): Promise<Document> {
    const response = await api.post<ApiResponse<Document>>(
      '/api/v1/documents/generate',
      request
    )
    return response.data.data
  },

  // Download document
  async download(id: string): Promise<Blob> {
    const response = await api.get(
      `/api/v1/documents/${id}/download`,
      { responseType: 'blob' }
    )
    return response.data
  },

  // Delete document
  async delete(id: string): Promise<void> {
    await api.delete(`/api/v1/documents/${id}`)
  },

  // Get document preview
  async getPreview(id: string): Promise<string> {
    const response = await api.get<ApiResponse<{ preview: string }>>(
      `/api/v1/documents/${id}/preview`
    )
    return response.data.data.preview
  },

  // Batch generate documents
  async generateBatch(transcriptionIds: string[], format: string): Promise<{ job_id: string }> {
    const response = await api.post<ApiResponse<{ job_id: string }>>(
      '/api/v1/documents/generate-batch',
      { transcription_ids: transcriptionIds, format }
    )
    return response.data.data
  },
}