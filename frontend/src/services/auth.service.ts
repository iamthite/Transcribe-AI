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
  async login(email: string, password: string): Promise<{ token: string; user: User }> {
    const response = await api.post<ApiResponse<AuthResponse>>('/api/v1/auth/login', {
      email,
      password
    })
    const data = response.data.data
    return {
      token: data.access_token,
      user: data.user
    }
  },

  async register(email: string, password: string, fullName: string): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/api/v1/auth/register', {
      email,
      password,
      full_name: fullName
    })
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
