from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class UserBase(BaseModel):
    username: str
    email: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True

class ProgressBase(BaseModel):
    clavicular_ratio: float
    biacromial_width: float
    aesthetic_score: int

class ProgressCreate(ProgressBase):
    pass

class ProgressResponse(ProgressBase):
    id: int
    user_id: int
    date: datetime

    class Config:
        from_attributes = True

class ProductBase(BaseModel):
    name: str
    price: str
    description: str
    icon: str

class ProductResponse(ProductBase):
    id: int

    class Config:
        from_attributes = True
