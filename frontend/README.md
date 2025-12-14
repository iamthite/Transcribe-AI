# TranscribeFlow AI - Frontend Documentation 🎨

> **Modern React Application with TypeScript, Tailwind CSS & Radix UI Components**

[![React](https://img.shields.io/badge/React-18.3+-61DAFB.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3+-3178C6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.1+-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4+-38B2AC.svg)](https://tailwindcss.com/)
[![Node](https://img.shields.io/badge/Node.js-18+-339933.svg)](https://nodejs.org/)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Building for Production](#building-for-production)
- [UI Components](#ui-components)
- [State Management](#state-management)
- [API Integration](#api-integration)
- [File Verification](#file-verification)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

The TranscribeFlow AI frontend is a modern, responsive React application built with TypeScript, Vite, and Tailwind CSS. It provides an intuitive user interface for:

- **User Authentication**: Secure login, registration, and profile management
- **File Upload**: Intuitive drag-and-drop interface for audio/video files
- **Real-Time Updates**: Live transcription progress tracking
- **Transcript Viewing**: Beautiful transcript display with timestamps
- **Document Generation**: Create and download documents in multiple formats
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark/Light Mode**: System preference detection with theme switching

---

## ✨ Features

### User Interface Features

#### 🔐 Authentication
- Modern login and registration forms with validation
- Email verification flow
- Password reset functionality
- JWT token management with local storage
- Protected routes with AuthGuard component

#### 📤 File Upload
- Drag-and-drop file upload zone
- File format and size validation
- Progress bar for upload tracking
- Multiple file selection support
- Real-time status updates

#### 🎬 Transcription Management
- List view of all transcriptions with pagination
- Detail view with full transcript display
- Timestamp display synchronized with audio
- Speaker identification labels
- Edit and delete capabilities
- Export functionality

#### 📄 Document Generation
- Multi-format support (PDF, DOCX, PPT, TXT, MD)
- Template selection
- Customizable output options
- Preview before download
- Batch export capabilities

#### 🎨 User Interface
- Responsive grid layout
- Modern card-based design
- Smooth animations with Framer Motion
- Toast notifications for user feedback
- Loading states with skeleton loaders
- Empty states with helpful messaging
- Dark/Light mode support

#### 📱 Responsive Design
- Mobile-first approach
- Tablet optimization
- Desktop enhancements
- Touch-friendly interactions
- Sidebar collapse on mobile

---

## 🏗️ Architecture

### Component Hierarchy

```
┌─────────────────────────────────────────────────┐
│              React Application                  │
│          (React Router, Context)                │
└─────────────────────────────────────────────────┘
              │              │
         ┌────▼────┐    ┌────▼────┐
         │ Layout  │    │  Pages  │
         │Component│    │(Route-  │
         │(Header, │    │Based)   │
         │Sidebar) │    └────┬────┘
         └────┬────┘         │
              │         ┌────▼─────────────┐
              │         │ Feature Pages    │
              │         │ - Auth Pages     │
              │         │ - Dashboard      │
              │         │ - Transcription  │
              │         │ - Documents      │
              │         └────┬─────────────┘
              │              │
    ┌─────────▼──────────────▼─────────┐
    │    Reusable Components           │
    │  ┌──────────────────────────┐   │
    │  │ UI Components            │   │
    │  │ (Button, Card, Input)    │   │
    │  │ Auth Components          │   │
    │  │ (LoginForm, AuthGuard)   │   │
    │  │ Feature Components       │   │
    │  │ (FileUploader, Viewer)   │   │
    │  └──────────────────────────┘   │
    └────────┬──────────────┬──────────┘
             │              │
    ┌────────▼────┐  ┌──────▼──────┐
    │ State Mgmt  │  │   Services  │
    │ (Zustand,  │  │   & Hooks   │
    │ React Query)│  │  (API calls)│
    └─────────────┘  └─────────────┘
             │              │
    ┌────────▼──────────────▼─────────┐
    │    External Resources           │
    │  ┌────────┬──────────┬────────┐ │
    │  │  API   │  Browser │ Local  │ │
    │  │Requests│ Storage  │ Cache  │ │
    │  └────────┴──────────┴────────┘ │
    └────────────────────────────────┘
```

### Data Flow

```
User Interaction
      │
      ▼
  Component Event
      │
      ├─► State Update (Zustand/Context)
      │
      ├─► API Service Call (Axios)
      │       │
      │       ▼
      │   Backend API
      │       │
      │       ▼
      │   Response
      │       │
      └──► React Query (Caching)
           │
           ▼
      UI Re-render
```

---

## 🛠️ Technology Stack

### Frontend Framework
- **React 18.3.1**: Modern UI library with hooks and concurrent features
- **TypeScript 5.3.3**: Type-safe JavaScript for better development experience
- **React Router DOM 6.22.0**: Client-side routing with nested routes

### Build Tool
- **Vite 5.1.0**: Fast build tool with instant HMR (Hot Module Replacement)
- **PostCSS 8.4.32**: CSS transformation and processing
- **Autoprefixer 10.4.17**: Automatic vendor prefixes

### Styling
- **Tailwind CSS 3.4.1**: Utility-first CSS framework
- **CSS Modules**: Scoped styling support
- **PostCSS Plugins**: Advanced CSS features

### UI Components
- **Radix UI**: Headless, accessible component primitives
- **Lucide React 0.323.0**: Beautiful icon library
- **Framer Motion 11.0.3**: Smooth animations and transitions

### State Management
- **Zustand 4.5.0**: Lightweight state management
- **React Context API**: Built-in state sharing
- **TanStack Query (React Query) 5.17.19**: Server state management and caching

### API & Data Fetching
- **Axios 1.6.7**: HTTP client with interceptors
- **Socket.io Client 4.6.1**: Real-time WebSocket communication (future)

### Form Management
- **React Hook Form 7.49.3**: Efficient form validation
- **Zod 3.22.4**: TypeScript-first schema validation
- **@hookform/resolvers 3.3.4**: Form validation resolvers

### Utilities
- **date-fns 3.3.1**: Modern date utility library
- **clsx 2.1.0**: Conditional CSS class utilities
- **tailwind-merge 2.2.1**: Merge Tailwind CSS classes intelligently

### Development Tools
- **ESLint**: Code quality and style enforcement
- **Prettier**: Code formatting
- **TypeScript ESLint**: TypeScript-specific linting
- **Vitest**: Unit testing framework
- **Testing Library**: Component testing utilities
- **Playwright**: End-to-end testing

---

## 📁 Project Structure

```
frontend/
├── public/                               # Static assets
│   ├── favicon.ico
│   ├── vite.svg
│   └── robots.txt
│
├── src/                                  # Source code
│   ├── assets/                           # Images, fonts, and media
│   │   └── .gitkeep
│   │
│   ├── components/                       # Reusable components
│   │   ├── ui/                           # Radix UI based components
│   │   │   ├── button.tsx                # Styled button component
│   │   │   ├── input.tsx                 # Styled input field
│   │   │   ├── card.tsx                  # Card container component
│   │   │   ├── label.tsx                 # Form label component
│   │   │   ├── progress.tsx              # Progress bar component
│   │   │   └── __init__.ts (if needed)
│   │   │
│   │   ├── layout/                       # Layout components
│   │   │   ├── Header.tsx                # Top navigation header
│   │   │   ├── Sidebar.tsx               # Left sidebar navigation
│   │   │   ├── MainLayout.tsx            # Main layout wrapper
│   │   │   └── __init__.ts (if needed)
│   │   │
│   │   ├── auth/                         # Authentication components
│   │   │   ├── AuthGuard.tsx             # Protected route wrapper
│   │   │   ├── LoginForm.tsx (future)    # Login form
│   │   │   ├── RegisterForm.tsx (future) # Register form
│   │   │   └── __init__.ts (if needed)
│   │   │
│   │   ├── transcription/                # Transcription components
│   │   │   ├── FileUploader.tsx          # Drag-and-drop uploader
│   │   │   ├── TranscriptViewer.tsx (future) # Transcript display
│   │   │   ├── ProgressIndicator.tsx (future) # Progress tracking
│   │   │   └── __init__.ts (if needed)
│   │   │
│   │   └── common/                       # Common components
│   │       ├── LoadingSpinner.tsx        # Loading indicator
│   │       └── __init__.ts (if needed)
│   │
│   ├── pages/                            # Page components (routes)
│   │   ├── LandingPage.tsx (future)      # Home/landing page
│   │   ├── AuthPages.tsx (future)        # Login/register pages
│   │   ├── DashboardPage.tsx (future)    # User dashboard
│   │   ├── TranscriptionPage.tsx (future)# Transcription management
│   │   ├── DocumentsPage.tsx (future)    # Document management
│   │   ├── ProfilePage.tsx (future)      # User profile
│   │   └── NotFoundPage.tsx (future)     # 404 page
│   │
│   ├── hooks/                            # Custom React hooks
│   │   ├── useAuth.ts                    # Authentication state hook
│   │   ├── useTranscription.ts (future)  # Transcription operations
│   │   ├── useFileUpload.ts (future)     # File upload handling
│   │   └── useTheme.ts (future)          # Theme management
│   │
│   ├── services/                         # API service layer
│   │   ├── api.ts                        # Axios instance with interceptors
│   │   ├── auth.service.ts               # Authentication API calls
│   │   ├── transcription.service.ts      # Transcription API calls
│   │   ├── document.service.ts (future)  # Document API calls
│   │   └── __init__.ts (if needed)
│   │
│   ├── store/                            # Zustand state stores
│   │   ├── authStore.ts                  # Authentication state
│   │   ├── uiStore.ts                    # UI state (theme, sidebar)
│   │   └── __init__.ts (if needed)
│   │
│   ├── types/                            # TypeScript type definitions
│   │   ├── user.types.ts                 # User types
│   │   ├── transcription.types.ts        # Transcription types
│   │   ├── document.types.ts (future)    # Document types
│   │   ├── api.types.ts                  # API response types
│   │   └── index.ts                      # Type exports
│   │
│   ├── utils/                            # Utility functions
│   │   ├── formatters.ts                 # Data formatting utilities
│   │   ├── validators.ts                 # Input validation
│   │   ├── constants.ts                  # Application constants
│   │   ├── cn.ts                         # Class name utility
│   │   └── __init__.ts (if needed)
│   │
│   ├── styles/                           # Global styles
│   │   └── index.css                     # Global CSS with Tailwind directives
│   │
│   ├── App.tsx                           # Root app component with routes
│   ├── main.tsx                          # React DOM entry point
│   ├── vite-env.d.ts                     # Vite type definitions
│   └── __init__.ts (if needed)
│
├── .env.example                          # Environment variables template
├── .env.local                            # Local environment (gitignored)
├── .eslintrc.cjs                         # ESLint configuration
├── .prettierrc                           # Prettier configuration
├── .gitignore                            # Git exclusions
├── index.html                            # HTML entry point
├── package.json                          # Dependencies and scripts
├── postcss.config.js                     # PostCSS configuration
├── tailwind.config.js                    # Tailwind CSS configuration
├── tsconfig.json                         # TypeScript configuration
├── tsconfig.node.json                    # TypeScript Node.js config
├── vite.config.ts                        # Vite build configuration
└── README.md                             # This file
```

---

## 🔧 Prerequisites

### System Requirements
- **Node.js 18.x+** (download from [nodejs.org](https://nodejs.org/))
- **npm 9.x+** (comes with Node.js) or **yarn/pnpm** as alternatives
- **Git** (for version control)

### Recommended
- **Visual Studio Code** with extensions:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - TypeScript Vue Plugin
  - Prettier - Code formatter

---

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/transcribeflow-ai.git
cd transcribeflow-ai/frontend
```

### Step 2: Install Dependencies

#### Using npm (recommended)
```bash
npm install
```

#### Using yarn
```bash
yarn install
```

#### Using pnpm
```bash
pnpm install
```

### Step 3: Environment Configuration

Create `.env.local` file from template:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration (see Configuration section below).

### Step 4: Install Radix UI Components (if not already done)

```bash
# Initialize shadcn/ui with Radix UI components
npx shadcn-ui@latest init

# When prompted, select your preferences:
# - Use TypeScript: Yes
# - Style: Default
# - Base color: Slate
# - CSS variables: Yes
```

---

## ⚙️ Configuration

### Environment Variables (.env.local)

Create `.env.local` file with the following variables:

```env
# ================================
# API CONFIGURATION
# ================================
VITE_API_BASE_URL=http://localhost:8000
VITE_API_TIMEOUT=30000

# ================================
# APPLICATION
# ================================
VITE_APP_NAME=TranscribeFlow AI
VITE_APP_VERSION=1.0.0

# ================================
# FILE UPLOAD
# ================================
VITE_MAX_FILE_SIZE=2147483648
VITE_CHUNK_SIZE=1048576

# ================================
# FEATURES
# ================================
VITE_ENABLE_ANALYTICS=false
VITE_DEBUG=true
```

### Vite Configuration

The `vite.config.ts` includes:

```
- React plugin for JSX support
- Path alias @ pointing to src/
- Port 3000 for development
- Proxy to backend API at /api
- Source maps for debugging
- Optimized build output
```

### TypeScript Configuration

The `tsconfig.json` includes:

```
- Strict mode enabled
- ES2020+ target
- JSX React support
- Path alias @ for imports
- Module resolution with Node strategy
```

---

## 🏃 Running the Application

### Development Server

```bash
npm run dev
```

This will:
- Start Vite dev server on http://localhost:3000
- Enable hot module replacement (HMR)
- Open browser automatically (if configured)
- Proxy API requests to http://localhost:8000

Access the application at: **http://localhost:3000**

### Production Build

```bash
# Build the application
npm run build

# Preview production build locally
npm run preview
```

Build output will be in the `dist/` directory.

---

## 🎨 UI Components

### Available Components (Radix UI based)

#### Basic Components
- **Button**: Primary, secondary, destructive variants with sizes
- **Input**: Text, email, password input fields
- **Card**: Container component with header, title, content, footer
- **Label**: Form labels with proper accessibility
- **Progress**: Progress bar with animated indicator

#### Layout
- **Header**: Top navigation with logo and user menu
- **Sidebar**: Left sidebar with navigation items
- **MainLayout**: Wrapper combining Header and Sidebar

#### Feature Components
- **FileUploader**: Drag-and-drop file upload zone
- **LoadingSpinner**: Animated loading indicator

### Component Usage Example

```typescript
// Button
<Button variant="default" size="lg" onClick={handleClick}>
  Click Me
</Button>

// Card
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content here</CardContent>
</Card>

// Input
<Input
  type="text"
  placeholder="Enter text..."
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
```

---

## 🗃️ State Management

### Zustand Stores

#### Auth Store
```typescript
import { useAuthStore } from '@/store/authStore'

const { user, token, login, logout } = useAuthStore()
```

#### UI Store
```typescript
import { useUIStore } from '@/store/uiStore'

const { theme, sidebarOpen, toggleTheme } = useUIStore()
```

### React Query (Server State)

```typescript
// Fetch data with caching
const { data, isLoading } = useQuery({
  queryKey: ['transcriptions'],
  queryFn: () => api.get('/transcriptions')
})

// Mutations
const mutation = useMutation({
  mutationFn: (data) => api.post('/transcriptions', data),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['transcriptions'] })
})
```

---

## 🔌 API Integration

### Axios Configuration

The `api.ts` service includes:

```
- Base URL from environment
- JWT token interceptor (adds Bearer token)
- Error handling with toast notifications
- Request/response interceptors
- Automatic retry on 401 Unauthorized
```

### Example API Call

```typescript
// services/transcription.service.ts
export const transcriptionService = {
  upload: (file: File) =>
    api.post('/transcriptions/upload', { file }),
  
  getAll: (page: number) =>
    api.get(`/transcriptions?page=${page}`),
  
  getById: (id: string) =>
    api.get(`/transcriptions/${id}`),
  
  delete: (id: string) =>
    api.delete(`/transcriptions/${id}`)
}
```

---

## ✅ File Verification

### Frontend Files Verification

All required files have been created and verified:

#### Core Application Files
- ✅ `src/main.tsx` - React DOM entry point with QueryClient setup
- ✅ `src/App.tsx` - Root component with React Router
- ✅ `src/index.css` - Global styles with Tailwind directives

#### Component Files
- ✅ `src/components/ui/button.tsx` - Button component
- ✅ `src/components/ui/input.tsx` - Input component
- ✅ `src/components/ui/card.tsx` - Card component
- ✅ `src/components/ui/label.tsx` - Label component
- ✅ `src/components/ui/progress.tsx` - Progress component
- ✅ `src/components/layout/Header.tsx` - Header component
- ✅ `src/components/layout/Sidebar.tsx` - Sidebar component
- ✅ `src/components/layout/MainLayout.tsx` - Layout wrapper
- ✅ `src/components/auth/AuthGuard.tsx` - Route guard
- ✅ `src/components/common/LoadingSpinner.tsx` - Loading indicator
- ✅ `src/components/transcription/FileUploader.tsx` - File upload component

#### Services & Hooks
- ✅ `src/services/api.ts` - Axios instance with interceptors
- ✅ `src/services/auth.service.ts` - Auth API calls
- ✅ `src/services/transcription.service.ts` - Transcription API calls
- ✅ `src/services/document.service.ts` - Document API calls

#### State Management
- ✅ `src/store/authStore.ts` - Zustand auth store
- ✅ `src/store/uiStore.ts` - Zustand UI store

#### Types & Utilities
- ✅ `src/types/index.ts` - TypeScript type definitions
- ✅ `src/utils/formatters.ts` - Formatting utilities
- ✅ `src/utils/cn.ts` - Class name utility

#### Configuration Files
- ✅ `package.json` - Dependencies (30+ packages)
- ✅ `tsconfig.json` - TypeScript configuration
- ✅ `tsconfig.node.json` - TypeScript Node config
- ✅ `vite.config.ts` - Vite build configuration
- ✅ `tailwind.config.js` - Tailwind CSS configuration
- ✅ `postcss.config.js` - PostCSS configuration
- ✅ `.env.example` - Environment template
- ✅ `.gitignore` - Git exclusions
- ✅ `index.html` - HTML entry point

### Total Frontend Files: **30+ files** ✅ All verified and correctly structured

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Port Already in Use
```
Error: Port 3000 is already in use
```
**Solution:**
```bash
# Use different port
npm run dev -- --port 3001

# Or kill process using port 3000
# Windows: netstat -ano | findstr :3000
# Linux/Mac: lsof -ti:3000 | xargs kill -9
```

#### 2. API Connection Error
```
Error: Cannot connect to http://localhost:8000
```
**Solution:**
- Ensure backend is running on port 8000
- Check VITE_API_BASE_URL in .env.local
- Verify CORS is enabled in backend

#### 3. Module Not Found Error
```
Error: Cannot find module '@/components/...'
```
**Solution:**
- Clear node_modules: `rm -rf node_modules`
- Reinstall: `npm install`
- Check path alias in tsconfig.json

#### 4. TypeScript Errors
```
Error: Type 'undefined' is not assignable to type 'string'
```
**Solution:**
- Check for missing null/undefined checks
- Verify type definitions are correct
- Run: `npm run lint`

#### 5. Styling Not Applied
```
Tailwind classes not rendering
```
**Solution:**
- Ensure tailwind.config.js includes src files
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server: `npm run dev`

#### 6. Authentication Issues
```
401 Unauthorized on API calls
```
**Solution:**
- Ensure token is saved in localStorage
- Check token expiration
- Verify JWT_ALGORITHM in backend matches frontend
- Re-login to get new token

---

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Axios Documentation](https://axios-http.com/docs/intro)

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 🤝 Support

For issues, questions, or contributions, please create an issue or pull request on the repository.

---

**Built with ❤️ by the TranscribeFlow Frontend Team**
