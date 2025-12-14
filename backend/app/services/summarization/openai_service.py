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
                        "content": "You are a helpful assistant that summarizes text concisely."
                    },
                    {
                        "role": "user",
                        "content": f"Please summarize the following text in {max_length} characters:\n\n{text}"
                    }
                ]
            )
            return response.choices[0].message.content
        except Exception as e:
            logger.error(f"Summarization error: {str(e)}")
            raise
