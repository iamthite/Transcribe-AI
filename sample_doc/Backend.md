# TranscribeFlow AI - Backend Documentation 🚀

> **Production-Ready FastAPI Backend with AI-Powered Transcription & Summarization**

[![Python](https://img.shields.io/badge/Python-3.11+-3776AB.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688.svg)](https://fastapi.tiangolo.com)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-4479A1.svg)](https://www.mysql.com/)
[![Redis](https://img.shields.io/badge/Redis-7.0+-DC382D.svg)](https://redis.io/)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Background Tasks](#background-tasks)
- [Testing](#testing)
- [Deployment](#deployment)
- [Performance Optimization](#performance-optimization)
- [Monitoring & Logging](#monitoring--logging)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

The TranscribeFlow AI backend is a high-performance, scalable API service built with FastAPI that handles:

- **Audio/Video Processing**: Multi-format file upload and processing
- **AI Transcription**: OpenAI Whisper integration with speaker diarization
- **Intelligent Summarization**: GPT-4/Claude powered context-aware summaries
- **Document Generation**: Multi-format document creation (PDF, DOCX, PPT, TXT, MD)
- **User Management**: JWT-based authentication with role-based access control
- **Background Processing**: Celery-based asynchronous task queue
- **Caching**: Redis-powered response and data caching
- **Storage**: Azure Blob Storage integration for files
- **Search**: Azure AI Search for hybrid search capabilities
- **MCP Integration**: Model Context Protocol for advanced AI workflows

---

## 🏗️ Architecture

### System Components

```
┌─────────────────────────────────────────────────────────────┐
│                       FastAPI Application                    │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐  │
│  │  API Routes  │  │  Middleware  │  │   WebSocket     │  │
│  └──────────────┘  └──────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Services   │    │  Background  │    │   External   │
│    Layer     │    │    Tasks     │    │     APIs     │
└──────────────┘    └──────────────┘    └──────────────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌──────────────────────────────────────────────────────┐
│              Data Access Layer                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │
│  │  MySQL   │  │  Redis   │  │  Azure Blob      │  │
│  │  (ORM)   │  │  Cache   │  │  Storage         │  │
│  └──────────┘  └──────────┘  └──────────────────┘  │
└──────────────────────────────────────────────────────┘
```

### Request Flow

1. **Client Request** → API Gateway
2. **Authentication** → JWT Validation
3. **Rate Limiting** → Redis Check
4. **Business Logic** → Service Layer
5. **Database Operations** → MySQL (with caching)
6. **File Operations** → Azure Blob Storage
7. **AI Processing** → Background Tasks (Celery)
8. **Response** → Client (with caching headers)

---

## ✨ Features

### Core Capabilities

#### 🎵 Transcription Engine
- Multi-format audio/video support (MP3, WAV, MP4, MOV, etc.)
- OpenAI Whisper integration (whisper-large-v3)
- Speaker diarization and identification
- Automatic punctuation and formatting
- Timestamp generation (word-level and segment-level)
- Multi-language support (50+ languages)
- Custom vocabulary and domain-specific training

#### 🤖 AI Summarization
- GPT-4 Turbo and Claude Sonnet integration
- Context-aware summarization
- Key points extraction
- Topic and keyword identification
- Sentiment analysis
- Action items extraction (for meetings)
- Custom prompt support
- Adjustable summary length and detail

#### 📄 Document Generation
- **PDF**: Professional layouts with ReportLab/WeasyPrint
- **DOCX**: Microsoft Word format with python-docx
- **PPT**: PowerPoint presentations with python-pptx
- **TXT**: Plain text with optional formatting
- **Markdown**: GitHub-ready documentation
- Template system for custom branding
- Bulk export capabilities

#### 🔐 Authentication & Authorization
- JWT-based authentication
- Refresh token mechanism
- Role-based access control (RBAC)
- User tiers (Free, Premium, Enterprise)
- API key management for integrations
- OAuth2 support (Google, Microsoft)
- Email verification
- Password reset flow

#### 💾 Storage & Caching
- Azure Blob Storage for media files
- MySQL for structured data
- Redis for caching and sessions
- Distributed caching strategy
- Cache invalidation patterns
- File chunking for large uploads

#### 🔍 Search & Analytics
- Azure AI Search integration
- Hybrid search (vector + keyword)
- Full-text search across transcripts
- Usage analytics and reporting
- User activity tracking
- Performance metrics

---

## 🛠️ Technology Stack

### Core Framework
- **FastAPI 0.100+**: Modern async web framework
- **Python 3.11+**: Latest Python with performance improvements
- **Uvicorn**: ASGI server with WebSocket support
- **Pydantic 2.0+**: Data validation and settings management

### AI & Machine Learning
- **OpenAI Whisper**: Speech-to-text transcription
- **OpenAI GPT-4**: Text summarization and generation
- **Anthropic Claude**: Alternative AI model
- **LangChain**: AI orchestration and chaining
- **LangGraph**: Complex workflow management
- **Azure OpenAI Service**: Enterprise-grade AI services
- **Hugging Face Transformers**: Custom model support

### Database & Storage
- **MySQL 8.0+**: Primary relational database
- **SQLAlchemy 2.0**: ORM with async support
- **Alembic**: Database migration tool
- **Redis 7.0+**: Cache and session store
- **Azure Blob Storage**: Object storage for files
- **Azure AI Search**: Search and indexing

### Background Processing
- **Celery 5.3+**: Distributed task queue
- **RabbitMQ / Redis**: Message broker
- **Flower**: Task monitoring dashboard

### Security & Authentication
- **python-jose**: JWT token handling
- **passlib**: Password hashing (bcrypt)
- **python-multipart**: File upload handling
- **cryptography**: Encryption utilities

### Document Processing
- **python-docx**: Word document generation
- **reportlab**: PDF creation
- **WeasyPrint**: HTML to PDF conversion
- **python-pptx**: PowerPoint generation
- **Pillow**: Image processing
- **markdown2**: Markdown processing

### Media Processing
- **pydub**: Audio manipulation
- **ffmpeg-python**: Video/audio conversion
- **moviepy**: Video editing capabilities

### Development Tools
- **pytest**: Testing framework
- **black**: Code formatting
- **flake8**: Linting
- **mypy**: Static type checking
- **pre-commit**: Git hooks
- **pytest-cov**: Code coverage

### Monitoring & Observability
- **Azure Application Insights**: Application monitoring
- **python-json-logger**: Structured logging
- **prometheus-client**: Metrics export
- **sentry-sdk**: Error tracking

---

## 📁 Project Structure

```
backend/
├── alembic/                          # Database migrations
│   ├── versions/                     # Migration files
│   ├── env.py
│   └── script.py.mako
│
├── app/
│   ├── api/                          # API layer
│   │   ├── v1/                       # API version 1
│   │   │   ├── endpoints/
│   │   │   │   ├── auth.py          # Authentication endpoints
│   │   │   │   ├── users.py         # User management
│   │   │   │   ├── transcriptions.py # Transcription endpoints
│   │   │   │   ├── documents.py     # Document generation
│   │   │   │   ├── summaries.py     # Summarization endpoints
│   │   │   │   ├── search.py        # Search functionality
│   │   │   │   └── admin.py         # Admin endpoints
│   │   │   └── router.py            # API router aggregation
│   │   └── deps.py                  # Dependencies (auth, db, etc.)
│   │
│   ├── core/                         # Core configuration
│   │   ├── config.py                 # Application settings
│   │   ├── security.py               # Security utilities
│   │   ├── logging.py                # Logging configuration
│   │   └── constants.py              # Application constants
│   │
│   ├── db/                           # Database layer
│   │   ├── base.py                   # SQLAlchemy base
│   │   ├── session.py                # Database session
│   │   └── init_db.py                # Database initialization
│   │
│   ├── models/                       # SQLAlchemy models
│   │   ├── user.py                   # User model
│   │   ├── transcription.py          # Transcription model
│   │   ├── document.py               # Document model
│   │   ├── subscription.py           # Subscription model
│   │   └── audit_log.py              # Audit logging model
│   │
│   ├── schemas/                      # Pydantic schemas
│   │   ├── user.py                   # User schemas
│   │   ├── transcription.py          # Transcription schemas
│   │   ├── document.py               # Document schemas
│   │   ├── auth.py                   # Auth schemas
│   │   └── common.py                 # Shared schemas
│   │
│   ├── services/                     # Business logic layer
│   │   ├── transcription/
│   │   │   ├── whisper_service.py   # Whisper integration
│   │   │   ├── processor.py          # Audio/video processing
│   │   │   └── diarization.py        # Speaker diarization
│   │   ├── summarization/
│   │   │   ├── openai_service.py    # OpenAI integration
│   │   │   ├── anthropic_service.py  # Anthropic integration
│   │   │   ├── langchain_service.py  # LangChain orchestration
│   │   │   └── prompt_templates.py   # Prompt engineering
│   │   ├── document_generator/
│   │   │   ├── pdf_generator.py      # PDF generation
│   │   │   ├── docx_generator.py     # Word generation
│   │   │   ├── ppt_generator.py      # PowerPoint generation
│   │   │   ├── markdown_generator.py # Markdown generation
│   │   │   └── template_engine.py    # Template management
│   │   ├── storage/
│   │   │   ├── azure_blob.py         # Azure Blob Storage
│   │   │   └── file_manager.py       # File management
│   │   ├── search/
│   │   │   ├── azure_search.py       # Azure AI Search
│   │   │   └── indexer.py            # Search indexing
│   │   ├── auth_service.py           # Authentication logic
│   │   ├── user_service.py           # User management logic
│   │   ├── email_service.py          # Email notifications
│   │   └── analytics_service.py      # Analytics and metrics
│   │
│   ├── tasks/                        # Celery tasks
│   │   ├── celery_app.py             # Celery configuration
│   │   ├── transcription_tasks.py    # Transcription background tasks
│   │   ├── summarization_tasks.py    # Summarization tasks
│   │   ├── document_tasks.py         # Document generation tasks
│   │   └── email_tasks.py            # Email sending tasks
│   │
│   ├── utils/                        # Utility functions
│   │   ├── file_utils.py             # File handling utilities
│   │   ├── text_utils.py             # Text processing utilities
│   │   ├── time_utils.py             # Time formatting utilities
│   │   ├── validation.py             # Input validation
│   │   └── helpers.py                # General helpers
│   │
│   ├── middleware/                   # Custom middleware
│   │   ├── rate_limit.py             # Rate limiting
│   │   ├── cors.py                   # CORS configuration
│   │   ├── error_handler.py          # Global error handling
│   │   └── request_logger.py         # Request logging
│   │
│   └── main.py                       # FastAPI application entry
│
├── tests/                            # Test suite
│   ├── conftest.py                   # Pytest configuration
│   ├── unit/                         # Unit tests
│   │   ├── test_auth.py
│   │   ├── test_transcription.py
│   │   ├── test_summarization.py
│   │   └── test_document_gen.py
│   ├── integration/                  # Integration tests
│   │   ├── test_api.py
│   │   └── test_workflows.py
│   └── e2e/                          # End-to-end tests
│       └── test_user_flow.py
│
├── scripts/                          # Utility scripts
│   ├── init_db.py                    # Database initialization
│   ├── create_admin.py               # Create admin user
│   ├── cleanup_storage.py            # Storage cleanup
│   └── migrate_data.py               # Data migration
│
├── logs/                             # Application logs
│   └── .gitkeep
│
├── .env.example                      # Environment template
├── .env                              # Environment variables (gitignored)
├── .gitignore
├── requirements.txt                  # Python dependencies
├── requirements-dev.txt              # Development dependencies
├── pyproject.toml                    # Project configuration
├── pytest.ini                        # Pytest configuration
├── alembic.ini                       # Alembic configuration
├── Dockerfile                        # Docker configuration
├── docker-compose.yml                # Docker Compose setup
└── README.md                         # This file
```

---

## 🔧 Prerequisites

### Required Software
- **Python 3.11+**
- **MySQL 8.0+**
- **Redis 7.0+**
- **FFmpeg** (for audio/video processing)
- **Docker & Docker Compose** (optional)

### Azure Services (Required for Production)
- Azure Blob Storage account
- Azure OpenAI Service (or OpenAI API key)
- Azure AI Search (optional, for search features)
- Azure Application Insights (optional, for monitoring)

### API Keys
- OpenAI API key or Azure OpenAI credentials
- Anthropic API key (optional)
- SMTP credentials for email (optional)

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/transcribeflow-ai.git
cd transcribeflow-ai/backend
```

### 2. Create Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Linux/Mac:
source venv/bin/activate

# On Windows:
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
# Install core dependencies
pip install -r requirements.txt

# Install development dependencies
pip install -r requirements-dev.txt

# Install FFmpeg (system-level)
# Ubuntu/Debian:
sudo apt-get install ffmpeg

# macOS:
brew install ffmpeg

# Windows:
# Download from https://ffmpeg.org/download.html
```

### 4. Install Pre-commit Hooks (Optional)

```bash
pre-commit install
```

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# ================================
# APPLICATION SETTINGS
# ================================
APP_NAME=TranscribeFlow AI
APP_VERSION=1.0.0
DEBUG=True
ENVIRONMENT=development
LOG_LEVEL=INFO
ALLOWED_HOSTS=["localhost", "127.0.0.1"]

# ================================
# SERVER CONFIGURATION
# ================================
HOST=0.0.0.0
PORT=8000
WORKERS=4
RELOAD=True

# ================================
# DATABASE CONFIGURATION
# ================================
DATABASE_URL=mysql+aiomysql://transcribeflow_user:your_password@localhost:3306/transcribeflow_db
DB_POOL_SIZE=20
DB_MAX_OVERFLOW=0
DB_ECHO=False

# ================================
# REDIS CONFIGURATION
# ================================
REDIS_URL=redis://localhost:6379/0
REDIS_PASSWORD=
REDIS_MAX_CONNECTIONS=50

# ================================
# SECURITY
# ================================
SECRET_KEY=your-super-secret-key-min-32-characters-change-this-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
PASSWORD_MIN_LENGTH=8

# ================================
# AZURE BLOB STORAGE
# ================================
AZURE_STORAGE_CONNECTION_STRING=DefaultEndpointsProtocol=https;AccountName=your_account;AccountKey=your_key;EndpointSuffix=core.windows.net
AZURE_STORAGE_CONTAINER_NAME=transcriptions
AZURE_STORAGE_ACCOUNT_NAME=transcribeflowstorage
AZURE_STORAGE_ACCOUNT_KEY=your_storage_key

# ================================
# OPENAI CONFIGURATION
# ================================
# Option 1: OpenAI API
OPENAI_API_KEY=sk-your-openai-api-key
OPENAI_MODEL=whisper-1
OPENAI_SUMMARIZATION_MODEL=gpt-4-turbo-preview

# Option 2: Azure OpenAI
AZURE_OPENAI_API_KEY=your_azure_openai_key
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_API_VERSION=2024-02-01
AZURE_OPENAI_DEPLOYMENT_NAME=whisper-deployment
AZURE_OPENAI_SUMMARIZATION_DEPLOYMENT=gpt-4-deployment

# ================================
# ANTHROPIC (OPTIONAL)
# ================================
ANTHROPIC_API_KEY=sk-ant-your-anthropic-key
ANTHROPIC_MODEL=claude-3-sonnet-20240229

# ================================
# AZURE AI SEARCH (OPTIONAL)
# ================================
AZURE_SEARCH_ENDPOINT=https://your-search-service.search.windows.net
AZURE_SEARCH_API_KEY=your_search_api_key
AZURE_SEARCH_INDEX_NAME=transcriptions-index

# ================================
# CELERY CONFIGURATION
# ================================
CELERY_BROKER_URL=redis://localhost:6379/1
CELERY_RESULT_BACKEND=redis://localhost:6379/2
CELERY_TASK_TRACK_STARTED=True
CELERY_TASK_TIME_LIMIT=3600
CELERY_WORKER_PREFETCH_MULTIPLIER=1

# ================================
# FILE UPLOAD LIMITS
# ================================
MAX_FILE_SIZE=2147483648  # 2GB in bytes
MAX_UPLOAD_FILES=10
ALLOWED_AUDIO_EXTENSIONS=.mp3,.wav,.m4a,.flac,.ogg,.aac,.wma
ALLOWED_VIDEO_EXTENSIONS=.mp4,.avi,.mov,.mkv,.webm,.flv,.wmv

# ================================
# TRANSCRIPTION SETTINGS
# ================================
TRANSCRIPTION_LANGUAGE=auto  # or specific language code
ENABLE_SPEAKER_DIARIZATION=True
ENABLE_TIMESTAMP=True
TIMESTAMP_GRANULARITY=word  # word or segment
MIN_SPEAKERS=1
MAX_SPEAKERS=10

# ================================
# SUMMARIZATION SETTINGS
# ================================
SUMMARY_MAX_LENGTH=500
SUMMARY_MIN_LENGTH=100
ENABLE_KEY_POINTS=True
ENABLE_TOPICS=True
ENABLE_SENTIMENT=True

# ================================
# RATE LIMITING
# ================================
RATE_LIMIT_ENABLED=True
RATE_LIMIT_PER_MINUTE=60
RATE_LIMIT_PER_HOUR=1000
RATE_LIMIT_PER_DAY=10000

# ================================
# CORS CONFIGURATION
# ================================
CORS_ORIGINS=["http://localhost:3000", "http://localhost:5173"]
CORS_ALLOW_CREDENTIALS=True
CORS_ALLOW_METHODS=["*"]
CORS_ALLOW_HEADERS=["*"]

# ================================
# EMAIL CONFIGURATION (OPTIONAL)
# ================================
SMTP_ENABLED=False
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM_EMAIL=noreply@transcribeflow.ai
SMTP_FROM_NAME=TranscribeFlow AI

# ================================
# MONITORING (OPTIONAL)
# ================================
APPLICATIONINSIGHTS_CONNECTION_STRING=InstrumentationKey=your_key;IngestionEndpoint=https://your-region.in.applicationinsights.azure.com/
SENTRY_DSN=https://your_sentry_dsn@sentry.io/project_id
ENABLE_METRICS=True

# ================================
# USER TIERS & QUOTAS
# ================================
FREE_TIER_MONTHLY_MINUTES=120
FREE_TIER_MAX_FILE_SIZE=524288000  # 500MB
FREE_TIER_STORAGE_GB=1
FREE_TIER_CONCURRENT_JOBS=1

PREMIUM_TIER_MONTHLY_MINUTES=1000
PREMIUM_TIER_MAX_FILE_SIZE=2147483648  # 2GB
PREMIUM_TIER_STORAGE_GB=100
PREMIUM_TIER_CONCURRENT_JOBS=5

ENTERPRISE_TIER_MONTHLY_MINUTES=-1  # Unlimited
ENTERPRISE_TIER_MAX_FILE_SIZE=-1  # Unlimited
ENTERPRISE_TIER_STORAGE_GB=-1  # Unlimited
ENTERPRISE_TIER_CONCURRENT_JOBS=20

# ================================
# FEATURE FLAGS
# ================================
ENABLE_BATCH_PROCESSING=True
ENABLE_REAL_TIME_TRANSCRIPTION=False
ENABLE_VIDEO_PLAYER_SYNC=True
ENABLE_COLLABORATIVE_EDITING=False
ENABLE_API_ACCESS=True
ENABLE_WEBHOOKS=True
```

---

## 🗄️ Database Setup

### 1. Create MySQL Database

```sql
-- Connect to MySQL
mysql -u root -p

-- Create database
CREATE DATABASE transcribeflow_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user
CREATE USER 'transcribeflow_user'@'localhost' IDENTIFIED BY 'your_secure_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON transcribeflow_db.* TO 'transcribeflow_user'@'localhost';
FLUSH PRIVILEGES;

EXIT;
```

### 2. Run Database Migrations

```bash
# Initialize Alembic (first time only)
alembic init alembic

# Create initial migration
alembic revision --autogenerate -m "Initial migration"

# Apply migrations
alembic upgrade head

# Check current version
alembic current

# View migration history
alembic history
```

### 3. Create Initial Data

```bash
# Create admin user
python scripts/create_admin.py

# Seed database with test data (optional)
python scripts/seed_db.py
```

---

## 🏃 Running the Application

### Development Mode

#### Option 1: Using Uvicorn Directly

```bash
# Start the application
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Or with more workers (production-like)
uvicorn app.main:app --workers 4 --host 0.0.0.0 --port 8000
```

#### Option 2: Using Python Script

```bash
python -m app.main
```

#### Start Celery Worker

```bash
# In a separate terminal
celery -A app.tasks.celery_app worker --loglevel=info

# With auto-reload (development)
watchmedo auto-restart --directory=./app --pattern=*.py --recursive \
  -- celery -A app.tasks.celery_app worker --loglevel=info

# Start Flower (monitoring dashboard)
celery -A app.tasks.celery_app flower --port=5555
```

#### Start Redis (if not using Docker)

```bash
redis-server
```

### Production Mode with Docker

```bash
# Build and start all services
docker-compose up --build

# Start in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Access Points

- **API**: http://localhost:8000
- **API Documentation (Swagger)**: http://localhost:8000/docs
- **API Documentation (ReDoc)**: http://localhost:8000/redoc
- **Flower (Celery Monitor)**: http://localhost:5555
- **Health Check**: http://localhost:8000/health

---

## 📚 API Endpoints

### Authentication

```http
POST   /api/v1/auth/register          # Register new user
POST   /api/v1/auth/login              # User login
POST   /api/v1/auth/refresh            # Refresh access token
POST   /api/v1/auth/logout             # User logout
POST   /api/v1/auth/forgot-password    # Request password reset
POST   /api/v1/auth/reset-password     # Reset password
GET    /api/v1/auth/verify-email       # Verify email address
```

### Users

```http
GET    /api/v1/users/me                # Get current user profile
PUT    /api/v1/users/me                # Update user profile
DELETE /api/v1/users/me                # Delete user account
GET    /api/v1/users/me/usage          # Get usage statistics
GET    /api/v1/users/me/subscription   # Get subscription details
```

### Transcriptions

```http
POST   /api/v1/transcriptions/upload         # Upload file for transcription
GET    /api/v1/transcriptions                # List all transcriptions
GET    /api/v1/transcriptions/{id}           # Get transcription details
PUT    /api/v1/transcriptions/{id}           # Update transcription
DELETE /api/v1/transcriptions/{id}           # Delete transcription
GET    /api/v1/transcriptions/{id}/status    # Get processing status
POST   /api/v1/transcriptions/{id}/reprocess # Reprocess transcription
GET    /api/v1/transcriptions/search         # Search transcriptions
```

### Summaries

```http
POST   /api/v1/summaries/{transcription_id}  # Generate summary
GET    /api/v1/summaries/{transcription_id}  # Get summary
PUT    /api/v1/summaries/{transcription_id}  # Update summary
POST   /api/v1/summaries/{id}/regenerate     # Regenerate summary
```

### Documents

```http
POST   /api/v1/documents/generate             # Generate document
GET    /api/v1/documents/{id}                 # Get document
GET    /api/v1/documents/{id}/download        # Download document
DELETE /api/v1/documents/{id}                 # Delete document
GET    /api/v1/documents/templates            # List templates
```

### Search

```http
GET    /api/v1/search                         # Search across all content
GET    /api/v1/search/suggest                 # Get search suggestions
```

### Admin

```http
GET    /api/v1/admin/users                    # List all users
GET    /api/v1/admin/stats                    # System statistics
GET    /api/v1/admin/logs                     # System logs
POST   /api/v1/admin/users/{id}/tier          # Update user tier
```

### WebSocket

```http
WS     /ws/transcription/{transcription_id}   # Real-time transcription updates
```

---

## ⚡ Background Tasks

### Celery Task Types

#### 1. Transcription Tasks

```python
# Task: process_transcription
@celery_app.task(bind=True, max_retries=3)
def process_transcription(self, transcription_id: str):
    """
    Process audio/video file and generate transcript
    - Extract audio from video
    - Send to Whisper API
    - Store transcript with timestamps
    - Update database status
    """
```

#### 2. Summarization Tasks

```python
# Task: generate_summary
@celery_app.task(bind=True)
def generate_summary(self, transcription_id: str, options: dict):
    """
    Generate AI summary from transcript
    - Retrieve transcript
    - Call GPT-4/Claude API
    - Extract key points
    - Store summary
    """
```

#### 3. Document Generation Tasks

```python
# Task: generate_document
@celery_app.task(bind=True)
def generate_document(self, transcription_id: str, format: str):
    """
    Generate document in specified format
    - Fetch transcript and summary
    - Apply template
    - Generate document (PDF/DOCX/PPT)
    - Upload to blob storage
    """
```

#### 4. Email Notification Tasks

```python
# Task: send_email
@celery_app.task(bind=True, max_retries=5)
def send_email(self, to: str, subject: str, body: str):
    """
    Send email notification
    - Compose email
    - Send via SMTP
    - Log delivery status
    """
```

### Task Monitoring

```bash
# View active tasks
celery -A app.tasks.celery_app inspect active

# View scheduled tasks
celery -A app.tasks.celery_app inspect scheduled

# View registered tasks
celery -A app.tasks.celery_app inspect registered

# Purge all tasks
celery -A app.tasks.celery_app purge
```

---

## 🧪 Testing

### Run All Tests

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=app --cov-report=html --cov-report=term

# Run specific test file
pytest tests/unit/test_transcription.py

# Run with verbose output
pytest -v

# Run specific test
pytest tests/unit/test_auth.py::test_user_registration
```

### Test Categories

```bash
# Unit tests only
pytest tests/unit/

# Integration tests only
pytest tests/integration/

# End-to-end tests
pytest tests/e2e/

# Slow tests
pytest -m slow

# Skip slow tests
pytest -m "not slow"
```

### Code Quality

```bash
# Format code with Black
black app tests

# Lint with flake8
flake8 app tests

# Type checking with mypy
mypy app

# Run all quality checks
pre-commit run --all-files
```

---

## 🚀 Deployment

### Azure Web App Deployment

#### 1. Build Docker Image

```bash
# Build image
docker build -t transcribeflow-backend:latest -f Dockerfile .

# Tag for Azure Container Registry
docker tag transcribeflow-backend:latest \
  transcribeflowacr.azurecr.io/backend:latest

# Push to ACR
az acr login --name transcribeflowacr
docker push transcribeflowacr.azurecr.io/backend:latest
```

#### 2. Deploy to Azure Web App

```bash
# Create App Service Plan (if not exists)
az appservice plan create \
  --name transcribeflow-backend-plan \
  --resource-group transcribeflow-rg \
  --is-linux \
  --sku P1V2

# Create Web App
az webapp create \
  --resource-group transcribeflow-rg \
  --plan transcribeflow-backend-plan \
  --name transcribeflow-backend-api \
  --deployment-container-image-name transcribeflowacr.azurecr.io/backend:latest

# Configure environment variables
az webapp config appsettings set \
  --resource-group transcribeflow-rg \
  --name transcribeflow-backend-api \
  --settings @production-env.json

# Enable continuous deployment
az webapp deployment container config \
  --name transcribeflow-backend-api \
  --resource-group transcribeflow-rg \
  --enable-cd true
```

#### 3. Configure Database Connection

```bash
# Allow Azure services to access MySQL
az mysql flexible-server firewall-rule create \
  --resource-group transcribeflow-rg \
  --name transcribeflow-db \
  --rule-name AllowAzureServices \
  --start-ip-address 0.0.0.0 \
  --end-ip-address 0.0.0.0
```

### Environment Variables for Production

Create `production-env.json`:

```json
{
  "DEBUG": "False",
  "ENVIRONMENT": "production",
  "DATABASE_URL": "mysql+aiomysql://user:pass@server.mysql.database.azure.com:3306/transcribeflow_db",
  "REDIS_URL": "rediss://transcribeflow-redis.redis.cache.windows.net:6380,password=your_redis_key,ssl=True",
  "AZURE_STORAGE_CONNECTION_STRING": "your_connection_string",
  "OPENAI_API_KEY": "your_production_key",
  "SECRET_KEY": "your_production_secret_key",
  "ALLOWED_HOSTS": "[\"transcribeflow-backend-api.azurewebsites.net\", \"api.transcribeflow.ai\"]"
}
```

---

## ⚡ Performance Optimization

### 1. Database Optimization

```python
# Use database connection pooling
engine = create_async_engine(
    DATABASE_URL,
    pool_size=20,
    max_overflow=0,
    pool_pre_ping=True,
    pool_recycle=3600
)

# Add database indexes
class Transcription(Base):
    __tablename__ = "transcriptions"
    
    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey("users.id"), index=True)
    status = Column(String(20), index=True)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
```

### 2. Caching Strategy

```python
# Cache frequent queries
@cache(ttl=3600)  # Cache for 1 hour
async def get_user_transcriptions(user_id: str):
    return await db.query(Transcription).filter_by(user_id=user_id).all()

# Cache invalidation
async def create_transcription(data: dict):
    transcription = await db.add(Transcription(**data))
    await cache.delete(f"user_transcriptions:{data['user_id']}")
    return transcription
```

### 3. Async Processing

```python
# Use async operations
async def process_multiple_files(files: List[UploadFile]):
    tasks = [process_file(file) for file in files]
    results = await asyncio.gather(*tasks)
    return results
```

### 4. File Chunking

```python
# Stream large file uploads
async def upload_large_file(file: UploadFile):
    chunk_size = 1024 * 1024  # 1MB chunks
    async with aiofiles.open(temp_path, 'wb') as f:
        while chunk := await file.read(chunk_size):
            await f.write(chunk)
```

---

## 📊 Monitoring & Logging

### Application Insights

```python
# Configure in main.py
from opencensus.ext.azure.log_exporter import AzureLogHandler
from opencensus.ext.azure.trace_exporter import AzureExporter

# Add telemetry
logging.basicConfig(
    handlers=[AzureLogHandler(connection_string=APPINSIGHTS_CONNECTION_STRING)]
)
```

### Structured Logging

```python
import structlog

logger = structlog.get_logger()

# Log with context
logger.info(
    "transcription_started",
    transcription_id=transcription_id,
    user_id=user_id,
    file_size=file_size
)
```

### Health Checks

```python
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "database": await check_database(),
        "redis": await check_redis(),
        "storage": await check_storage()
    }
```

---

## 🐛 Troubleshooting

### Common Issues

#### Database Connection Issues

```bash
# Test database connection
python -c "from app.db.session import engine; print(engine.connect())"

# Check MySQL service
sudo systemctl status mysql

# View MySQL logs
sudo tail -f /var/log/mysql/error.log
```

#### Redis Connection Issues

```bash
# Test Redis connection
redis-cli ping

# Check Redis service
sudo systemctl status redis

# Monitor Redis
redis-cli monitor
```

#### Celery Task Issues

```bash
# Check Celery worker status
celery -A app.tasks.celery_app inspect stats

# Purge failed tasks
celery -A app.tasks.celery_app purge

# View task result
celery -A app.tasks.celery_app result <task_id>
```

#### File Upload Issues

```bash
# Check Azure Blob Storage connection
az storage blob list \
  --account-name transcribeflowstorage \
  --container-name transcriptions

# Verify FFmpeg installation
ffmpeg -version
```

---

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org/)
- [Celery Documentation](https://docs.celeryproject.org/)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Azure Documentation](https://docs.microsoft.com/azure/)

---

## 📝 License

This project is licensed under the MIT License.

---

## 👥 Support

For backend-specific issues:
- Create an issue on GitHub
- Email: backend@transcribeflow.ai
- Slack: #backend-support

---

**Built with ❤️ by the TranscribeFlow Backend Team**