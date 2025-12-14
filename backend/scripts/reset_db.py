"""
Reset database - deletes all tables and recreates them
Run this script to start fresh with new password hashing
"""
import os
import sys

# Add backend to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from app.db.session import engine
from app.db.base import Base

def reset_database():
    """Reset database"""
    print("⚠️  WARNING: This will delete all data in the database!")
    confirm = input("Type 'yes' to confirm: ")
    
    if confirm.lower() != 'yes':
        print("Cancelled.")
        return
    
    print("Dropping all tables...")
    Base.metadata.drop_all(bind=engine)
    print("✓ Tables dropped")
    
    print("Creating all tables...")
    Base.metadata.create_all(bind=engine)
    print("✓ Tables created")
    
    print("\n✅ Database reset complete!")
    print("You can now register with a new account.")

if __name__ == "__main__":
    reset_database()
