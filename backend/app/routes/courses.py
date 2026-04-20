from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.services.db import get_db
from app.models.course import Course
from app.models.course_schema import CourseCreate

router = APIRouter(prefix="/courses", tags=["Courses"])

@router.get("")
def list_courses(
    page: int = 1,
    limit: int = 5,
    db: Session = Depends(get_db),
):
    offset = (page - 1) * limit
    total = db.query(Course).count()

    data = (
        db.query(Course)
        .order_by(Course.id.asc())
        .offset(offset)
        .limit(limit)
        .all()
    )

    return {
        "data": data,
        "total": total,
        "page": page,
        "limit": limit,
    }

@router.get("/all")
def list_all_courses(db: Session = Depends(get_db)):
    return db.query(Course).order_by(Course.id.asc()).all()

@router.post("")
def create_course(
    course: CourseCreate,
    db: Session = Depends(get_db),
):
    existing = db.query(Course).filter(Course.name == course.name).first()
    if existing:
        raise HTTPException(status_code=400, detail="Course already exists")

    db_course = Course(name=course.name, cost=course.cost)
    db.add(db_course)
    db.commit()
    db.refresh(db_course)
    return db_course

@router.post("/import")
def import_courses(
    courses: List[CourseCreate],
    db: Session = Depends(get_db),
):
    inserted = 0
    skipped = 0

    for course in courses:
        exists = db.query(Course).filter(Course.name == course.name).first()
        if exists:
            skipped += 1
            continue

        db_course = Course(name=course.name, cost=course.cost)
        db.add(db_course)
        inserted += 1

    db.commit()

    return {
        "inserted": inserted,
        "skipped": skipped,
    }

@router.delete("/{course_id}")
def remove_course(
    course_id: int,
    db: Session = Depends(get_db),
):
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")

    db.delete(course)
    db.commit()
    return {"message": "Course deleted"}
