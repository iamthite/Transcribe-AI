# TranscribeFlow AI - Frontend Documentation 🎨

> **Modern React Application with TypeScript, Tailwind CSS & Shadcn/ui**

[![React](https://img.shields.io/badge/React-18.3+-61DAFB.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4+-38B2AC.svg)](https://tailwindcss.com/)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Building for Production](#building-for-production)
- [UI Components](#ui-components)
- [State Management](#state-management)
- [Routing](#routing)
- [API Integration](#api-integration)
- [Authentication](#authentication)
- [File Upload](#file-upload)
- [Real-Time Updates](#real-time-updates)
- [Theming](#theming)
- [Testing](#testing)
- [Deployment](#deployment)
- [Performance Optimization](#performance-optimization)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

The TranscribeFlow AI frontend is a modern, responsive web application built with React 18, TypeScript, and Tailwind CSS. It provides an intuitive user interface for:

- **User Authentication**: Secure login, registration, and profile management
- **File Upload**: Drag-and-drop interface for audio/video files
- **Real-Time Processing**: Live updates on transcription progress
- **Rich Text Editor**: Edit and refine transcriptions
- **Document Generation**: Create and download documents in multiple formats
- **Search & Filter**: Advanced search across transcriptions
- **Dashboard Analytics**: Usage statistics and insights
- **Responsive Design**: Optimized for desktop, tablet, and mobile

---

## ✨ Features

### 🎨 User Interface

#### Landing Page
- Hero section with animated background
- Feature showcase with icons and descriptions
- Pricing tiers comparison
- Call-to-action buttons
- Testimonials section
- FAQ accordion
- Footer with links

#### Authentication
- Modern login/register forms with validation
- Social authentication (Google, Microsoft)
- Password strength indicator
- Email verification flow
- Password reset functionality
- Remember me option
- Two-factor authentication (optional)

#### Dashboard
- Overview statistics cards
- Recent transcriptions list
- Usage charts and graphs
- Quick actions menu
- Notifications center
- Profile settings

#### Transcription Interface
- File upload zone with drag-and-drop
- File format detection
- Multiple file selection
- Upload progress bars
- Real-time status updates
- WebSocket connection for live updates
- Transcript viewer with timestamps
- Speaker identification labels
- Search within transcript
- Export options

#### Document Generator
- Template selection
- Format chooser (PDF, DOCX, PPT, TXT, MD)
- Custom branding options
- Preview before download
- Batch export
- Sharing options

### 🚀 Advanced Features

- **Dark/Light Mode**: System preference detection
- **Keyboard Shortcuts**: Power user navigation
- **Offline Support**: Service worker for offline access
- **PWA**: Installable as progressive web app
- **Accessibility**: WCAG 2.1 AA compliant
- **Internationalization**: Multi-language support (i18n)
- **Analytics**: User behavior tracking
- **Error Boundaries**: Graceful error handling
- **Loading States**: Skeleton loaders and spinners
- **Infinite Scroll**: Pagination for long lists

---

## 🛠️ Technology Stack

### Core Framework
- **React 18.3+**: UI library with concurrent features
- **TypeScript 5.0+**: Type-safe JavaScript
- **Vite 5.0+**: Fast build tool and dev server
- **React Router 6**: Client-side routing
- **React Hook Form**: Form validation and management
- **Zod**: Schema validation

### UI & Styling
- **Tailwind CSS 3.4+**: Utility-first CSS framework
- **Shadcn/ui**: High-quality React components
- **Radix UI**: Accessible component primitives
- **Framer Motion**: Animation library
- **Lucide React**: Icon library
- **Recharts**: Data visualization
- **React Hot Toast**: Toast notifications

### State Management
- **Zustand**: Lightweight state management
- **TanStack Query (React Query)**: Server state management
- **Context API**: React's built-in state sharing

### API & Data
- **Axios**: HTTP client with interceptors
- **Socket.io Client**: Real-time WebSocket
- **SWR**: Data fetching hooks (alternative)
- **React Query**: Caching and synchronization

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Husky**: Git hooks
- **Lint-staged**: Pre-commit checks
- **TypeScript ESLint**: TypeScript linting
- **Vitest**: Unit testing
- **Testing Library**: Component testing
- **Playwright**: E2E testing

### Build & Deployment
- **Vite**: Build optimization
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixes
- **Terser**: JavaScript minification
- **Azure Static Web Apps**: Hosting
- **Cloudflare CDN**: Content delivery

---

## 📁 Project Structure

```
frontend/
├── public/                           # Static assets
│   ├── favicon.ico
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json                 # PWA manifest
│   └── robots.txt
│
├── src/
│   ├── assets/                       # Images, fonts, etc.
│   │   ├── images/
│   │   ├── fonts/
│   │   └── animations/
│   │
│   ├── components/                   # Reusable components
│   │   ├── ui/                       # Shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── select.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── table.tsx
│   │   │   └── ... (other UI components)
│   │   │
│   │   ├── layout/                   # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── MainLayout.tsx
│   │   │
│   │   ├── auth/                     # Authentication components
│   │   │   ├── LoginForm.tsx
│   │   │   ├── RegisterForm.tsx
│   │   │   ├── ForgotPasswordForm.tsx
│   │   │   ├── ResetPasswordForm.tsx
│   │   │   └── AuthGuard.tsx
│   │   │
│   │   ├── transcription/            # Transcription components
│   │   │   ├── FileUploader.tsx
│   │   │   ├── TranscriptViewer.tsx
│   │   │   ├── TranscriptEditor.tsx
│   │   │   ├── TimestampList.tsx
│   │   │   ├── SpeakerLabel.tsx
│   │   │   ├── ProgressIndicator.tsx
│   │   │   └── TranscriptionCard.tsx
│   │   │
│   │   ├── document/                 # Document components
│   │   │   ├── DocumentGenerator.tsx
│   │   │   ├── FormatSelector.tsx
│   │   │   ├── TemplateSelector.tsx
│   │   │   ├── DocumentPreview.tsx
│   │   │   └── ExportOptions.tsx
│   │   │
│   │   ├── dashboard/                # Dashboard components
│   │   │   ├── StatsCard.tsx
│   │   │   ├── UsageChart.tsx
│   │   │   ├── RecentActivity.tsx
│   │   │   ├── QuickActions.tsx
│   │   │   └── NotificationsPanel.tsx
│   │   │
│   │   ├── search/                   # Search components
│   │   │   ├── SearchBar.tsx
│   │   │   ├── SearchResults.tsx
│   │   │   ├── FilterPanel.tsx
│   │   │   └── SearchSuggestions.tsx
│   │   │
│   │   └── common/                   # Common components
│   │       ├── LoadingSpinner.tsx
│   │       ├── ErrorBoundary.tsx
│   │       ├── EmptyState.tsx
│   │       ├── ConfirmDialog.tsx
│   │       ├── Avatar.tsx
│   │       ├── Badge.tsx
│   │       └── Tooltip.tsx
│   │
│   ├── pages/                        # Page components
│   │   ├── Landing/
│   │   │   ├── LandingPage.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── FeaturesSection.tsx
│   │   │   ├── PricingSection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   └── FAQSection.tsx
│   │   │
│   │   ├── Auth/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   ├── ForgotPasswordPage.tsx
│   │   │   └── ResetPasswordPage.tsx
│   │   │
│   │   ├── Dashboard/
│   │   │   ├── DashboardPage.tsx
│   │   │   └── AnalyticsPage.tsx
│   │   │
│   │   ├── Transcription/
│   │   │   ├── NewTranscriptionPage.tsx
│   │   │   ├── TranscriptionsListPage.tsx
│   │   │   ├── TranscriptionDetailPage.tsx
│   │   │   └── EditTranscriptionPage.tsx
│   │   │
│   │   ├── Documents/
│   │   │   ├── DocumentsPage.tsx
│   │   │   └── GenerateDocumentPage.tsx
│   │   │
│   │   ├── Profile/
│   │   │   ├── ProfilePage.tsx
│   │   │   ├── SettingsPage.tsx
│   │   │   └── SubscriptionPage.tsx
│   │   │
│   │   ├── Search/
│   │   │   └── SearchPage.tsx
│   │   │
│   │   └── Error/
│   │       ├── NotFoundPage.tsx
│   │       └── ErrorPage.tsx
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── useAuth.ts                # Authentication hook
│   │   ├── useTranscription.ts       # Transcription operations
│   │   ├── useDocumentGenerator.ts   # Document generation
│   │   ├── useFileUpload.ts          # File upload handling
│   │   ├── useWebSocket.ts           # WebSocket connection
│   │   ├── useDebounce.ts            # Debounce utility
│   │   ├── useLocalStorage.ts        # Local storage hook
│   │   ├── useMediaQuery.ts          # Responsive design
│   │   ├── useClickOutside.ts        # Click outside detection
│   │   └── useTheme.ts               # Theme management
│   │
│   ├── services/                     # API service layer
│   │   ├── api.ts                    # Axios instance
│   │   ├── auth.service.ts           # Auth API calls
│   │   ├── user.service.ts           # User API calls
│   │   ├── transcription.service.ts  # Transcription API calls
│   │   ├── document.service.ts       # Document API calls
│   │   ├── search.service.ts         # Search API calls
│   │   └── websocket.service.ts      # WebSocket service
│   │
│   ├── store/                        # State management
│   │   ├── index.ts                  # Store configuration
│   │   ├── authStore.ts              # Auth state
│   │   ├── transcriptionStore.ts     # Transcription state
│   │   ├── uiStore.ts                # UI state (theme, sidebar)
│   │   └── notificationStore.ts      # Notifications state
│   │
│   ├── utils/                        # Utility functions
│   │   ├── formatters.ts             # Data formatting
│   │   ├── validators.ts             # Validation functions
│   │   ├── constants.ts              # App constants
│   │   ├── helpers.ts                # Helper functions
│   │   ├── time.ts                   # Time utilities
│   │   └── file.ts                   # File utilities
│   │
│   ├── types/                        # TypeScript types
│   │   ├── user.types.ts
│   │   ├── transcription.types.ts
│   │   ├── document.types.ts
│   │   ├── api.types.ts
│   │   └── index.ts
│   │
│   ├── styles/                       # Global styles
│   │   ├── globals.css               # Global CSS
│   │   ├── variables.css             # CSS variables
│   │   └── animations.css            # Custom animations
│   │
│   ├── config/                       # Configuration files
│   │   ├── env.ts                    # Environment config
│   │   ├── routes.ts                 # Route definitions
│   │   └── constants.ts              # App constants
│   │
│   ├── lib/                          # Third-party library configs
│   │   ├── axios.ts                  # Axios configuration
│   │   ├── query-client.ts           # React Query config
│   │   └── socket.ts                 # Socket.io config
│   │
│   ├── App.tsx                       # Root component
│   ├── main.tsx                      # Application entry
│   └── vite-env.d.ts                 # Vite types
│
├── tests/                            # Test files
│   ├── unit/                         # Unit tests
│   │   ├── components/
│   │   ├── hooks/
│   │   └── utils/
│   ├── integration/                  # Integration tests
│   └── e2e/                          # End-to-end tests
│       └── specs/
│
├── .env.example                      # Environment template
├── .env.local                        # Local environment (gitignored)
├── .eslintrc.cjs                     # ESLint configuration
├── .prettierrc                       # Prettier configuration
├── .gitignore
├── components.json                   # Shadcn/ui config
├── index.html                        # HTML entry point
├── package.json                      # Dependencies
├── postcss.config.js                 # PostCSS configuration
├── tailwind.config.js                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
├── tsconfig.node.json                # TypeScript Node config
├── vite.config.ts                    # Vite configuration
├── vitest.config.ts                  # Vitest configuration
└── README.md                         # This file
```

---

## 🔧 Prerequisites

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher (or yarn/pnpm)
- **Git**: Latest version

---

## 🚀 Installation

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/transcribeflow-ai.git
cd transcribeflow-ai/frontend
```

### 2. Install Dependencies

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

### 3. Install Shadcn/ui Components

```bash
# Initialize shadcn/ui (first time only)
npx shadcn-ui@latest init

# Add specific components as needed
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add card
npx shadcn-ui@latest add dialog
# ... add more as needed
```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env.local` file in the frontend directory:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# ================================
# API CONFIGURATION
# ================================
VITE_API_BASE_URL=http://localhost:8000
VITE_API_VERSION=v1
VITE_WS_URL=ws://localhost:8000

# ================================
# APPLICATION
# ================================
VITE_APP_NAME=TranscribeFlow AI
VITE_APP_VERSION=1.0.0
VITE_APP_DESCRIPTION=AI-Powered Transcription Platform
VITE_APP_URL=http://localhost:3000

# ================================
# FEATURES
# ================================
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_ERROR_TRACKING=false
VITE_ENABLE_PWA=true
VITE_ENABLE_SERVICE_WORKER=true

# ================================
# FILE UPLOAD
# ================================
VITE_MAX_FILE_SIZE=2147483648  # 2GB
VITE_MAX_FILES=10
VITE_CHUNK_SIZE=1048576  # 1MB chunks
VITE_ALLOWED_AUDIO_FORMATS=.mp3,.wav,.m4a,.flac,.ogg,.aac,.wma
VITE_ALLOWED_VIDEO_FORMATS=.mp4,.avi,.mov,.mkv,.webm,.flv,.wmv

# ================================
# THIRD-PARTY SERVICES
# ================================
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
VITE_SENTRY_DSN=https://your-sentry-dsn@sentry.io/project

# ================================
# OAUTH (OPTIONAL)
# ================================
VITE_GOOGLE_CLIENT_ID=your-google-client-id
VITE_MICROSOFT_CLIENT_ID=your-microsoft-client-id

# ================================
# DEVELOPMENT
# ================================
VITE_DEBUG=true
VITE_MOCK_API=false
```

### Vite Configuration

`vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'logo192.png', 'logo512.png'],
      manifest: {
        name: 'TranscribeFlow AI',
        short_name: 'TranscribeFlow',
        description: 'AI-Powered Transcription Platform',
        theme_color: '#000000',
        icons: [
          {
            src: 'logo192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'logo512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@services': path.resolve(__dirname, './src/services'),
      '@store': path.resolve(__dirname, './src/store'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@types': path.resolve(__dirname, './src/types'),
      '@assets': path.resolve(__dirname, './src/assets')
    }
  },
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true
      },
      '/ws': {
        target: 'ws://localhost:8000',
        ws: true
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
          'charts': ['recharts'],
          'forms': ['react-hook-form', 'zod']
        }
      }
    }
  }
})
```

---

## 🏃 Running the Application

### Development Mode

```bash
# Start development server
npm run dev

# Start with custom port
npm run dev -- --port 3001

# Start with host
npm run dev -- --host 0.0.0.0
```

Access the application at: http://localhost:3000

### Development with Backend

```bash
# Ensure backend is running on port 8000
# Start frontend
npm run dev
```

### Storybook (Component Development)

```bash
# Install Storybook (first time)
npx storybook@latest init

# Start Storybook
npm run storybook
```

---

## 📦 Building for Production

### Build Application

```bash
# Create production build
npm run build

# Preview production build
npm run preview

# Build with custom base path
npm run build -- --base=/app/
```

### Build Output

```
dist/
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── ... (other chunks)
├── index.html
├── manifest.json
└── service-worker.js
```

### Build Optimization

```json
// package.json
{
  "scripts": {
    "build": "tsc && vite build",
    "build:analyze": "vite-bundle-visualizer",
    "build:prod": "NODE_ENV=production vite build"
  }
}
```

---

## 🎨 UI Components

### Shadcn/ui Components Usage

```tsx
// Button component
import { Button } from '@/components/ui/button'

<Button variant="default" size="lg" onClick={handleClick}>
  Upload File
</Button>

// Card component
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

<Card>
  <CardHeader>
    <CardTitle>Transcription Stats</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Total: 150 minutes</p>
  </CardContent>
</Card>

// Dialog component
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Delete Transcription</DialogTitle>
    </DialogHeader>
    <p>Are you sure?</p>
  </DialogContent>
</Dialog>
```

### Custom Component Example

```tsx
// components/transcription/FileUploader.tsx
import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const FileUploader = ({ onUpload }: FileUploaderProps) => {
  const onDrop = useCallback((files: File[]) => {
    onUpload(files)
  }, [onUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.mp3', '.wav', '.m4a'],
      'video/*': ['.mp4', '.mov', '.avi']
    },
    maxSize: 2 * 1024 * 1024 * 1024 // 2GB
  })

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
        ${isDragActive ? 'border-primary bg-primary/5' : 'border-gray-300'}`}
    >
      <input {...getInputProps()} />
      <Upload className="mx-auto h-12 w-12 text-gray-400" />
      <p className="mt-2 text-sm text-gray-600">
        {isDragActive
          ? 'Drop files here...'
          : 'Drag & drop files here, or click to select'}
      </p>
      <Button variant="outline" className="mt-4">
        Select Files
      </Button>
    </div>
  )
}
```

---

## 🗃️ State Management

### Zustand Store Example

```typescript
// store/authStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      login: async (email, password) => {
        const response = await authService.login(email, password)
        set({
          user: response.user,
          token: response.token,
          isAuthenticated: true
        })
      },
      
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false })
      },
      
      setUser: (user) => set({ user })
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        token: state.token,
        user: state.user
      })
    }
  )
)
```

### React Query Usage

```typescript
// hooks/useTranscription.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { transcriptionService } from '@/services/transcription.service'

export const useTranscription = (id: string) => {
  return useQuery({
    queryKey: ['transcription', id],
    queryFn: () => transcriptionService.getById(id),
    refetchInterval: 5000 // Poll every 5 seconds for status updates
  })
}

export const useCreateTranscription = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: transcriptionService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transcriptions'] })
    }
  })
}
```

---

## 🛣️ Routing

### Route Configuration

```tsx
// App.tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthGuard } from '@/components/auth/AuthGuard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        
        {/* Protected routes */}
        <Route element={<AuthGuard />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/transcriptions" element={<TranscriptionsListPage />} />
          <Route path="/transcriptions/new" element={<NewTranscriptionPage />} />
          <Route path="/transcriptions/:id" element={<TranscriptionDetailPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        
        {/* Error routes */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
```

---

## 🔌 API Integration

### Axios Configuration

```typescript
// services/api.ts
import axios from 'axios'
import { useAuthStore } from '@/store/authStore'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
```

---

## 🔐 Authentication

### Auth Hook

```typescript
// hooks/useAuth.ts
import { useAuthStore } from '@/store/authStore'
import { authService } from '@/services/auth.service'

export const useAuth = () => {
  const { user, isAuthenticated, login, logout } = useAuthStore()
  
  const handleLogin = async (email: string, password: string) => {
    try {
      await login(email, password)
      return { success: true }
    } catch (error) {
      return { success: false, error }
    }
  }
  
  const handleLogout = async () => {
    await authService.logout()
    logout()
  }
  
  return {
    user,
    isAuthenticated,
    login: handleLogin,
    logout: handleLogout
  }
}
```

---

## 📤 File Upload

### File Upload with Progress

```tsx
// hooks/useFileUpload.ts
import { useState } from 'react'
import { transcriptionService } from '@/services/transcription.service'

export const useFileUpload = () => {
  const [progress, setProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  
  const upload = async (file: File) => {
    setIsUploading(true)
    setProgress(0)
    
    try {
      const response = await transcriptionService.upload(file, {
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total!
          )
          setProgress(percentCompleted)
        }
      })
      
      return response
    } finally {
      setIsUploading(false)
      setProgress(0)
    }
  }
  
  return { upload, progress, isUploading }
}
```

---

## ⚡ Real-Time Updates

### WebSocket Integration

```typescript
// hooks/useWebSocket.ts
import { useEffect, useState } from 'react'
import { io, Socket } from 'socket.io-client'

export const useWebSocket = (transcriptionId: string) => {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [status, setStatus] = useState('connecting')
  
  useEffect(() => {
    const newSocket = io(import.meta.env.VITE_WS_URL, {
      auth: {
        token: localStorage.getItem('token')
      }
    })
    
    newSocket.on('connect', () => {
      setStatus('connected')
      newSocket.emit('subscribe', transcriptionId)
    })
    
    newSocket.on('transcription:update', (data) => {
      // Handle real-time updates
      console.log('Received update:', data)
    })
    
    setSocket(newSocket)
    
    return () => {
      newSocket.close()
    }
  }, [transcriptionId])
  
  return { socket, status }
}
```

---

## 🎨 Theming

### Theme Configuration

```tsx
// hooks/useTheme.ts
import { useEffect } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ThemeState {
  theme: 'light' | 'dark' | 'system'
  setTheme: (theme: 'light' | 'dark' | 'system') => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme })
    }),
    { name: 'theme-storage' }
  )
)

export const useTheme = () => {
  const { theme, setTheme } = useThemeStore()
  
  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')
    
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
        .matches ? 'dark' : 'light'
      root.classList.add(systemTheme)
    } else {
      root.classList.add(theme)
    }
  }, [theme])
  
  return { theme, setTheme }
}
```

---

## 🧪 Testing

### Unit Tests

```bash
# Run unit tests
npm run test

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch
```

### Component Test Example

```typescript
// tests/components/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })
  
  it('handles click events', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
```

### E2E Tests with Playwright

```bash
# Install Playwright
npm install -D @playwright/test

# Run E2E tests
npm run test:e2e

# Run in UI mode
npm run test:e2e:ui
```

---

## 🚀 Deployment

### Azure Static Web Apps

```bash
# Install Azure CLI
npm install -g @azure/static-web-apps-cli

# Build application
npm run build

# Deploy to Azure
swa deploy dist
```

### Deploy with GitHub Actions

```yaml
# .github/workflows/frontend-deploy.yml
name: Deploy Frontend

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        working-directory: ./frontend
        
      - name: Build
        run: npm run build
        working-directory: ./frontend
        env:
          VITE_API_BASE_URL: ${{ secrets.API_BASE_URL }}
          
      - name: Deploy to Azure
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: 'upload'
          app_location: '/frontend/dist'
```

---

## ⚡ Performance Optimization

### Code Splitting

```tsx
// Lazy load routes
import { lazy, Suspense } from 'react'

const DashboardPage = lazy(() => import('@/pages/Dashboard/DashboardPage'))

<Suspense fallback={<LoadingSpinner />}>
  <DashboardPage />
</Suspense>
```

### Image Optimization

```tsx
// Use optimized images
import { LazyLoadImage } from 'react-lazy-load-image-component'

<LazyLoadImage
  src={imageUrl}
  alt="Description"
  effect="blur"
  placeholderSrc={thumbnailUrl}
/>
```

---

## 🐛 Troubleshooting

### Common Issues

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf node_modules/.vite

# Check for TypeScript errors
npm run type-check
```

---

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Shadcn/ui Documentation](https://ui.shadcn.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

## 📝 License

This project is licensed under the MIT License.

---

## 👥 Support

For frontend-specific issues:
- Create an issue on GitHub
- Email: frontend@transcribeflow.ai
- Slack: #frontend-support

---

**Built with ❤️ by the TranscribeFlow Frontend Team**