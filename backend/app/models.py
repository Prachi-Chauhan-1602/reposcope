
from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Repository(Base):
    __tablename__ = "repositories"

    id = Column(Integer, primary_key=True, index=True)

    full_name = Column(
        String(255),
        unique=True,
        nullable=False,
        index=True
    )

    name = Column(String(255), nullable=False)

    description = Column(Text, nullable=True)

    language = Column(String(100), nullable=True)

    stars = Column(Integer, default=0)

    url = Column(String(500), nullable=False)

    visibility = Column(String(50), default="public")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
