from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from passlib.context import CryptContext
from fastapi import HTTPException, status
import hashlib
import re
import logging

from app.core.config import settings

logger = logging.getLogger(__name__)

# Use argon2 as primary, bcrypt as fallback for password hashing
pwd_context = CryptContext(
    schemes=["argon2", "bcrypt"],
    deprecated="auto",
)


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Create JWT access token"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.JWT_ALGORITHM)
    return encoded_jwt


def verify_token(token: str) -> dict:
    """Verify JWT token"""
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.JWT_ALGORITHM])
        return payload
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )


def _hash_password_pre_bcrypt(password: str) -> str:
    """
    Pre-hash password using SHA256 to handle passwords longer than 72 bytes.
    This ensures bcrypt always receives a 64-character SHA256 hash.
    """
    return hashlib.sha256(password.encode('utf-8')).hexdigest()


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify password against hash.
    Supports both argon2 and bcrypt hashes.
    """
    if not plain_password or not hashed_password:
        return False
    
    try:
        # Try direct verification (works for both argon2 and bcrypt)
        result = pwd_context.verify(plain_password, hashed_password)
        if result:
            return True
    except ValueError as e:
        # Bcrypt error, might be due to long password
        logger.debug(f"Direct verification failed: {str(e)}")
    except Exception as e:
        logger.debug(f"Verification error: {str(e)}")
    
    # Try with pre-hashing as fallback (for bcrypt with long passwords)
    try:
        prehashed = _hash_password_pre_bcrypt(plain_password)
        result = pwd_context.verify(prehashed, hashed_password)
        if result:
            return True
    except Exception as e:
        logger.debug(f"Pre-hashed verification failed: {str(e)}")
    
    return False


def get_password_hash(password: str) -> str:
    """
    Hash password safely using argon2.
    Falls back to bcrypt with pre-hashing if argon2 fails.
    """
    try:
        # Use argon2 (primary algorithm - handles any password length)
        return pwd_context.hash(password)
    except Exception as e:
        logger.warning(f"Argon2 hashing failed, using bcrypt: {str(e)}")
        try:
            # Fallback: pre-hash with SHA256 then use bcrypt
            prehashed = _hash_password_pre_bcrypt(password)
            return pwd_context.hash(prehashed)
        except Exception as e2:
            logger.error(f"Password hashing failed completely: {str(e2)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Password hashing error"
            )


def validate_password(password: str) -> bool:
    """Validate password strength and length"""
    # Check minimum length (7 characters)
    if len(password) < settings.PASSWORD_MIN_LENGTH:
        return False
    
    # Check maximum length (25 characters or 1000 bytes UTF-8)
    if len(password) > 25 or len(password.encode('utf-8')) > 1000:
        return False
    
    # Check for at least one uppercase letter
    if not re.search(r'[A-Z]', password):
        return False
    
    # Check for at least one lowercase letter
    if not re.search(r'[a-z]', password):
        return False
    
    # Check for at least one digit
    if not re.search(r'\d', password):
        return False
    
    return True
