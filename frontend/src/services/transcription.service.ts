import api from './api'
import { ApiResponse } from '@/types'

export interface Transcription {
  id: string
  file_name: string
  file_type: string
  file_size: number
  status: 'processing' | 'completed' | 'failed'
  transcript: string
  summary: string
  created_at: string
  updated_at: string
  processing_time?: number
  accuracy?: number
}

export interface TranscriptionResponse {
  items: Transcription[]
  total: number
  page: number
  per_page: number
}

export const transcriptionService = {
  // Get all transcriptions with pagination
  async getAll(page: number = 1, perPage: number = 10): Promise<TranscriptionResponse> {
    const response = await api.get<ApiResponse<TranscriptionResponse>>(
      `/api/v1/transcriptions?page=${page}&per_page=${perPage}`
    )
    return response.data.data
  },

  // Get single transcription by ID
  async getById(id: string): Promise<Transcription> {
    const response = await api.get<ApiResponse<Transcription>>(
      `/api/v1/transcriptions/${id}`
    )
    return response.data.data
  },

  // Upload and create new transcription
  async upload(file: File): Promise<Transcription> {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post<ApiResponse<Transcription>>(
      '/api/v1/transcriptions/upload',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return response.data.data
  },

  // Delete transcription
  async delete(id: string): Promise<void> {
    await api.delete(`/api/v1/transcriptions/${id}`)
  },

  // Update transcription
  async update(id: string, data: Partial<Transcription>): Promise<Transcription> {
    const response = await api.put<ApiResponse<Transcription>>(
      `/api/v1/transcriptions/${id}`,
      data
    )
    return response.data.data
  },

  // Get transcription summary
  async getSummary(id: string): Promise<string> {
    const response = await api.get<ApiResponse<{ summary: string }>>(
      `/api/v1/transcriptions/${id}/summary`
    )
    return response.data.data.summary
  },

  // Export transcription
  async export(id: string, format: 'pdf' | 'docx' | 'txt' | 'md'): Promise<Blob> {
    const response = await api.get(
      `/api/v1/transcriptions/${id}/export?format=${format}`,
      { responseType: 'blob' }
    )
    return response.data
  },
}