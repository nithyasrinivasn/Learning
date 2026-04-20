from apscheduler.schedulers.background import BackgroundScheduler
from datetime import datetime
import os
import pandas as pd
from sqlalchemy.orm import Session

from app.services.db import get_db
from app.models.course import Course


def export_courses_to_excel():
    print("Scheduler started export at:", datetime.now())

    db: Session = next(get_db())
    courses = db.query(Course).order_by(Course.id.asc()).all()

    if not courses:
        print("No courses found to export")
        return

    data = [
        {"Course Name": c.name, "Cost": c.cost}
        for c in courses
    ]

    df = pd.DataFrame(data)

    os.makedirs("exports", exist_ok=True)
    filename = f"exports/courses_{datetime.now().strftime('%Y_%m_%d_%H_%M')}.xlsx"
    df.to_excel(filename, index=False)

    print(f"Excel exported successfully: {filename}")


def start_scheduler():
    scheduler = BackgroundScheduler()
    scheduler.add_job(
        export_courses_to_excel,
        trigger="cron",
        hour=11,
        minute=0
    )
    scheduler.start()
    print("Scheduler started (runs daily at 11:00 AM)")