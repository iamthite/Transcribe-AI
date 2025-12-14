from typing import Any, Dict, List, Optional
import json


def dict_to_json(data: Dict) -> str:
    """Convert dictionary to JSON string"""
    return json.dumps(data, indent=2)


def json_to_dict(json_str: str) -> Dict:
    """Convert JSON string to dictionary"""
    try:
        return json.loads(json_str)
    except json.JSONDecodeError:
        return {}


def paginate_list(items: List[Any], page: int, size: int) -> Dict:
    """Paginate a list of items"""
    total = len(items)
    start = (page - 1) * size
    end = start + size
    
    return {
        "items": items[start:end],
        "total": total,
        "page": page,
        "size": size,
        "pages": (total + size - 1) // size
    }


def get_client_ip(request) -> Optional[str]:
    """Get client IP address from request"""
    forwarded = request.headers.get("X-Forwarded-For")
    if forwarded:
        return forwarded.split(",")[0]
    return request.client.host if request.client else None
