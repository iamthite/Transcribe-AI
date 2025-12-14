# TranscribeFlow AI 🎥📝

> **Enterprise-Grade AI-Powered Transcription & Intelligent Document Generation Platform**

Transform your audio and video content into accurate transcripts, intelligent summaries, and production-ready documents with the power of AI.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Azure](https://img.shields.io/badge/Cloud-Azure-0078D4)](https://azure.microsoft.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688.svg)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18.0+-61DAFB.svg)](https://reactjs.org/)

---

## 🌟 Overview

**TranscribeFlow AI** is a production-ready, enterprise-grade web application that leverages cutting-edge AI technology to automatically transcribe audio and video files, generate intelligent summaries, and create formatted documents in multiple formats (PDF, DOCX, TXT, PPT, Markdown).

### 🎯 Perfect For

- 📚 **Educational Content** - Lecture transcriptions, study materials, course documentation
- 💼 **Business Meetings** - Meeting minutes, action items, comprehensive reports
- 🎤 **Interviews** - Interview transcripts, candidate summaries, evaluation documents
- 📹 **Content Creation** - YouTube videos, podcasts, webinars, vlogs
- 🌐 **Media & Journalism** - News transcription, article generation, content repurposing
- ✈️ **Travel & Documentation** - Travel vlogs, documentation videos, tutorial content
- 🔬 **Research & Analysis** - Research interviews, focus groups, academic studies

---

## ✨ Key Features

### 🎬 Multi-Format Support
- **Audio Formats**: MP3, WAV, M4A, FLAC, OGG, AAC, WMA
- **Video Formats**: MP4, AVI, MOV, MKV, WEBM, FLV, WMV
- **Maximum File Size**: 2GB per upload
- **Batch Processing**: Upload multiple files simultaneously

### 🤖 AI-Powered Intelligence
- **Accurate Transcription**: 95%+ accuracy with speaker diarization
- **Timestamp Generation**: Precise time-stamped segments
- **Smart Summarization**: Context-aware AI summaries with key points
- **Multi-Language Support**: 50+ languages supported
- **Automatic Punctuation**: Grammar and punctuation correction

### 📄 Document Generation
- **PDF**: Professional formatted documents with styling
- **DOCX**: Microsoft Word compatible files
- **TXT**: Plain text with optional formatting
- **PPT**: PowerPoint presentations with key points
- **Markdown**: GitHub-ready README and documentation files
- **Custom Templates**: Branded document templates

### 🎨 Advanced Features
- **Speaker Identification**: Automatic speaker detection and labeling
- **Topic Extraction**: AI-powered topic and keyword identification
- **Sentiment Analysis**: Emotion and tone detection
- **Action Items Extraction**: Automatic task identification for meetings
- **Q&A Format**: Convert educational content to Q&A format
- **Chapter Generation**: Automatic content segmentation
- **Custom Prompts**: User-defined summarization instructions

### 🔒 Security & Privacy
- **User Authentication**: Secure JWT-based authentication
- **Role-Based Access**: Admin, Premium, and Free tier management
- **Encrypted Storage**: Azure Blob Storage with encryption at rest
- **GDPR Compliant**: Data privacy and right to deletion
- **Audit Logging**: Complete activity tracking

### 💎 User Experience
- **Intuitive UI**: Modern, responsive design with dark/light mode
- **Real-Time Progress**: Live transcription and processing status
- **History Management**: Access all previous transcriptions
- **Search & Filter**: Advanced search across transcripts
- **Export Options**: Download in any format with one click
- **Shareable Links**: Generate secure sharing links

---

## 🏗️ Architecture

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                          USER INTERFACE                          │
│  (React 18 + TypeScript + Tailwind CSS + Shadcn/ui)            │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTPS/WSS
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                       API GATEWAY                                │
│              (FastAPI + WebSocket Support)                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌───────────────┐   ┌───────────────┐   ┌──────────────┐
│ Auth Service  │   │ Transcription │   │   Document   │
│   (JWT)       │   │   Service     │   │   Generator  │
└───────────────┘   └───────────────┘   └──────────────┘
        │                    │                    │
        │           ┌────────┴────────┐          │
        │           │                 │          │
        ▼           ▼                 ▼          ▼
┌───────────────────────────────────────────────────────┐
│                  AI/ML LAYER                          │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐ │
│  │  OpenAI     │  │  Azure AI   │  │  LangChain   │ │
│  │  Whisper    │  │  Services   │  │  LangGraph   │ │
│  └─────────────┘  └─────────────┘  └──────────────┘ │
└───────────────────────────────────────────────────────┘
        │                    │                    │
        ▼                    ▼                    ▼
┌─────────────────────────────────────────────────────────┐
│                   DATA LAYER                            │
│  ┌──────────┐  ┌──────────┐  ┌────────────────────┐   │
│  │  MySQL   │  │  Redis   │  │  Azure Blob        │   │
│  │  (Meta)  │  │  (Cache) │  │  Storage (Files)   │   │
│  └──────────┘  └──────────┘  └────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Technology Stack

#### Frontend
- **Framework**: React 18.3+ with TypeScript
- **Build Tool**: Vite 5.0+
- **UI Library**: Shadcn/ui + Radix UI
- **Styling**: Tailwind CSS 3.4+
- **State Management**: Zustand / Redux Toolkit
- **API Client**: Axios with interceptors
- **Real-Time**: Socket.io client
- **Forms**: React Hook Form + Zod validation
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **Charts**: Recharts / Chart.js

#### Backend
- **Framework**: FastAPI 0.100+
- **Language**: Python 3.11+
- **AI/ML**: 
  - OpenAI Whisper (transcription)
  - GPT-4 / Claude (summarization)
  - LangChain (orchestration)
  - LangGraph (workflow management)
- **Document Processing**:
  - python-docx (Word)
  - ReportLab / WeasyPrint (PDF)
  - python-pptx (PowerPoint)
  - markdown2 (Markdown)
- **Task Queue**: Celery with Redis
- **Caching**: Redis 7.0+
- **Database**: MySQL 8.0+
- **Storage**: Azure Blob Storage
- **Search**: Azure AI Search (Hybrid Search)
- **Monitoring**: Azure Application Insights

#### DevOps & Infrastructure
- **Containerization**: Docker & Docker Compose
- **Orchestration**: Azure Container Instances
- **CI/CD**: GitHub Actions
- **Cloud Provider**: Microsoft Azure
- **Deployment**: Azure Web App Service
- **CDN**: Azure CDN / Cloudflare
- **Monitoring**: Azure Monitor + Application Insights
- **Logging**: Azure Log Analytics

---

## 📁 Project Structure

```
transcribeflow-ai/
├── frontend/                      # React frontend application
│   ├── public/                    # Static assets
│   ├── src/
│   │   ├── components/            # Reusable UI components
│   │   ├── pages/                 # Page components
│   │   ├── hooks/                 # Custom React hooks
│   │   ├── services/              # API service layer
│   │   ├── store/                 # State management
│   │   ├── utils/                 # Utility functions
│   │   ├── types/                 # TypeScript types
│   │   ├── styles/                # Global styles
│   │   └── App.tsx                # Root component
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── README.md
│
├── backend/                       # Python FastAPI backend
│   ├── app/
│   │   ├── api/                   # API endpoints
│   │   │   ├── v1/
│   │   │   │   ├── auth.py
│   │   │   │   ├── transcription.py
│   │   │   │   ├── documents.py
│   │   │   │   └── users.py
│   │   │   └── deps.py
│   │   ├── core/                  # Core configuration
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   └── logging.py
│   │   ├── models/                # Database models
│   │   ├── schemas/               # Pydantic schemas
│   │   ├── services/              # Business logic
│   │   │   ├── transcription/
│   │   │   ├── summarization/
│   │   │   ├── document_generator/
│   │   │   └── storage/
│   │   ├── db/                    # Database utilities
│   │   ├── tasks/                 # Celery tasks
│   │   ├── utils/                 # Helper functions
│   │   └── main.py                # FastAPI application
│   ├── alembic/                   # Database migrations
│   ├── tests/                     # Test suite
│   ├── requirements.txt
│   ├── pyproject.toml
│   └── README.md
│
├── infrastructure/                # Infrastructure as Code
│   ├── docker/
│   │   ├── Dockerfile.frontend
│   │   ├── Dockerfile.backend
│   │   └── docker-compose.yml
│   ├── kubernetes/                # K8s manifests (if needed)
│   ├── terraform/                 # Azure infrastructure
│   └── scripts/                   # Deployment scripts
│
├── docs/                          # Documentation
│   ├── API.md                     # API documentation
│   ├── ARCHITECTURE.md            # Architecture details
│   ├── DEPLOYMENT.md              # Deployment guide
│   └── USER_GUIDE.md              # User guide
│
├── .github/                       # GitHub configuration
│   └── workflows/
│       ├── frontend-ci.yml
│       └── backend-ci.yml
│
├── .gitignore
├── LICENSE
└── README.md                      # This file
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js**: 18.x or higher
- **Python**: 3.11 or higher
- **Docker**: 24.x or higher (optional)
- **MySQL**: 8.0 or higher
- **Redis**: 7.0 or higher
- **Azure Account**: For deployment and services

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/transcribeflow-ai.git
cd transcribeflow-ai
```

### 2. Environment Configuration

Create `.env` files for both frontend and backend:

**Frontend (.env)**
```env
VITE_API_BASE_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8000
VITE_APP_NAME=TranscribeFlow AI
VITE_MAX_FILE_SIZE=2147483648
```

**Backend (.env)**
```env
# Database
DATABASE_URL=mysql+aiomysql://user:password@localhost:3306/transcribeflow
REDIS_URL=redis://localhost:6379/0

# Azure
AZURE_STORAGE_CONNECTION_STRING=your_connection_string
AZURE_STORAGE_CONTAINER_NAME=transcriptions
AZURE_OPENAI_API_KEY=your_api_key
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/

# OpenAI (Alternative)
OPENAI_API_KEY=your_openai_key

# Security
SECRET_KEY=your-super-secret-key-change-this
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
```

### 3. Installation

#### Option A: Docker (Recommended)

```bash
# Build and run all services
docker-compose up --build

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

#### Option B: Manual Installation

**Backend Setup**
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run database migrations
alembic upgrade head

# Start Celery worker (in separate terminal)
celery -A app.tasks.celery_app worker --loglevel=info

# Start backend server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend Setup**
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Access Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## 📖 Usage Guide

### 1. User Registration & Login

1. Navigate to the homepage
2. Click "Get Started" or "Sign Up"
3. Create an account with email and password
4. Verify email (if enabled)
5. Login to access the dashboard

### 2. Upload & Transcribe

1. Click "New Transcription" from dashboard
2. Select or drag-and-drop audio/video file
3. Choose transcription settings:
   - Language selection
   - Speaker diarization
   - Timestamp format
   - Summarization preferences
4. Click "Start Transcription"
5. Monitor real-time progress

### 3. Review & Edit

1. View generated transcript with timestamps
2. Edit text if needed
3. Review AI-generated summary
4. Add custom notes or highlights

### 4. Generate Documents

1. Select document format (PDF, DOCX, PPT, etc.)
2. Choose template or customize
3. Configure options:
   - Include timestamps
   - Add summary
   - Speaker labels
   - Custom styling
4. Generate and download

### 5. Advanced Features

- **Batch Processing**: Upload multiple files
- **Custom Prompts**: Define custom summarization instructions
- **API Access**: Use REST API for integration
- **Webhooks**: Get notified when processing completes
- **Sharing**: Generate secure shareable links

---

## 🔧 Configuration

### User Tiers

| Feature | Free | Premium | Enterprise |
|---------|------|---------|------------|
| Monthly Minutes | 120 min | 1000 min | Unlimited |
| File Size | 500 MB | 2 GB | Custom |
| Concurrent Jobs | 1 | 5 | 20 |
| Storage | 1 GB | 100 GB | Custom |
| API Access | ❌ | ✅ | ✅ |
| Priority Processing | ❌ | ✅ | ✅ |
| Custom Templates | ❌ | ✅ | ✅ |
| White-label | ❌ | ❌ | ✅ |
| Support | Email | Priority | 24/7 Dedicated |

### Customization

Edit configuration in `backend/app/core/config.py`:

```python
# Transcription settings
MAX_FILE_SIZE = 2 * 1024 * 1024 * 1024  # 2GB
SUPPORTED_AUDIO_FORMATS = ['.mp3', '.wav', '.m4a', '.flac']
SUPPORTED_VIDEO_FORMATS = ['.mp4', '.avi', '.mov', '.mkv']

# AI model settings
TRANSCRIPTION_MODEL = "whisper-large-v3"
SUMMARIZATION_MODEL = "gpt-4-turbo-preview"
MAX_SUMMARY_LENGTH = 500

# Rate limiting
RATE_LIMIT_PER_MINUTE = 60
RATE_LIMIT_PER_HOUR = 1000
```

---

## 🧪 Testing

### Backend Tests

```bash
cd backend

# Run all tests
pytest

# Run with coverage
pytest --cov=app --cov-report=html

# Run specific test file
pytest tests/test_transcription.py

# Run integration tests
pytest tests/integration/
```

### Frontend Tests

```bash
cd frontend

# Run unit tests
npm test

# Run with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

---

## 📦 Deployment

### Azure Web App Deployment

#### Prerequisites
- Azure CLI installed
- Azure subscription
- Docker installed

#### Step 1: Provision Azure Resources

```bash
# Login to Azure
az login

# Create resource group
az group create --name transcribeflow-rg --location eastus

# Create Azure Container Registry
az acr create --resource-group transcribeflow-rg \
  --name transcribeflowacr --sku Basic

# Create MySQL database
az mysql flexible-server create \
  --resource-group transcribeflow-rg \
  --name transcribeflow-db \
  --admin-user dbadmin \
  --admin-password <secure-password> \
  --sku-name Standard_B1ms

# Create Redis cache
az redis create \
  --resource-group transcribeflow-rg \
  --name transcribeflow-redis \
  --location eastus \
  --sku Basic \
  --vm-size c0

# Create storage account
az storage account create \
  --name transcribeflowstorage \
  --resource-group transcribeflow-rg \
  --location eastus \
  --sku Standard_LRS
```

#### Step 2: Build and Push Docker Images

```bash
# Build frontend
docker build -f infrastructure/docker/Dockerfile.frontend \
  -t transcribeflowacr.azurecr.io/frontend:latest .

# Build backend
docker build -f infrastructure/docker/Dockerfile.backend \
  -t transcribeflowacr.azurecr.io/backend:latest .

# Login to ACR
az acr login --name transcribeflowacr

# Push images
docker push transcribeflowacr.azurecr.io/frontend:latest
docker push transcribeflowacr.azurecr.io/backend:latest
```

#### Step 3: Deploy to Azure Web App

```bash
# Create App Service Plan
az appservice plan create \
  --name transcribeflow-plan \
  --resource-group transcribeflow-rg \
  --is-linux \
  --sku P1V2

# Create backend web app
az webapp create \
  --resource-group transcribeflow-rg \
  --plan transcribeflow-plan \
  --name transcribeflow-backend \
  --deployment-container-image-name transcribeflowacr.azurecr.io/backend:latest

# Create frontend web app
az webapp create \
  --resource-group transcribeflow-rg \
  --plan transcribeflow-plan \
  --name transcribeflow-frontend \
  --deployment-container-image-name transcribeflowacr.azurecr.io/frontend:latest

# Configure environment variables
az webapp config appsettings set \
  --resource-group transcribeflow-rg \
  --name transcribeflow-backend \
  --settings @backend-env.json
```

#### Step 4: Configure CI/CD

GitHub Actions workflows are already configured in `.github/workflows/`. Set the following secrets:

- `AZURE_CREDENTIALS`
- `ACR_USERNAME`
- `ACR_PASSWORD`
- `DATABASE_URL`
- `AZURE_STORAGE_CONNECTION_STRING`
- `OPENAI_API_KEY`

---

## 🔒 Security Best Practices

1. **Environment Variables**: Never commit `.env` files
2. **API Keys**: Rotate keys regularly
3. **HTTPS**: Always use SSL/TLS in production
4. **Authentication**: Implement rate limiting and 2FA
5. **Input Validation**: Validate all user inputs
6. **CORS**: Configure proper CORS policies
7. **Database**: Use parameterized queries
8. **File Upload**: Implement file type and size validation
9. **Logging**: Avoid logging sensitive information
10. **Updates**: Keep dependencies up to date

---

## 📊 Monitoring & Analytics

### Application Insights

```python
# Enable in backend/app/core/config.py
APPLICATIONINSIGHTS_CONNECTION_STRING = "your_connection_string"
```

### Key Metrics to Monitor

- Request rate and latency
- Transcription job queue length
- Success/failure rates
- Storage usage
- Database connections
- Redis cache hit rate
- API error rates
- User activity

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow PEP 8 for Python code
- Use ESLint/Prettier for JavaScript/TypeScript
- Write unit tests for new features
- Update documentation as needed
- Follow conventional commits

---

## 📝 API Documentation

### Authentication

```bash
# Register new user
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword",
  "full_name": "John Doe"
}

# Login
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword"
}

# Response
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer"
}
```

### Transcription

```bash
# Upload file
POST /api/v1/transcriptions/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <audio_or_video_file>
language: "en"
enable_diarization: true

# Get transcription status
GET /api/v1/transcriptions/{transcription_id}
Authorization: Bearer <token>

# Download document
GET /api/v1/transcriptions/{transcription_id}/download?format=pdf
Authorization: Bearer <token>
```

Full API documentation: http://localhost:8000/docs

---

## 🐛 Troubleshooting

### Common Issues

**Issue**: Database connection failed
```bash
# Solution: Check MySQL is running
docker ps | grep mysql

# Check connection string
echo $DATABASE_URL
```

**Issue**: Redis connection timeout
```bash
# Solution: Restart Redis
docker restart transcribeflow-redis

# Test connection
redis-cli ping
```

**Issue**: File upload fails
```bash
# Solution: Check Azure Blob Storage credentials
az storage account show-connection-string \
  --name transcribeflowstorage \
  --resource-group transcribeflow-rg
```

**Issue**: Transcription job stuck
```bash
# Solution: Check Celery worker
celery -A app.tasks.celery_app inspect active

# Restart worker
celery -A app.tasks.celery_app worker --loglevel=info
```

---

## 📚 Additional Resources

- [Backend README](./backend/README.md) - Detailed backend documentation
- [Frontend README](./frontend/README.md) - Detailed frontend documentation
- [API Documentation](./docs/API.md) - Complete API reference
- [Architecture Guide](./docs/ARCHITECTURE.md) - System architecture details
- [Deployment Guide](./docs/DEPLOYMENT.md) - Production deployment guide
- [User Guide](./docs/USER_GUIDE.md) - End-user documentation

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- OpenAI Whisper for transcription technology
- LangChain for AI orchestration
- FastAPI for the backend framework
- React team for the frontend framework
- Microsoft Azure for cloud infrastructure
- All contributors and supporters

---

## 📧 Support & Contact

- **Email**: support@transcribeflow.ai
- **Documentation**: https://docs.transcribeflow.ai
- **Status Page**: https://status.transcribeflow.ai
- **Community Forum**: https://community.transcribeflow.ai
- **Twitter**: @transcribeflowai

---

## 🗓️ Roadmap

### Q1 2024
- ✅ Core transcription engine
- ✅ Basic document generation
- ✅ User authentication
- 🚧 Real-time transcription
- 🚧 Mobile apps (iOS/Android)

### Q2 2024
- 📋 Advanced speaker identification
- 📋 Multi-language translation
- 📋 Custom vocabulary support
- 📋 API v2 with GraphQL
- 📋 Slack/Teams integration

### Q3 2024
- 📋 Live streaming transcription
- 📋 Collaborative editing
- 📋 Video player with transcript sync
- 📋 Enterprise SSO
- 📋 On-premise deployment option

### Q4 2024
- 📋 AI-powered search across transcripts
- 📋 Advanced analytics dashboard
- 📋 Custom AI model training
- 📋 White-label solution
- 📋 Marketplace for templates

---

**Built with ❤️ by the TranscribeFlow Team**

⭐ Star us on GitHub if you find this project useful!