from app.services.db import get_db_connection

def upsert_user(user: dict):
    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO users (
            descope_user_id,
            email,
            email_verified,
            given_name,
            middle_name,
            family_name
        )
        VALUES (%s,%s,%s,%s,%s,%s)
        ON CONFLICT (descope_user_id)
        DO UPDATE SET
            email = EXCLUDED.email,
            email_verified = EXCLUDED.email_verified,
            given_name  = COALESCE(EXCLUDED.given_name, users.given_name),
            middle_name = COALESCE(EXCLUDED.middle_name, users.middle_name),
            family_name = COALESCE(EXCLUDED.family_name, users.family_name),
            updated_at = CURRENT_TIMESTAMP
    """, (
        user["descope_user_id"],
        user["email"],
        user["email_verified"],
        user.get("given_name"),
        user.get("middle_name"),
        user.get("family_name"),
    ))

    conn.commit()
    cur.close()
    conn.close()