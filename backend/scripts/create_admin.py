from sqlalchemy import select
import uuid

from app.db.session import SessionLocal
from app.models.user import User
from app.core.security import get_password_hash


def create_admin():
    """Create admin user"""
    db = SessionLocal()
    try:
        # Check if admin exists
        result = db.execute(
            select(User).where(User.email == "admin@transcribeflow.ai")
        )
        if result.scalar_one_or_none():
            print("Admin user already exists")
            return
        
        # Create admin
        admin = User(
            id=str(uuid.uuid4()),
            email="admin@transcribeflow.ai",
            hashed_password=get_password_hash("admin123"),
            full_name="Admin User",
            tier="enterprise",
            is_active=True,
            is_verified=True
        )
        db.add(admin)
        db.commit()
        print("Admin user created successfully")
    finally:
        db.close()


if __name__ == "__main__":
    create_admin()
