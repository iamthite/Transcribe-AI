# TranscribeFlow AI - Backend Documentation 🚀

> **Production-Ready FastAPI Backend with AI-Powered Transcription & Summarization**

[![Python](https://img.shields.io/badge/Python-3.11+-3776AB.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-009688.svg)](https://fastapi.tiangolo.com)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-4479A1.svg)](https://www.mysql.com/)
[![Redis](https://img.shields.io/badge/Redis-7.0+-DC382D.svg)](https://redis.io/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED.svg)](https://www.docker.com/)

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
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Background Tasks](#background-tasks)
- [File Verification](#file-verification)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

The TranscribeFlow AI backend is a high-performance, scalable REST API service built with FastAPI that handles:

- **Audio/Video Processing**: Multi-format file upload and processing with validation
- **AI Transcription**: OpenAI Whisper integration for accurate speech-to-text conversion
- **Intelligent Summarization**: GPT-4 powered context-aware summarizations
- **Document Generation**: Multi-format document creation (PDF, DOCX, PPT, TXT, MD)
- **User Management**: JWT-based authentication with role-based access control
- **Background Processing**: Celery-based asynchronous task queue with Redis broker
- **Storage Management**: Azure Blob Storage integration for secure file storage
- **Data Caching**: Redis-powered response and data caching for optimal performance

---

## ✨ Features

### Core Capabilities

#### 🎵 Transcription Engine
- Multi-format audio/video support (MP3, WAV, M4A, FLAC, OGG, AAC, WMA, MP4, AVI, MOV, MKV, WebM)
- OpenAI Whisper integration with high accuracy
- Automatic language detection and support for 50+ languages
- Word-level and segment-level timestamps
- Error handling and retry mechanism with exponential backoff

#### 🤖 AI Summarization
- GPT-4 Turbo and Claude Sonnet integration
- Context-aware summarization with customizable length
- Key points and topic extraction
- Action items identification for meeting transcripts
- Adjustable detail levels

#### 📄 Document Generation
- **PDF**: Professional layouts with ReportLab/WeasyPrint
- **DOCX**: Microsoft Word format with python-docx
- **PPT**: PowerPoint presentations with python-pptx
- **TXT**: Plain text with formatting preservation
- **Markdown**: GitHub-ready documentation format

#### 🔐 Authentication & Authorization
- JWT-based token authentication with expiration
- Secure password hashing with bcrypt
- User tier management (Free, Premium, Enterprise)
- Email verification and password reset flows
- Access control for protected endpoints

#### 💾 Storage & Database
- Azure Blob Storage for media file storage
- MySQL 8.0 with async SQLAlchemy ORM
- Alembic for database migrations
- Redis for caching and session management
- Connection pooling for optimal performance

#### 🔄 Background Processing
- Celery task queue with Redis broker
- Asynchronous transcription processing
- Document generation tasks
- Automatic retry with exponential backoff
- Task status tracking and monitoring

---

## 🏗️ Architecture

### System Components

```
┌─────────────────────────────────────────────────────┐
│         FastAPI Application (Port 8000)             │
│  ┌─────────────────────────────────────────────┐   │
│  │ Routes & Endpoints (v1 API)                 │   │
│  │ - Auth (login, register, token)             │   │
│  │ - Users (profile, settings)                 │   │
│  │ - Transcriptions (upload, list, detail)     │   │
│  │ - Documents (generate, download)            │   │
│  │ - Summaries (get, filter)                   │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
         │                    │                  │
    ┌────▼────┐         ┌─────▼─────┐     ┌────▼────┐
    │ Services │         │ Middleware│     │ Dependencies
    │ (Business)│        │ (CORS,    │     │ (Auth,
    │ Logic    │         │ GZip)     │     │ Database)
    └────┬────┘         └─────┬─────┘     └────┬────┘
         │                    │                  │
    ┌────▼───────────────────▼──────────────────▼────┐
    │         Data Access Layer                       │
    │  ┌──────────┐  ┌──────────┐  ┌──────────────┐  │
    │  │  MySQL   │  │  Redis   │  │  Azure Blob  │  │
    │  │  (ORM)   │  │  (Cache) │  │  Storage     │  │
    │  └──────────┘  └──────────┘  └──────────────┘  │
    └──────────────────────────────────────────────┘
         │                    │                  │
    ┌────▼────┐         ┌─────▼─────┐     ┌────▼────┐
    │ External │         │ Background│     │ File    │
    │ APIs     │         │ Tasks     │     │ Storage │
    │ (OpenAI, │         │ (Celery)  │     │ (Azure) │
    │ Anthropic)         └───────────┘     └────────┘
    └──────────┘
```

### Request Flow

1. **Client Request** → FastAPI Application
2. **Authentication** → JWT Token Validation (if required)
3. **Business Logic** → Service Layer Processing
4. **Database Operations** → MySQL with async SQLAlchemy
5. **File Operations** → Azure Blob Storage (if applicable)
6. **Background Tasks** → Celery Task Queue (for long operations)
7. **Cache** → Redis (for frequent data access)
8. **Response** → Client with appropriate status codes

---

## 🛠️ Technology Stack

### Core Framework
- **FastAPI 0.104.1**: Modern async web framework with automatic API documentation
- **Python 3.11+**: Latest Python runtime with performance improvements
- **Uvicorn**: ASGI server for running FastAPI applications
- **Pydantic 2.5.0**: Data validation and settings management

### Database & ORM
- **MySQL 8.0+**: Relational database management system
- **SQLAlchemy 2.0.23**: SQL toolkit and ORM with async support
- **aiomysql 0.2.0**: Async MySQL driver for Python
- **Alembic 1.13.0**: Database migration tool

### AI & Language Models
- **OpenAI 1.3.7**: Whisper for transcription, GPT-4 for summarization
- **Anthropic 0.7.7**: Claude models as alternative to OpenAI
- **LangChain 0.0.350**: AI framework for prompt engineering
- **LangGraph 0.0.1**: Graph-based workflows for AI

### Cache & Message Queue
- **Redis 5.0.1**: In-memory data store for caching and sessions
- **Celery 5.3.4**: Distributed task queue system
- **Flower 2.0.1**: Real-time Celery monitoring tool

### Security & Authentication
- **python-jose 3.3.0**: JWT token creation and validation
- **passlib[bcrypt] 1.7.4**: Password hashing and verification
- **python-dotenv 1.0.0**: Environment variable management
- **cryptography**: Secure cryptographic operations

### Document Processing
- **python-docx 1.1.0**: Microsoft Word document generation
- **reportlab 4.0.7**: PDF document creation
- **weasyprint 60.1**: HTML to PDF conversion
- **python-pptx 0.6.23**: PowerPoint presentation generation
- **Pillow 10.1.0**: Image processing library
- **markdown2 2.4.12**: Markdown to HTML conversion

### Azure Integration
- **azure-storage-blob**: Blob storage client library
- **azure-identity**: Azure authentication

### Development & Testing
- **pytest**: Testing framework
- **black 23.0.0**: Code formatter for consistent style
- **flake8**: Linter for code quality
- **mypy**: Static type checker for Python

---

## 📁 Project Structure

```
backend/
├── alembic/                              # Database migrations
│   ├── versions/                         # Migration files
│   ├── env.py                            # Alembic environment configuration
│   └── script.py.mako                    # Migration script template
│
├── app/                                  # Main application package
│   ├── api/                              # API layer
│   │   ├── v1/                           # API version 1
│   │   │   ├── endpoints/                # Endpoint implementations
│   │   │   │   ├── auth.py               # Authentication endpoints (login, register)
│   │   │   │   ├── users.py              # User management endpoints
│   │   │   │   ├── transcriptions.py     # Transcription endpoints (upload, list, get)
│   │   │   │   ├── documents.py          # Document generation endpoints
│   │   │   │   ├── summaries.py          # Summary endpoints
│   │   │   │   └── __init__.py
│   │   │   ├── router.py                 # Main API router (aggregates endpoints)
│   │   │   └── __init__.py
│   │   ├── deps.py                       # Dependency injection (auth, db)
│   │   └── __init__.py
│   │
│   ├── core/                             # Core configuration & utilities
│   │   ├── config.py                     # Application settings & environment variables
│   │   ├── security.py                   # Security utilities (JWT, password hashing)
│   │   ├── constants.py                  # Application constants & enums
│   │   ├── logging.py                    # Logging configuration
│   │   └── __init__.py
│   │
│   ├── db/                               # Database layer
│   │   ├── base.py                       # SQLAlchemy declarative base
│   │   ├── session.py                    # Database session and engine setup
│   │   └── __init__.py
│   │
│   ├── models/                           # SQLAlchemy ORM models
│   │   ├── user.py                       # User model with password hashing
│   │   ├── transcription.py              # Transcription model with status tracking
│   │   ├── document.py                   # Document model
│   │   └── __init__.py
│   │
│   ├── schemas/                          # Pydantic request/response schemas
│   │   ├── user.py                       # User schemas (Create, Update, Response)
│   │   ├── auth.py                       # Authentication schemas (Login, Register, Token)
│   │   ├── transcription.py              # Transcription schemas
│   │   ├── document.py                   # Document schemas
│   │   ├── common.py                     # Common schemas (ApiResponse, Pagination)
│   │   └── __init__.py
│   │
│   ├── services/                         # Business logic layer
│   │   ├── storage/                      # Storage services
│   │   │   ├── azure_blob.py             # Azure Blob Storage client
│   │   │   └── __init__.py
│   │   ├── transcription/                # Transcription services
│   │   │   ├── whisper_service.py        # OpenAI Whisper integration
│   │   │   └── __init__.py
│   │   ├── summarization/                # Summarization services
│   │   │   ├── openai_service.py         # OpenAI GPT summarization
│   │   │   └── __init__.py
│   │   └── __init__.py
│   │
│   ├── tasks/                            # Celery background tasks
│   │   ├── celery_app.py                 # Celery app initialization and config
│   │   ├── transcription_tasks.py        # Transcription processing tasks
│   │   ├── document_tasks.py             # Document generation tasks
│   │   └── __init__.py
│   │
│   ├── utils/                            # Utility functions
│   │   ├── file_utils.py                 # File handling (validation, naming)
│   │   ├── text_utils.py                 # Text processing (cleaning, formatting)
│   │   ├── time_utils.py                 # Time utilities (formatting, calculations)
│   │   ├── validation.py                 # Input validation functions
│   │   ├── helpers.py                    # General helper functions
│   │   └── __init__.py
│   │
│   ├── middleware/                       # Custom middleware
│   │   └── __init__.py
│   │
│   ├── main.py                           # FastAPI application entry point
│   └── __init__.py
│
├── scripts/                              # Utility scripts
│   ├── create_admin.py                   # Script to create admin user
│   └── __init__.py (if needed)
│
├── logs/                                 # Application logs directory
│   └── .gitkeep
│
├── .env.example                          # Environment variables template
├── .gitignore                            # Git ignore patterns
├── requirements.txt                      # Core dependencies
├── requirements-dev.txt                  # Development dependencies
├── pyproject.toml                        # Project metadata & tool configuration
├── alembic.ini                           # Alembic configuration
├── Dockerfile                            # Docker image definition
├── docker-compose.yml                    # Docker Compose orchestration
└── README.md                             # This file
```

---

## 🔧 Prerequisites

### System Requirements
- **Python 3.11+** (download from [python.org](https://www.python.org/))
- **MySQL 8.0+** (download from [mysql.com](https://www.mysql.com/))
- **Redis 7.0+** (download from [redis.io](https://redis.io/))
- **Git** (for version control)

### Optional (for Docker-based setup)
- **Docker** (install from [docker.com](https://www.docker.com/))
- **Docker Compose** (included with Docker Desktop)

### API Keys & Services
- **OpenAI API Key** (from [platform.openai.com](https://platform.openai.com/)) - for Whisper & GPT-4
- **Azure Storage Account** - for file storage (optional, can use local storage)
- **Anthropic API Key** (optional) - for Claude models

---

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/transcribeflow-ai.git
cd transcribeflow-ai/backend
```

### Step 2: Create Virtual Environment

#### Windows
```bash
python -m venv venv
venv\Scripts\activate
```

#### Linux/macOS
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
# Upgrade pip
pip install --upgrade pip

# Install core dependencies
pip install -r requirements.txt

# Install development dependencies (optional)
pip install -r requirements-dev.txt
```

### Step 4: Environment Configuration

Create `.env` file from template:

```bash
cp .env.example .env
```

Edit `.env` with your configuration (see Configuration section below).

### Step 5: Database Setup

#### Option A: Using Docker Compose (Recommended)
```bash
docker-compose up -d mysql redis
```

#### Option B: Local MySQL Installation
Ensure MySQL is running and accessible at localhost:3306

#### Create Database
```bash
mysql -u root -p
CREATE DATABASE transcribeflow_db;
CREATE USER 'transcribeflow_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON transcribeflow_db.* TO 'transcribeflow_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Step 6: Run Database Migrations

```bash
alembic upgrade head
```

### Step 7: Create Admin User (Optional)

```bash
python -m scripts.create_admin
```

---

## ⚙️ Configuration

### Environment Variables (.env)

Create `.env` file with the following variables:

```env
# ================================
# APPLICATION SETTINGS
# ================================
APP_NAME=TranscribeFlow AI
APP_VERSION=1.0.0
DEBUG=True
ENVIRONMENT=development

# ================================
# DATABASE CONFIGURATION
# ================================
DATABASE_URL=mysql+aiomysql://transcribeflow_user:your_password@localhost:3306/transcribeflow_db
DB_POOL_SIZE=20
DB_MAX_OVERFLOW=0

# ================================
# REDIS CONFIGURATION
# ================================
REDIS_URL=redis://localhost:6379/0

# ================================
# SECURITY
# ================================
SECRET_KEY=your-super-secret-key-min-32-characters-change-this-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

# ================================
# AZURE BLOB STORAGE (Optional)
# ================================
AZURE_STORAGE_CONNECTION_STRING=DefaultEndpointsProtocol=https;AccountName=your_account;AccountKey=your_key
AZURE_STORAGE_CONTAINER_NAME=transcriptions

# ================================
# OPENAI CONFIGURATION
# ================================
OPENAI_API_KEY=sk-your-openai-api-key
OPENAI_WHISPER_MODEL=whisper-1
OPENAI_SUMMARIZATION_MODEL=gpt-4-turbo-preview

# ================================
# CELERY CONFIGURATION
# ================================
CELERY_BROKER_URL=redis://localhost:6379/1
CELERY_RESULT_BACKEND=redis://localhost:6379/2

# ================================
# FILE UPLOAD LIMITS
# ================================
MAX_FILE_SIZE=2147483648
ALLOWED_AUDIO_EXTENSIONS=.mp3,.wav,.m4a,.flac,.ogg,.aac,.wma
ALLOWED_VIDEO_EXTENSIONS=.mp4,.avi,.mov,.mkv,.webm

# ================================
# TRANSCRIPTION SETTINGS
# ================================
TRANSCRIPTION_LANGUAGE=auto
MIN_SPEAKERS=1
MAX_SPEAKERS=10

# ================================
# CORS CONFIGURATION
# ================================
CORS_ORIGINS=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000"]
```

---

## 🗄️ Database Setup

### Running Migrations

Create a new migration (if you modify models):

```bash
alembic revision --autogenerate -m "Description of changes"
```

Apply migrations:

```bash
alembic upgrade head
```

Rollback migrations:

```bash
alembic downgrade -1
```

View migration history:

```bash
alembic history
```

---

## 🏃 Running the Application

### Option 1: Direct Python (Development)

```bash
# Terminal 1: Start the FastAPI server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# Terminal 2: Start Celery worker
celery -A app.tasks.celery_app worker --loglevel=info

# Terminal 3 (Optional): Start Flower monitoring
celery -A app.tasks.celery_app flower --port=5555
```

### Option 2: Docker Compose (Recommended)

```bash
# Start all services (MySQL, Redis, Backend, Celery, Flower)
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop all services
docker-compose down

# Stop and remove volumes (data will be deleted)
docker-compose down -v
```

### Access Points

- **FastAPI Docs**: http://localhost:8000/docs
- **Alternative Docs**: http://localhost:8000/redoc
- **Flower (Celery Monitor)**: http://localhost:5555
- **Health Check**: http://localhost:8000/health

---

## 📡 API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login user and get JWT token |
| POST | `/api/v1/auth/logout` | Logout user |

### User Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/users/me` | Get current user profile |
| PUT | `/api/v1/users/me` | Update user profile |

### Transcription Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/transcriptions/upload` | Upload audio/video file |
| GET | `/api/v1/transcriptions/` | List all transcriptions (paginated) |
| GET | `/api/v1/transcriptions/{id}` | Get transcription details |
| DELETE | `/api/v1/transcriptions/{id}` | Delete transcription |

### Document Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/documents/generate` | Generate document |
| GET | `/api/v1/documents/` | List documents |
| GET | `/api/v1/documents/{id}/download` | Download document |

### Summary Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/summaries/` | List summaries |
| GET | `/api/v1/summaries/{id}` | Get summary details |

---

## 🔄 Background Tasks

### Celery Tasks

#### Transcription Processing
Triggered when a file is uploaded. Process:
1. Validates file format and size
2. Downloads file from Azure Blob Storage
3. Extracts audio using FFmpeg (if video)
4. Transcribes using OpenAI Whisper
5. Summarizes transcript using GPT-4
6. Updates database with results
7. Cleans up temporary files

```bash
# Monitor tasks in real-time
celery -A app.tasks.celery_app events

# Or use Flower dashboard
celery -A app.tasks.celery_app flower --port=5555
```

---

## ✅ File Verification

### Backend Files Verification

All required files have been created and verified:

#### Core Application Files
- ✅ `app/main.py` - FastAPI application entry point
- ✅ `app/__init__.py` - Package marker

#### API Layer
- ✅ `app/api/__init__.py`, `app/api/deps.py`
- ✅ `app/api/v1/router.py` - Main API router
- ✅ `app/api/v1/endpoints/auth.py` - Authentication
- ✅ `app/api/v1/endpoints/users.py` - User management
- ✅ `app/api/v1/endpoints/transcriptions.py` - Transcription handling
- ✅ `app/api/v1/endpoints/documents.py` - Document generation
- ✅ `app/api/v1/endpoints/summaries.py` - Summary endpoints

#### Configuration
- ✅ `app/core/config.py` - Settings management
- ✅ `app/core/security.py` - Security utilities
- ✅ `app/core/constants.py` - Application constants
- ✅ `app/core/logging.py` - Logging setup

#### Database
- ✅ `app/db/base.py` - SQLAlchemy base
- ✅ `app/db/session.py` - Database session management
- ✅ `app/models/user.py` - User model
- ✅ `app/models/transcription.py` - Transcription model
- ✅ `app/models/document.py` - Document model

#### Schemas
- ✅ `app/schemas/user.py`, `auth.py`, `transcription.py`, `document.py`, `common.py`

#### Services
- ✅ `app/services/storage/azure_blob.py` - Azure Blob Storage
- ✅ `app/services/transcription/whisper_service.py` - Whisper integration
- ✅ `app/services/summarization/openai_service.py` - GPT summarization

#### Tasks
- ✅ `app/tasks/celery_app.py` - Celery configuration
- ✅ `app/tasks/transcription_tasks.py` - Transcription tasks
- ✅ `app/tasks/document_tasks.py` - Document generation tasks

#### Utilities
- ✅ `app/utils/file_utils.py`, `text_utils.py`, `time_utils.py`, `validation.py`, `helpers.py`

#### Configuration Files
- ✅ `requirements.txt` - Core dependencies (50 packages)
- ✅ `requirements-dev.txt` - Development dependencies
- ✅ `.env.example` - Environment template
- ✅ `pyproject.toml` - Project configuration
- ✅ `Dockerfile` - Docker image definition
- ✅ `docker-compose.yml` - Docker Compose setup
- ✅ `alembic.ini` - Alembic configuration
- ✅ `.gitignore` - Git exclusions

#### Database Migrations
- ✅ `alembic/env.py` - Migration environment
- ✅ `alembic/script.py.mako` - Migration template

#### Scripts
- ✅ `scripts/create_admin.py` - Admin user creation

### Total Backend Files: **50+ files** ✅ All verified and correctly structured

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Database Connection Error
```
Error: Can't connect to MySQL server
```
**Solution:**
- Ensure MySQL is running: `mysql --version`
- Check DATABASE_URL in .env
- Verify credentials and hostname
- Use Docker: `docker-compose up -d mysql`

#### 2. Redis Connection Error
```
Error: Error 111 connecting to localhost:6379
```
**Solution:**
- Start Redis: `docker-compose up -d redis`
- Or install locally and start: `redis-server`

#### 3. OpenAI API Error
```
Error: AuthenticationError: Incorrect API key provided
```
**Solution:**
- Verify OPENAI_API_KEY in .env
- Check key is active at platform.openai.com
- Ensure no extra spaces in key

#### 4. File Upload Error
```
Error: File size exceeds maximum limit
```
**Solution:**
- Check MAX_FILE_SIZE in .env
- Default is 2GB (2147483648 bytes)

#### 5. Celery Tasks Not Running
```
Task queue appears empty
```
**Solution:**
- Ensure Celery worker is running: `celery -A app.tasks.celery_app worker`
- Check Redis is accessible
- View logs: `celery -A app.tasks.celery_app worker --loglevel=debug`

#### 6. Import Errors
```
ModuleNotFoundError: No module named 'app'
```
**Solution:**
- Ensure you're in the backend directory
- Activate virtual environment
- Run: `pip install -r requirements.txt`

---

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org/)
- [Celery Documentation](https://docs.celeryproject.org/)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Alembic Tutorial](https://alembic.sqlalchemy.org/)

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 🤝 Support

For issues, questions, or contributions, please create an issue or pull request on the repository.

---

**Built with ❤️ by the TranscribeFlow Backend Team**
