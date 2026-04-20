from descope import DescopeClient
from dotenv import load_dotenv
import os
import json
import base64

load_dotenv()

DESCOPE_PROJECT_ID = os.getenv("DESCOPE_PROJECT_ID")
client = DescopeClient(project_id=DESCOPE_PROJECT_ID)

def _decode_jwt_payload(token: str) -> dict:
    payload = token.split(".")[1]
    payload += "=" * (-len(payload) % 4)
    return json.loads(base64.urlsafe_b64decode(payload))

def validate_session(token: str) -> dict | None:
    try:
        client.validate_session(token)
        payload = _decode_jwt_payload(token)

        return {
            "descope_user_id": payload["sub"],
            "email": payload["email"],
            "email_verified": True,
        }
    except Exception as e:
        print("Descope validation failed:", e)
        return None