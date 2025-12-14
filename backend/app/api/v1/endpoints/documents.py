from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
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
def generate_document(
    data: DocumentCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Generate document from transcription"""
    # Check transcription exists and belongs to user
    result = db.execute(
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
    db.commit()
    db.refresh(document)
    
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
