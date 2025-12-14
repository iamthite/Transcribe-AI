from celery import Task
import asyncio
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
