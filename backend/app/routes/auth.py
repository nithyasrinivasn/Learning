from fastapi import APIRouter, Depends, HTTPException, Body
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.services.descope import validate_session
from app.models.user import upsert_user

router = APIRouter(prefix="/auth", tags=["Auth"])
security = HTTPBearer()

@router.post("/descope")
def descope_auth(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    body: dict | None = Body(None),
):
    token = credentials.credentials
    user = validate_session(token)

    if not user:
        raise HTTPException(status_code=401, detail="Invalid session")

    if body:
        user["given_name"] = body.get("given_name")
        user["middle_name"] = body.get("middle_name")
        user["family_name"] = body.get("family_name")

    upsert_user(user)
    return {"message": "User stored successfully "}