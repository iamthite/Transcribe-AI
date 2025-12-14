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
