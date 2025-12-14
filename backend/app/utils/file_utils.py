import os
from pathlib import Path
from typing import Optional
import uuid


def generate_unique_filename(original_filename: str) -> str:
    """Generate unique filename"""
    ext = Path(original_filename).suffix
    unique_id = str(uuid.uuid4())
    return f"{unique_id}{ext}"


def get_file_extension(filename: str) -> str:
    """Get file extension"""
    return Path(filename).suffix.lower()


def validate_file_extension(filename: str, allowed_extensions: list) -> bool:
    """Validate file extension"""
    ext = get_file_extension(filename)
    return ext in allowed_extensions


def format_file_size(size_bytes: int) -> str:
    """Format file size to human readable"""
    for unit in ['B', 'KB', 'MB', 'GB']:
        if size_bytes < 1024.0:
            return f"{size_bytes:.2f} {unit}"
        size_bytes /= 1024.0
    return f"{size_bytes:.2f} TB"
