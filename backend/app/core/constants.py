"""Application constants"""

class UserTier:
    FREE = "free"
    PREMIUM = "premium"
    ENTERPRISE = "enterprise"


class TranscriptionStatus:
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class DocumentFormat:
    PDF = "pdf"
    DOCX = "docx"
    PPT = "ppt"
    TXT = "txt"
    MARKDOWN = "md"
