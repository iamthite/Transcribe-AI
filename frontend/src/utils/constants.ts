// Application constants

export const APP_NAME = 'TranscribeFlow AI'
export const APP_VERSION = '1.0.0'
export const APP_DESCRIPTION = 'Professional AI-Powered Transcription & Document Generation Platform'

// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
export const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 30000

// File Upload Configuration
export const MAX_FILE_SIZE = 2 * 1024 * 1024 * 1024 // 2GB
export const CHUNK_SIZE = 1024 * 1024 // 1MB

export const ALLOWED_AUDIO_FORMATS = [
  'audio/mpeg',
  'audio/wav',
  'audio/mp4',
  'audio/flac',
  'audio/ogg',
  'audio/aac',
  'audio/x-ms-wma',
]

export const ALLOWED_VIDEO_FORMATS = [
  'video/mp4',
  'video/x-msvideo',
  'video/quicktime',
  'video/x-matroska',
  'video/webm',
]

export const ALLOWED_EXTENSIONS = [
  '.mp3', '.wav', '.m4a', '.flac', '.ogg', '.aac', '.wma',
  '.mp4', '.avi', '.mov', '.mkv', '.webm',
]

// Authentication
export const TOKEN_KEY = 'auth_token'
export const USER_KEY = 'auth_user'
export const REFRESH_TOKEN_KEY = 'refresh_token'
export const AUTH_HEADER = 'Authorization'
export const TOKEN_PREFIX = 'Bearer '

// Routes
export const ROUTES = {
  PUBLIC: {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
  },
  PROTECTED: {
    DASHBOARD: '/dashboard',
    TRANSCRIPTIONS: '/transcriptions',
    NEW_TRANSCRIPTION: '/transcriptions/new',
    TRANSCRIPTION_DETAIL: '/transcriptions/:id',
    DOCUMENTS: '/documents',
    PROFILE: '/profile',
    SETTINGS: '/settings',
  },
  ERROR: {
    NOT_FOUND: '/404',
  },
}

// Status constants
export const TRANSCRIPTION_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const

export const DOCUMENT_FORMATS = {
  PDF: 'pdf',
  DOCX: 'docx',
  PPTX: 'pptx',
  TXT: 'txt',
  MD: 'md',
} as const

// Colors
export const COLORS = {
  PRIMARY: '#7c3aed',
  PRIMARY_DARK: '#6d28d9',
  PRIMARY_DARKER: '#5b21b6',
  SECONDARY: '#06b6d4',
  SUCCESS: '#10b981',
  WARNING: '#f97316',
  ERROR: '#ef4444',
  DARK_BG: '#0f1118',
  DARK_BG_2: '#1a1f35',
  DARK_BG_3: '#16182a',
  DARK_BG_4: '#2d3142',
  TEXT_WHITE: '#ffffff',
  TEXT_GRAY: '#9ca3af',
} as const

// Pagination
export const DEFAULT_PAGE_SIZE = 10
export const PAGE_SIZES = [10, 20, 50, 100]

// Debounce delays (ms)
export const DEBOUNCE_DELAYS = {
  SEARCH: 500,
  INPUT: 300,
  RESIZE: 200,
} as const

// Toast messages
export const TOAST_MESSAGES = {
  SUCCESS: 'Operation successful!',
  ERROR: 'Something went wrong!',
  LOADING: 'Loading...',
  SAVED: 'Changes saved successfully!',
  DELETED: 'Item deleted successfully!',
  COPIED: 'Copied to clipboard!',
} as const

// Time constants (in ms)
export const TIME_CONSTANTS = {
  ONE_MINUTE: 60 * 1000,
  FIVE_MINUTES: 5 * 60 * 1000,
  TEN_MINUTES: 10 * 60 * 1000,
  ONE_HOUR: 60 * 60 * 1000,
} as const

// Feature flags
export const FEATURES = {
  ANALYTICS: true,
  BATCH_PROCESSING: true,
  TEAM_COLLABORATION: false,
  ADVANCED_EXPORT: true,
  API_ACCESS: false,
} as const

// Environment
export const ENV = {
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
  isDebug: import.meta.env.VITE_DEBUG === 'true',
} as const
