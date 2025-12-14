# ============================================
# FILE: backend/app/db/__init__.py
# ============================================
"""Database package"""

# ============================================
# FILE: backend/app/db/base.py
# ============================================
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

# Import all models here for Alembic
from app.models.user import User
from app.models.transcription import Transcription
from app.models.document import Document

# ============================================
# FILE: backend/app/db/session.py
# ============================================
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from typing import AsyncGenerator

from app.core.config import settings

engine = create_async_engine(
    settings.DATABASE_URL,
    pool_size=settings.DB_POOL_SIZE,
    max_overflow=settings.DB_MAX_OVERFLOW,
    echo=settings.DB_ECHO,
    pool_pre_ping=True,
)

AsyncSessionLocal = sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autocommit=False,
    autoflush=False,
)


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """Get database session"""
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()

# ============================================
# FILE: backend/app/models/__init__.py
# ============================================
"""Database models"""

# ============================================
# FILE: backend/app/models/user.py
# ============================================
from sqlalchemy import Column, String, Boolean, DateTime, Enum
from sqlalchemy.sql import func
from datetime import datetime
import enum

from app.db.base import Base


class UserTierEnum(str, enum.Enum):
    FREE = "free"
    PREMIUM = "premium"
    ENTERPRISE = "enterprise"


class User(Base):
    __tablename__ = "users"
    
    id = Column(String(36), primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    tier = Column(Enum(UserTierEnum), default=UserTierEnum.FREE, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    is_verified = Column(Boolean, default=False, nullable=False)
    avatar_url = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

# ============================================
# FILE: backend/app/models/transcription.py
# ============================================
from sqlalchemy import Column, String, Integer, Text, DateTime, ForeignKey, Enum, BigInteger
from datetime import datetime
import enum

from app.db.base import Base


class TranscriptionStatusEnum(str, enum.Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class Transcription(Base):
    __tablename__ = "transcriptions"
    
    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False, index=True)
    filename = Column(String(500), nullable=False)
    file_size = Column(BigInteger, nullable=False)
    file_url = Column(String(1000), nullable=False)
    status = Column(Enum(TranscriptionStatusEnum), default=TranscriptionStatusEnum.PENDING, index=True)
    language = Column(String(10), default="en", nullable=False)
    duration = Column(Integer, nullable=True)  # in seconds
    transcript = Column(Text, nullable=True)
    summary = Column(Text, nullable=True)
    error_message = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

# ============================================
# FILE: backend/app/models/document.py
# ============================================
from sqlalchemy import Column, String, DateTime, ForeignKey, Enum
from datetime import datetime
import enum

from app.db.base import Base


class DocumentFormatEnum(str, enum.Enum):
    PDF = "pdf"
    DOCX = "docx"
    PPT = "ppt"
    TXT = "txt"
    MARKDOWN = "md"


class Document(Base):
    __tablename__ = "documents"
    
    id = Column(String(36), primary_key=True, index=True)
    transcription_id = Column(String(36), ForeignKey("transcriptions.id"), nullable=False, index=True)
    format = Column(Enum(DocumentFormatEnum), nullable=False)
    file_url = Column(String(1000), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

# ============================================
# FILE: backend/app/schemas/__init__.py
# ============================================
"""Pydantic schemas"""

# ============================================
# FILE: backend/app/schemas/user.py
# ============================================
from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime


class UserBase(BaseModel):
    email: EmailStr
    full_name: str


class UserCreate(UserBase):
    password: str = Field(..., min_length=8)


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    avatar_url: Optional[str] = None


class UserInDB(UserBase):
    id: str
    tier: str
    is_active: bool
    is_verified: bool
    avatar_url: Optional[str]
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class User(UserInDB):
    pass

# ============================================
# FILE: backend/app/schemas/auth.py
# ============================================
from pydantic import BaseModel, EmailStr
from app.schemas.user import User


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    full_name: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: User


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str
    password: str

# ============================================
# FILE: backend/app/schemas/transcription.py
# ============================================
from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class TranscriptionBase(BaseModel):
    language: str = "en"


class TranscriptionCreate(TranscriptionBase):
    filename: str
    file_size: int
    file_url: str


class TranscriptionUpdate(BaseModel):
    transcript: Optional[str] = None
    summary: Optional[str] = None
    status: Optional[str] = None


class TranscriptionInDB(TranscriptionBase):
    id: str
    user_id: str
    filename: str
    file_size: int
    file_url: str
    status: str
    duration: Optional[int]
    transcript: Optional[str]
    summary: Optional[str]
    error_message: Optional[str]
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class Transcription(TranscriptionInDB):
    pass


class TranscriptionListResponse(BaseModel):
    items: list[Transcription]
    total: int
    page: int
    size: int
    pages: int

# ============================================
# FILE: backend/app/schemas/document.py
# ============================================
from pydantic import BaseModel
from datetime import datetime


class DocumentCreate(BaseModel):
    transcription_id: str
    format: str
    include_summary: bool = True
    include_timestamps: bool = True


class DocumentInDB(BaseModel):
    id: str
    transcription_id: str
    format: str
    file_url: str
    created_at: datetime
    
    class Config:
        from_attributes = True


class Document(DocumentInDB):
    pass

# ============================================
# FILE: backend/app/schemas/common.py
# ============================================
from pydantic import BaseModel
from typing import Generic, TypeVar, Optional

T = TypeVar('T')


class ApiResponse(BaseModel, Generic[T]):
    success: bool = True
    data: Optional[T] = None
    message: Optional[str] = None


class ErrorResponse(BaseModel):
    success: bool = False
    error: str
    detail: Optional[str] = None

# ============================================
# FILE: backend/app/api/__init__.py
# ============================================
"""API package"""

# ============================================
# FILE: backend/app/api/deps.py
# ============================================
from typing import AsyncGenerator
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db.session import get_db
from app.core.security import verify_token
from app.models.user import User

security = HTTPBearer()


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncSession = Depends(get_db)
) -> User:
    """Get current authenticated user"""
    token = credentials.credentials
    payload = verify_token(token)
    user_id = payload.get("sub")
    
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials"
        )
    
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Inactive user"
        )
    
    return user


async def get_current_active_user(
    current_user: User = Depends(get_current_user)
) -> User:
    """Get current active user"""
    if not current_user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Inactive user"
        )
    return current_user

# ============================================
# FILE: backend/app/api/v1/__init__.py
# ============================================
"""API v1 package"""

# ============================================
# FILE: backend/app/api/v1/router.py
# ============================================
from fastapi import APIRouter

from app.api.v1.endpoints import auth, users, transcriptions, documents, summaries

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(transcriptions.router, prefix="/transcriptions", tags=["transcriptions"])
api_router.include_router(documents.router, prefix="/documents", tags=["documents"])
api_router.include_router(summaries.router, prefix="/summaries", tags=["summaries"])

# ============================================
# FILE: backend/app/api/v1/endpoints/__init__.py
# ============================================
"""API endpoints"""

# ============================================
# FILE: backend/app/utils/__init__.py
# ============================================
"""Utility functions"""

# ============================================
# FILE: backend/app/utils/file_utils.py
# ============================================
import os
from pathlib import Path
from typing import Optional
import uuid


def generate_unique_filename(original_filename: str) -> str:
    """Generate unique filename"""
    ext = Path(original_filename).suffix
    unique_id = str(uuid.uuid4())
    return f"{unique_id}{ext}"


def get_file_extension(filename: str) -> str:
    """Get file extension"""
    return Path(filename).suffix.lower()


def validate_file_extension(filename: str, allowed_extensions: list) -> bool:
    """Validate file extension"""
    ext = get_file_extension(filename)
    return ext in allowed_extensions


def format_file_size(size_bytes: int) -> str:
    """Format file size to human readable"""
    for unit in ['B', 'KB', 'MB', 'GB']:
        if size_bytes < 1024.0:
            return f"{size_bytes:.2f} {unit}"
        size_bytes /= 1024.0
    return f"{size_bytes:.2f} TB"

# ============================================
# FILE: backend/app/utils/text_utils.py
# ============================================
import re
from typing import List


def clean_text(text: str) -> str:
    """Clean and normalize text"""
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text)
    # Remove special characters
    text = re.sub(r'[^\w\s\.,!?-]', '', text)
    return text.strip()


def extract_keywords(text: str, max_keywords: int = 10) -> List[str]:
    """Extract keywords from text"""
    # Simple keyword extraction
    words = text.lower().split()
    # Remove common stop words
    stop_words = {'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for'}
    keywords = [w for w in words if w not in stop_words and len(w) > 3]
    # Return most frequent words
    from collections import Counter
    return [word for word, count in Counter(keywords).most_common(max_keywords)]


def truncate_text(text: str, max_length: int = 200) -> str:
    """Truncate text to max length"""
    if len(text) <= max_length:
        return text
    return text[:max_length].rsplit(' ', 1)[0] + '...'

# ============================================
# FILE: backend/app/utils/time_utils.py
# ============================================
from datetime import datetime, timedelta
from typing import Optional


def format_duration(seconds: int) -> str:
    """Format duration in seconds to HH:MM:SS"""
    hours = seconds // 3600
    minutes = (seconds % 3600) // 60
    secs = seconds % 60
    
    if hours > 0:
        return f"{hours:02d}:{minutes:02d}:{secs:02d}"
    return f"{minutes:02d}:{secs:02d}"


def parse_timestamp(timestamp_str: str) -> Optional[int]:
    """Parse timestamp string to seconds"""
    try:
        parts = timestamp_str.split(':')
        if len(parts) == 3:
            h, m, s = map(int, parts)
            return h * 3600 + m * 60 + s
        elif len(parts) == 2:
            m, s = map(int, parts)
            return m * 60 + s
        return None
    except:
        return None


def get_expiry_time(days: int = 7) -> datetime:
    """Get expiry time from now"""
    return datetime.utcnow() + timedelta(days=days)

# ============================================
# FILE: backend/app/utils/validation.py
# ============================================
import re
from typing import Optional


def validate_email(email: str) -> bool:
    """Validate email format"""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None


def validate_password_strength(password: str) -> dict:
    """Validate password strength"""
    errors = []
    
    if len(password) < 8:
        errors.append("Password must be at least 8 characters long")
    
    if not re.search(r'[A-Z]', password):
        errors.append("Password must contain at least one uppercase letter")
    
    if not re.search(r'[a-z]', password):
        errors.append("Password must contain at least one lowercase letter")
    
    if not re.search(r'\d', password):
        errors.append("Password must contain at least one digit")
    
    return {
        "valid": len(errors) == 0,
        "errors": errors
    }


def sanitize_filename(filename: str) -> str:
    """Sanitize filename to prevent path traversal"""
    # Remove path separators
    filename = filename.replace('/', '_').replace('\\', '_')
    # Remove null bytes
    filename = filename.replace('\x00', '')
    # Limit length
    if len(filename) > 255:
        name, ext = filename.rsplit('.', 1)
        filename = name[:250] + '.' + ext
    return filename

# ============================================
# FILE: backend/app/utils/helpers.py
# ============================================
from typing import Any, Dict, List, Optional
import json


def dict_to_json(data: Dict) -> str:
    """Convert dictionary to JSON string"""
    return json.dumps(data, indent=2)


def json_to_dict(json_str: str) -> Dict:
    """Convert JSON string to dictionary"""
    try:
        return json.loads(json_str)
    except json.JSONDecodeError:
        return {}


def paginate_list(items: List[Any], page: int, size: int) -> Dict:
    """Paginate a list of items"""
    total = len(items)
    start = (page - 1) * size
    end = start + size
    
    return {
        "items": items[start:end],
        "total": total,
        "page": page,
        "size": size,
        "pages": (total + size - 1) // size
    }


def get_client_ip(request) -> Optional[str]:
    """Get client IP address from request"""
    forwarded = request.headers.get("X-Forwarded-For")
    if forwarded:
        return forwarded.split(",")[0]
    return request.client.host if request.client else None

# ============================================
# FILE: backend/alembic/env.py
# ============================================
from logging.config import fileConfig
from sqlalchemy import engine_from_config
from sqlalchemy import pool
from alembic import context
import asyncio
from sqlalchemy.ext.asyncio import AsyncEngine

from app.core.config import settings
from app.db.base import Base

# this is the Alembic Config object
config = context.config

# Interpret the config file for Python logging
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# Set sqlalchemy.url from settings
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL)

target_metadata = Base.metadata


def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def do_run_migrations(connection):
    context.configure(connection=connection, target_metadata=target_metadata)

    with context.begin_transaction():
        context.run_migrations()


async def run_migrations_online() -> None:
    """Run migrations in 'online' mode."""
    connectable = AsyncEngine(
        engine_from_config(
            config.get_section(config.config_ini_section),
            prefix="sqlalchemy.",
            poolclass=pool.NullPool,
            future=True,
        )
    )

    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)

    await connectable.dispose()


if context.is_offline_mode():
    run_migrations_offline()
else:
    asyncio.run(run_migrations_online())

# ============================================
# FILE: backend/alembic/script.py.mako
# ============================================
"""${message}

Revision ID: ${up_revision}
Revises: ${down_revision | comma,n}
Create Date: ${create_date}

"""
from alembic import op
import sqlalchemy as sa
${imports if imports else ""}

# revision identifiers, used by Alembic.
revision = ${repr(up_revision)}
down_revision = ${repr(down_revision)}
branch_labels = ${repr(branch_labels)}
depends_on = ${repr(depends_on)}


def upgrade() -> None:
    ${upgrades if upgrades else "pass"}


def downgrade() -> None:
    ${downgrades if downgrades else "pass"}

# ============================================
# FILE: backend/.gitignore
# ============================================
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
*.egg-info/
.installed.cfg
*.egg

# Virtual Environment
venv/
ENV/
env/

# Environment Variables
.env
.env.local

# IDE
.vscode/
.idea/
*.swp
*.swo

# Database
*.db
*.sqlite3

# Logs
logs/
*.log

# Testing
.pytest_cache/
htmlcov/
.coverage
.coverage.*
coverage.xml
*.cover

# Alembic
alembic/versions/*.py
!alembic/versions/.gitkeep

# OS
.DS_Store
Thumbs.db