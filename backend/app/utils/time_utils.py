from datetime import datetime, timedelta
from typing import Optional


def format_duration(seconds: int) -> str:
    """Format duration in seconds to HH:MM:SS"""
    hours = seconds // 3600
    minutes = (seconds % 3600) // 60
    secs = seconds % 60
    
    if hours > 0:
        return f"{hours:02d}:{minutes:02d}:{secs:02d}"
    return f"{minutes:02d}:{secs:02d}"


def parse_timestamp(timestamp_str: str) -> Optional[int]:
    """Parse timestamp string to seconds"""
    try:
        parts = timestamp_str.split(':')
        if len(parts) == 3:
            h, m, s = map(int, parts)
            return h * 3600 + m * 60 + s
        elif len(parts) == 2:
            m, s = map(int, parts)
            return m * 60 + s
        return None
    except:
        return None


def get_expiry_time(days: int = 7) -> datetime:
    """Get expiry time from now"""
    return datetime.utcnow() + timedelta(days=days)
