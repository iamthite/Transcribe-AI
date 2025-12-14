from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from typing import Optional
import uuid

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
def upload_file(
    file: UploadFile = File(...),
    language: str = "en",
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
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
    file_content = file.file.read()
    if len(file_content) > settings.MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File size exceeds maximum limit"
        )
    
    # Generate unique filename and upload
    unique_filename = generate_unique_filename(file.filename)
    file_url = storage_service.upload_file(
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
    db.commit()
    db.refresh(transcription)
    
    # Start background task
    process_transcription_task.delay(transcription.id)
    
    return ApiResponse(
        data=TranscriptionSchema.from_orm(transcription),
        message="File uploaded successfully. Transcription started."
    )


@router.get("", response_model=ApiResponse[TranscriptionListResponse])
def list_transcriptions(
    page: int = Query(1, ge=1),
    size: int = Query(10, ge=1, le=100),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """List user transcriptions"""
    # Count total
    count_result = db.execute(
        select(func.count(Transcription.id)).where(
            Transcription.user_id == current_user.id
        )
    )
    total = count_result.scalar()
    
    # Get paginated results
    result = db.execute(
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
def get_transcription(
    transcription_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get transcription by ID"""
    result = db.execute(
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
def delete_transcription(
    transcription_id: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Delete transcription"""
    result = db.execute(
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
    storage_service.delete_file(transcription.file_url)
    
    # Delete from database
    db.delete(transcription)
    db.commit()
    
    return ApiResponse(message="Transcription deleted successfully")
