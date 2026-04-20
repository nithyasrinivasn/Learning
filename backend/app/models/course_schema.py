from pydantic import BaseModel

class CourseCreate(BaseModel):
    name: str
    cost: int

class CourseResponse(BaseModel):
    id: int
    name: str
    cost: int

    class Config:
        orm_mode = True