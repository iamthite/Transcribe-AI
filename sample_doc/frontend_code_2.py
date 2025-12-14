# ============================================
# FILE: frontend/src/types/index.ts
# ============================================
export interface User {
  id: string
  email: string
  full_name: string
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

# ============================================
# FILE: frontend/src/utils/cn.ts
# ============================================
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

# ============================================
# FILE: frontend/src/utils/formatters.ts
# ============================================
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`
}

export const formatDate = (date: string | Date): string => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

# ============================================
# FILE: frontend/src/store/authStore.ts
# ============================================
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  setAuth: (user: User, token: string) => void
  logout: () => void
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      setAuth: (user, token) => set({
        user,
        token,
        isAuthenticated: true
      }),
      
      logout: () => set({
        user: null,
        token: null,
        isAuthenticated: false
      }),
      
      setUser: (user) => set({ user })
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
)

# ============================================
# FILE: frontend/src/store/uiStore.ts
# ============================================
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UIState {
  theme: 'light' | 'dark' | 'system'
  sidebarOpen: boolean
  setTheme: (theme: 'light' | 'dark' | 'system') => void
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'system',
      sidebarOpen: true,
      setTheme: (theme) => set({ theme }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open })
    }),
    {
      name: 'ui-storage'
    }
  )
)

# ============================================
# FILE: frontend/src/services/api.ts
# ============================================
import axios from 'axios'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
      toast.error('Session expired. Please login again.')
    } else if (error.response?.data?.message) {
      toast.error(error.response.data.message)
    } else {
      toast.error('An error occurred. Please try again.')
    }
    return Promise.reject(error)
  }
)

export default api

# ============================================
# FILE: frontend/src/services/auth.service.ts
# ============================================
import api from './api'
import { User, ApiResponse } from '@/types'

interface LoginRequest {
  email: string
  password: string
}

interface RegisterRequest {
  email: string
  password: string
  full_name: string
}

interface AuthResponse {
  access_token: string
  token_type: string
  user: User
}

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/api/v1/auth/login', data)
    return response.data.data
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/api/v1/auth/register', data)
    return response.data.data
  },

  async logout(): Promise<void> {
    await api.post('/api/v1/auth/logout')
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get<ApiResponse<User>>('/api/v1/users/me')
    return response.data.data
  },

  async forgotPassword(email: string): Promise<void> {
    await api.post('/api/v1/auth/forgot-password', { email })
  },

  async resetPassword(token: string, password: string): Promise<void> {
    await api.post('/api/v1/auth/reset-password', { token, password })
  }
}

# ============================================
# FILE: frontend/src/services/transcription.service.ts
# ============================================
import api from './api'
import { Transcription, ApiResponse, PaginatedResponse } from '@/types'
import { AxiosProgressEvent } from 'axios'

interface UploadOptions {
  onUploadProgress?: (progressEvent: AxiosProgressEvent) => void
}

export const transcriptionService = {
  async upload(file: File, options?: UploadOptions): Promise<Transcription> {
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await api.post<ApiResponse<Transcription>>(
      '/api/v1/transcriptions/upload',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: options?.onUploadProgress
      }
    )
    return response.data.data
  },

  async getAll(page = 1, size = 10): Promise<PaginatedResponse<Transcription>> {
    const response = await api.get<ApiResponse<PaginatedResponse<Transcription>>>(
      '/api/v1/transcriptions',
      { params: { page, size } }
    )
    return response.data.data
  },

  async getById(id: string): Promise<Transcription> {
    const response = await api.get<ApiResponse<Transcription>>(`/api/v1/transcriptions/${id}`)
    return response.data.data
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/api/v1/transcriptions/${id}`)
  },

  async update(id: string, data: Partial<Transcription>): Promise<Transcription> {
    const response = await api.put<ApiResponse<Transcription>>(
      `/api/v1/transcriptions/${id}`,
      data
    )
    return response.data.data
  }
}

# ============================================
# FILE: frontend/src/services/document.service.ts
# ============================================
import api from './api'
import { Document, ApiResponse } from '@/types'

interface GenerateDocumentRequest {
  transcription_id: string
  format: 'pdf' | 'docx' | 'ppt' | 'txt' | 'md'
  include_summary?: boolean
  include_timestamps?: boolean
}

export const documentService = {
  async generate(data: GenerateDocumentRequest): Promise<Document> {
    const response = await api.post<ApiResponse<Document>>('/api/v1/documents/generate', data)
    return response.data.data
  },

  async download(id: string): Promise<Blob> {
    const response = await api.get(`/api/v1/documents/${id}/download`, {
      responseType: 'blob'
    })
    return response.data
  },

  async getAll(transcriptionId: string): Promise<Document[]> {
    const response = await api.get<ApiResponse<Document[]>>(
      `/api/v1/documents?transcription_id=${transcriptionId}`
    )
    return response.data.data
  }
}