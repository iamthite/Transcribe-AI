from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

# Note: Do not import models here to avoid circular imports
# Models should only import Base, not the other way around
