# ============================================
# FILE: backend/app/api/v1/endpoints/auth.py
# ============================================
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import uuid
from datetime import timedelta

from app.db.session import get_db
from app.schemas.auth import LoginRequest, RegisterRequest, TokenResponse
from app.schemas.user import User as UserSchema
from app.schemas.common import ApiResponse
from app.models.user import User
from app.core.security import (
    verify_password,
    get_password_hash,
    create_access_token,
    validate_password
)
from app.core.config import settings

router = APIRouter()


@router.post("/register", response_model=ApiResponse[TokenResponse])
async def register(
    data: RegisterRequest,
    db: AsyncSession = Depends(get_db)
):
    """Register new user"""
    # Check if user exists
    result = await db.execute(select(User).where(User.email == data.email))
    if result.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Validate password
    if not validate_password(data.password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Password must be at least {settings.PASSWORD_MIN_LENGTH} characters"
        )
    
    # Create user
    user = User(
        id=str(uuid.uuid4()),
        email=data.email,
        hashed_password=get_password_hash(data.password),
        full_name=data.full_name,
        tier="free"
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)
    
    # Create token
    access_token = create_access_token(
        data={"sub": user.id},
        expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return ApiResponse(
        data=TokenResponse(
            access_token=access_token,
            user=UserSchema.from_orm(user)
        )
    )


@router.post("/login", response_model=ApiResponse[TokenResponse])
async def login(
    data: LoginRequest,
    db: AsyncSession = Depends(get_db)
):
    """User login"""
    # Get user
    result = await db.execute(select(User).where(User.email == data.email))
    user = result.scalar_one_or_none()
    
    if not user or not verify_password(data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is inactive"
        )
    
    # Create token
    access_token = create_access_token(
        data={"sub": user.id},
        expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return ApiResponse(
        data=TokenResponse(
            access_token=access_token,
            user=UserSchema.from_orm(user)
        )
    )


@router.post("/logout", response_model=ApiResponse)
async def logout():
    """User logout"""
    return ApiResponse(message="Successfully logged out")

# ============================================
# FILE: backend/app/api/v1/endpoints/users.py
# ============================================
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.api.deps import get_current_active_user
from app.models.user import User
from app.schemas.user import User as UserSchema, UserUpdate
from app.schemas.common import ApiResponse

router = APIRouter()


@router.get("/me", response_model=ApiResponse[UserSchema])
async def get_current_user_profile(
    current_user: User = Depends(get_current_active_user)
):
    """Get current user profile"""
    return ApiResponse(data=UserSchema.from_orm(current_user))


@router.put("/me", response_model=ApiResponse[UserSchema])
async def update_user_profile(
    data: UserUpdate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Update user profile"""
    if data.full_name:
        current_user.full_name = data.full_name
    if data.avatar_url:
        current_user.avatar_url = data.avatar_url
    
    await db.commit()
    await db.refresh(current_user)
    
    return ApiResponse(data=UserSchema.from_orm(current_user))

# ============================================
# FILE: backend/app/api/v1/endpoints/transcriptions.py
# ============================================
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, status, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
import uuid
from typing import Optional

from app.db.session import get_db
from app.api.deps import get_current_active_user
from app.models.user import User
from app.models.transcription import Transcription
from app.schemas.transcription import (
    Transcription as TranscriptionSchema,
    TranscriptionListResponse,
    TranscriptionCreate
)
from app.schemas.common import ApiResponse
from app.services.storage.azure_blob import AzureBlobService
from app.tasks.transcription_tasks import process_transcription_task
from app.utils.file_utils import generate_unique_filename, validate_file_extension
from app.core.config import settings

router = APIRouter()
storage_service = AzureBlobService()


@router.post("/upload", response_model=ApiResponse[TranscriptionSchema])
async def upload_file(
    file: UploadFile = File(...),
    language: str = "en",
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Upload file for transcription"""
    # Validate file extension
    allowed_extensions = (
        settings.ALLOWED_AUDIO_EXTENSIONS + 
        settings.ALLOWED_VIDEO_EXTENSIONS
    )
    if not validate_file_extension(file.filename, allowed_extensions):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid file format"
        )
    
    # Check file size
    file_content = await file.read()
    if len(file_content) > settings.MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File size exceeds maximum limit"
        )
    
    # Generate unique filename and upload
    unique_filename = generate_unique_filename(file.filename)
    file_url = await storage_service.upload_file(
        file_content,
        unique_filename,
        content_type=file.content_type
    )
    
    # Create transcription record
    transcription = Transcription(
        id=str(uuid.uuid4()),
        user_id=current_user.id,
        filename=file.filename,
        file_size=len(file_content),
        file_url=file_url,
        language=language,
        status="pending"
    )
    db.add(transcription)
    await db.commit()
    await db.refresh(transcription)
    
    # Start background task
    process_transcription_task.delay(transcription.id)
    
    return ApiResponse(
        data=TranscriptionSchema.from_orm(transcription),
        message="File uploaded successfully. Transcription started."
    )


@router.get("", response_model=ApiResponse[TranscriptionListResponse])
async def list_transcriptions(
    page: int = Query(1, ge=1),
    size: int = Query(10, ge=1, le=100),
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """List user transcriptions"""
    # Count total
    count_result = await db.execute(
        select(func.count(Transcription.id)).where(
            Transcription.user_id == current_user.id
        )
    )
    total = count_result.scalar()
    
    # Get paginated results
    result = await db.execute(
        select(Transcription)
        .where(Transcription.user_id == current_user.id)
        .order_by(Transcription.created_at.desc())
        .offset((page - 1) * size)
        .limit(size)
    )
    transcriptions = result.scalars().all()
    
    return ApiResponse(
        data=TranscriptionListResponse(
            items=[TranscriptionSchema.from_orm(t) for t in transcriptions],
            total=total,
            page=page,
            size=size,
            pages=(total + size - 1) // size
        )
    )


@router.get("/{transcription_id}", response_model=ApiResponse[TranscriptionSchema])
async def get_transcription(
    transcription_id: str,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Get transcription by ID"""
    result = await db.execute(
        select(Transcription).where(
            Transcription.id == transcription_id,
            Transcription.user_id == current_user.id
        )
    )
    transcription = result.scalar_one_or_none()
    
    if not transcription:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Transcription not found"
        )
    
    return ApiResponse(data=TranscriptionSchema.from_orm(transcription))


@router.delete("/{transcription_id}", response_model=ApiResponse)
async def delete_transcription(
    transcription_id: str,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Delete transcription"""
    result = await db.execute(
        select(Transcription).where(
            Transcription.id == transcription_id,
            Transcription.user_id == current_user.id
        )
    )
    transcription = result.scalar_one_or_none()
    
    if not transcription:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Transcription not found"
        )
    
    # Delete file from storage
    await storage_service.delete_file(transcription.file_url)
    
    # Delete from database
    await db.delete(transcription)
    await db.commit()
    
    return ApiResponse(message="Transcription deleted successfully")

# ============================================
# FILE: backend/app/api/v1/endpoints/documents.py
# ============================================
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
import uuid

from app.db.session import get_db
from app.api.deps import get_current_active_user
from app.models.user import User
from app.models.transcription import Transcription
from app.models.document import Document
from app.schemas.document import DocumentCreate, Document as DocumentSchema
from app.schemas.common import ApiResponse
from app.tasks.document_tasks import generate_document_task

router = APIRouter()


@router.post("/generate", response_model=ApiResponse[DocumentSchema])
async def generate_document(
    data: DocumentCreate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Generate document from transcription"""
    # Check transcription exists and belongs to user
    result = await db.execute(
        select(Transcription).where(
            Transcription.id == data.transcription_id,
            Transcription.user_id == current_user.id
        )
    )
    transcription = result.scalar_one_or_none()
    
    if not transcription:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Transcription not found"
        )
    
    if transcription.status != "completed":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Transcription is not completed yet"
        )
    
    # Create document record
    document = Document(
        id=str(uuid.uuid4()),
        transcription_id=data.transcription_id,
        format=data.format,
        file_url=""  # Will be updated by task
    )
    db.add(document)
    await db.commit()
    await db.refresh(document)
    
    # Start background task
    generate_document_task.delay(
        document.id,
        data.transcription_id,
        data.format,
        data.include_summary,
        data.include_timestamps
    )
    
    return ApiResponse(
        data=DocumentSchema.from_orm(document),
        message="Document generation started"
    )

# ============================================
# FILE: backend/app/api/v1/endpoints/summaries.py
# ============================================
from fastapi import APIRouter

router = APIRouter()

# Summary endpoints will be similar to documents

# ============================================
# FILE: backend/app/services/__init__.py
# ============================================
"""Services package"""

# ============================================
# FILE: backend/app/services/storage/__init__.py
# ============================================
"""Storage services"""

# ============================================
# FILE: backend/app/services/storage/azure_blob.py
# ============================================
from azure.storage.blob import BlobServiceClient, BlobClient
from typing import Optional
import logging

from app.core.config import settings

logger = logging.getLogger(__name__)


class AzureBlobService:
    """Azure Blob Storage service"""
    
    def __init__(self):
        self.connection_string = settings.AZURE_STORAGE_CONNECTION_STRING
        self.container_name = settings.AZURE_STORAGE_CONTAINER_NAME
        
        if self.connection_string:
            self.blob_service_client = BlobServiceClient.from_connection_string(
                self.connection_string
            )
        else:
            self.blob_service_client = None
            logger.warning("Azure Storage connection string not configured")
    
    async def upload_file(
        self,
        file_content: bytes,
        filename: str,
        content_type: Optional[str] = None
    ) -> str:
        """Upload file to blob storage"""
        if not self.blob_service_client:
            raise Exception("Azure Storage not configured")
        
        blob_client = self.blob_service_client.get_blob_client(
            container=self.container_name,
            blob=filename
        )
        
        blob_client.upload_blob(
            file_content,
            overwrite=True,
            content_settings={'content_type': content_type} if content_type else None
        )
        
        return blob_client.url
    
    async def download_file(self, file_url: str) -> bytes:
        """Download file from blob storage"""
        blob_client = BlobClient.from_blob_url(file_url)
        return blob_client.download_blob().readall()
    
    async def delete_file(self, file_url: str) -> None:
        """Delete file from blob storage"""
        blob_client = BlobClient.from_blob_url(file_url)
        blob_client.delete_blob()

# ============================================
# FILE: backend/app/services/transcription/__init__.py
# ============================================
"""Transcription services"""

# ============================================
# FILE: backend/app/services/transcription/whisper_service.py
# ============================================
import openai
from typing import Optional, Dict
import logging

from app.core.config import settings

logger = logging.getLogger(__name__)


class WhisperService:
    """OpenAI Whisper transcription service"""
    
    def __init__(self):
        openai.api_key = settings.OPENAI_API_KEY
    
    async def transcribe(
        self,
        audio_file_path: str,
        language: Optional[str] = None
    ) -> Dict:
        """Transcribe audio file"""
        try:
            with open(audio_file_path, 'rb') as audio_file:
                response = openai.Audio.transcribe(
                    model=settings.OPENAI_MODEL,
                    file=audio_file,
                    language=language if language != "auto" else None,
                    response_format="verbose_json"
                )
            
            return {
                "text": response.text,
                "duration": response.duration,
                "language": response.language,
                "segments": response.segments if hasattr(response, 'segments') else []
            }
        except Exception as e:
            logger.error(f"Transcription error: {str(e)}")
            raise

# ============================================
# FILE: backend/app/services/summarization/__init__.py
# ============================================
"""Summarization services"""

# ============================================
# FILE: backend/app/services/summarization/openai_service.py
# ============================================
import openai
from typing import Optional
import logging

from app.core.config import settings

logger = logging.getLogger(__name__)


class OpenAISummarizationService:
    """OpenAI summarization service"""
    
    def __init__(self):
        openai.api_key = settings.OPENAI_API_KEY
    
    async def summarize(
        self,
        text: str,
        max_length: int = 500
    ) -> str:
        """Generate summary from text"""
        try:
            response = openai.ChatCompletion.create(
                model=settings.OPENAI_SUMMARIZATION_MODEL,
                messages=[
                    {
                        "role": "system",
                        "content": "You are a helpful assistant that creates concise summaries."
                    },
                    {
                        "role": "user",
                        "content": f"Summarize the following text in about {max_length} words:\n\n{text}"
                    }
                ],
                max_tokens=max_length * 2,
                temperature=0.7
            )
            
            return response.choices[0].message.content
        except Exception as e:
            logger.error(f"Summarization error: {str(e)}")
            raise

# ============================================
# FILE: backend/app/tasks/__init__.py
# ============================================
"""Background tasks"""

# ============================================
# FILE: backend/app/tasks/celery_app.py
# ============================================
from celery import Celery

from app.core.config import settings

celery_app = Celery(
    "transcribeflow",
    broker=settings.CELERY_BROKER_URL,
    backend=settings.CELERY_RESULT_BACKEND
)

celery_app.conf.update(
    task_track_started=settings.CELERY_TASK_TRACK_STARTED,
    task_time_limit=settings.CELERY_TASK_TIME_LIMIT,
    worker_prefetch_multiplier=1,
    task_acks_late=True,
)

# ============================================
# FILE: backend/app/tasks/transcription_tasks.py
# ============================================
from celery import Task
import logging
from sqlalchemy import select
import tempfile
import os

from app.tasks.celery_app import celery_app
from app.db.session import AsyncSessionLocal
from app.models.transcription import Transcription
from app.services.transcription.whisper_service import WhisperService
from app.services.summarization.openai_service import OpenAISummarizationService
from app.services.storage.azure_blob import AzureBlobService

logger = logging.getLogger(__name__)


@celery_app.task(bind=True, max_retries=3)
def process_transcription_task(self: Task, transcription_id: str):
    """Process transcription in background"""
    import asyncio
    asyncio.run(_process_transcription(self, transcription_id))


async def _process_transcription(task: Task, transcription_id: str):
    """Actual transcription processing"""
    async with AsyncSessionLocal() as db:
        try:
            # Get transcription
            result = await db.execute(
                select(Transcription).where(Transcription.id == transcription_id)
            )
            transcription = result.scalar_one_or_none()
            
            if not transcription:
                logger.error(f"Transcription {transcription_id} not found")
                return
            
            # Update status
            transcription.status = "processing"
            await db.commit()
            
            # Download file
            storage_service = AzureBlobService()
            file_content = await storage_service.download_file(transcription.file_url)
            
            # Save to temporary file
            with tempfile.NamedTemporaryFile(delete=False, suffix='.mp3') as temp_file:
                temp_file.write(file_content)
                temp_path = temp_file.name
            
            try:
                # Transcribe
                whisper_service = WhisperService()
                result = await whisper_service.transcribe(
                    temp_path,
                    language=transcription.language
                )
                
                transcription.transcript = result["text"]
                transcription.duration = result.get("duration")
                
                # Generate summary
                summarization_service = OpenAISummarizationService()
                summary = await summarization_service.summarize(result["text"])
                transcription.summary = summary
                
                transcription.status = "completed"
                
            finally:
                # Clean up temp file
                if os.path.exists(temp_path):
                    os.remove(temp_path)
            
            await db.commit()
            logger.info(f"Transcription {transcription_id} completed successfully")
            
        except Exception as e:
            logger.error(f"Error processing transcription {transcription_id}: {str(e)}")
            transcription.status = "failed"
            transcription.error_message = str(e)
            await db.commit()
            raise

# ============================================
# FILE: backend/app/tasks/document_tasks.py
# ============================================
from celery import Task
import logging

from app.tasks.celery_app import celery_app

logger = logging.getLogger(__name__)


@celery_app.task(bind=True, max_retries=3)
def generate_document_task(
    self: Task,
    document_id: str,
    transcription_id: str,
    format: str,
    include_summary: bool,
    include_timestamps: bool
):
    """Generate document in background"""
    import asyncio
    asyncio.run(_generate_document(
        self, document_id, transcription_id, format,
        include_summary, include_timestamps
    ))


async def _generate_document(
    task: Task,
    document_id: str,
    transcription_id: str,
    format: str,
    include_summary: bool,
    include_timestamps: bool
):
    """Actual document generation"""
    # Document generation logic here
    logger.info(f"Generating document {document_id} in format {format}")
    pass

# ============================================
# FILE: backend/app/middleware/__init__.py
# ============================================
"""Middleware package"""

# ============================================
# FILE: backend/scripts/create_admin.py
# ============================================
import asyncio
import uuid
from sqlalchemy import select

from app.db.session import AsyncSessionLocal
from app.models.user import User
from app.core.security import get_password_hash


async def create_admin():
    """Create admin user"""
    async with AsyncSessionLocal() as db:
        # Check if admin exists
        result = await db.execute(
            select(User).where(User.email == "admin@transcribeflow.ai")
        )
        if result.scalar_one_or_none():
            print("Admin user already exists")
            return
        
        # Create admin
        admin = User(
            id=str(uuid.uuid4()),
            email="admin@transcribeflow.ai",
            hashed_password=get_password_hash("admin123"),
            full_name="Admin User",
            tier="enterprise",
            is_active=True,
            is_verified=True
        )
        db.add(admin)
        await db.commit()
        print("Admin user created successfully")


if __name__ == "__main__":
    asyncio.run(create_admin())