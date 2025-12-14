from fastapi import APIRouter

from app.api.v1.endpoints import auth, users, transcriptions, documents, summaries

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(transcriptions.router, prefix="/transcriptions", tags=["transcriptions"])
api_router.include_router(documents.router, prefix="/documents", tags=["documents"])
api_router.include_router(summaries.router, prefix="/summaries", tags=["summaries"])
