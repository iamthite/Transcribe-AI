from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import select
from datetime import timedelta
import uuid
import logging

from app.db.session import get_db
from app.schemas.auth import LoginRequest, RegisterRequest, TokenResponse
from app.schemas.user import User as UserSchema
from app.schemas.common import ApiResponse
from app.models.user import User
from app.core.security import (
    verify_password,
    get_password_hash,
    create_access_token,
    validate_password
)
from app.core.config import settings

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/register", response_model=ApiResponse[TokenResponse])
def register(
    data: RegisterRequest,
    db: Session = Depends(get_db)
):
    """Register new user"""
    logger.info(f"Registration attempt for email: {data.email}")
    
    try:
        # Check if user exists
        result = db.execute(select(User).where(User.email == data.email))
        if result.scalar_one_or_none():
            logger.warning(f"Registration failed: Email already registered - {data.email}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Validate password strength
        if not validate_password(data.password):
            logger.warning(f"Registration failed: Weak password - {data.email}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Password must be 7-25 characters and contain at least one uppercase letter, one lowercase letter, and one number"
            )
        
        # Create user
        user = User(
            id=str(uuid.uuid4()),
            email=data.email,
            hashed_password=get_password_hash(data.password),
            full_name=data.full_name,
            tier="free"
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        
        logger.info(f"Registration successful: {data.email}")
        
        # Create token
        access_token = create_access_token(
            data={"sub": user.id},
            expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        )
        
        return ApiResponse(
            data=TokenResponse(
                access_token=access_token,
                user=UserSchema.from_orm(user)
            ),
            message="Registration successful"
        )
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Registration error: {str(e)}", exc_info=True)
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Registration failed. Please try again."
        )


@router.post("/login", response_model=ApiResponse[TokenResponse])
def login(
    data: LoginRequest,
    db: Session = Depends(get_db)
):
    """User login"""
    logger.info(f"Login attempt for email: {data.email}")
    
    # Get user
    result = db.execute(select(User).where(User.email == data.email))
    user = result.scalar_one_or_none()
    
    if not user:
        logger.warning(f"Login failed: User not found - {data.email}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    # Verify password
    password_valid = verify_password(data.password, user.hashed_password)
    if not password_valid:
        logger.warning(f"Login failed: Invalid password - {data.email}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )
    
    if not user.is_active:
        logger.warning(f"Login failed: User inactive - {data.email}")
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is inactive"
        )
    
    # Create token
    access_token = create_access_token(
        data={"sub": user.id},
        expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    logger.info(f"Login successful: {data.email}")
    
    return ApiResponse(
        data=TokenResponse(
            access_token=access_token,
            user=UserSchema.from_orm(user)
        ),
        message="Login successful"
    )


@router.post("/logout", response_model=ApiResponse)
def logout():
    """User logout"""
    return ApiResponse(message="Successfully logged out")
