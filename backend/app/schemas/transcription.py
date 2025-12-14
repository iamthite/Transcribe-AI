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
