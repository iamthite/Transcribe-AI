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
