import hmac
from fastapi import Depends, Header, HTTPException, status

from app.config import Settings, get_settings


def verify_internal_service_token(
    x_internal_service_token: str | None = Header(default=None, alias="X-Internal-Service-Token"),
    settings: Settings = Depends(get_settings),
) -> None:
    """Enforce internal LAN service authentication between Laravel API and Python service."""
    if not x_internal_service_token or not hmac.compare_digest(
        x_internal_service_token,
        settings.internal_service_token,
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing internal service token.",
        )
