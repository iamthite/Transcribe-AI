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
                transcript = openai.Audio.transcribe(
                    model=settings.OPENAI_MODEL,
                    file=audio_file,
                    language=language
                )
            return transcript
        except Exception as e:
            logger.error(f"Transcription error: {str(e)}")
            raise
