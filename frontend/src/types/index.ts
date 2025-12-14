export interface User {
  id: string
  email: string
  full_name: string
  name?: string
  tier: 'free' | 'premium' | 'enterprise'
  created_at: string
  avatar_url?: string
}

export interface Transcription {
  id: string
  user_id: string
  filename: string
  file_size: number
  file_url: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  language: string
  duration?: number
  transcript?: string
  summary?: string
  created_at: string
  updated_at: string
}

export interface Document {
  id: string
  transcription_id: string
  format: 'pdf' | 'docx' | 'ppt' | 'txt' | 'md'
  file_url: string
  created_at: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  size: number
  pages: number
}
