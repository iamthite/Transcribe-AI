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
