from celery import Task
from sqlalchemy import select
import logging

from app.tasks.celery_app import celery_app
from app.db.session import SessionLocal
from app.models.transcription import Transcription
from app.services.transcription.whisper_service import WhisperService
from app.services.summarization.openai_service import OpenAISummarizationService
from app.services.storage.azure_blob import AzureBlobService

logger = logging.getLogger(__name__)


@celery_app.task(bind=True, max_retries=3)
def process_transcription_task(self: Task, transcription_id: str):
    """Process transcription in background"""
    _process_transcription(self, transcription_id)


def _process_transcription(task: Task, transcription_id: str):
    """Actual transcription processing"""
    db = SessionLocal()
    try:
        # Get transcription
        result = db.execute(
            select(Transcription).where(Transcription.id == transcription_id)
        )
        transcription = result.scalar_one_or_none()
        
        if not transcription:
            logger.error(f"Transcription {transcription_id} not found")
            return
        
        # Update status to processing
        transcription.status = "processing"
        db.commit()
        
        # Download file from storage
        storage_service = AzureBlobService()
        file_content = storage_service.download_file(transcription.file_url)
        
        # Transcribe
        whisper_service = WhisperService()
        result = whisper_service.transcribe(
            file_content,
            transcription.language
        )
        
        transcription.transcript = result.get("text")
        
        # Summarize if transcript is long
        if len(transcription.transcript) > 500:
            summarization_service = OpenAISummarizationService()
            transcription.summary = summarization_service.summarize(
                transcription.transcript
            )
        
        # Update status to completed
        transcription.status = "completed"
        db.commit()
        
        logger.info(f"Transcription {transcription_id} completed successfully")
        
    except Exception as e:
        logger.error(f"Error processing transcription {transcription_id}: {str(e)}")
        try:
            transcription.status = "failed"
            transcription.error_message = str(e)
            db.commit()
        except:
            pass
    finally:
        db.close()
