from pydantic import BaseModel
from datetime import datetime

class TodoBase(BaseModel):
    title: str
    completed: bool = False

class TodoCreate(TodoBase):
    pass

class TodoUpdate(BaseModel):
    title: str | None = None
    completed: bool | None = None

class TodoOut(TodoBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True