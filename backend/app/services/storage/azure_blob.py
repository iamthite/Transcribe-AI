from azure.storage.blob import BlobServiceClient, BlobClient
from typing import Optional
import logging

from app.core.config import settings

logger = logging.getLogger(__name__)


class AzureBlobService:
    """Azure Blob Storage service"""
    
    def __init__(self):
        self.connection_string = settings.AZURE_STORAGE_CONNECTION_STRING
        self.container_name = settings.AZURE_STORAGE_CONTAINER_NAME
        
        if self.connection_string:
            self.blob_service_client = BlobServiceClient.from_connection_string(
                self.connection_string
            )
        else:
            self.blob_service_client = None
    
    async def upload_file(
        self,
        file_content: bytes,
        filename: str,
        content_type: Optional[str] = None
    ) -> str:
        """Upload file to blob storage"""
        if not self.blob_service_client:
            raise ValueError("Azure Storage connection string not configured")
        
        blob_client = self.blob_service_client.get_blob_client(
            container=self.container_name,
            blob=filename
        )
        
        blob_client.upload_blob(
            file_content,
            overwrite=True,
            content_settings={'content_type': content_type} if content_type else None
        )
        
        return blob_client.url
    
    async def download_file(self, file_url: str) -> bytes:
        """Download file from blob storage"""
        blob_client = BlobClient.from_blob_url(file_url)
        return blob_client.download_blob().readall()
    
    async def delete_file(self, file_url: str) -> None:
        """Delete file from blob storage"""
        blob_client = BlobClient.from_blob_url(file_url)
        blob_client.delete_blob()
