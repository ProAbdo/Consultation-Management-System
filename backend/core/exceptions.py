"""Global API exception handling."""

from __future__ import annotations

from typing import Any

from rest_framework.response import Response
from rest_framework.views import exception_handler


def _normalize_details(details: Any) -> Any:
    """Convert DRF error detail objects into JSON-serializable native values."""
    if isinstance(details, dict):
        return {key: _normalize_details(value) for key, value in details.items()}
    if isinstance(details, list):
        return [_normalize_details(item) for item in details]
    return str(details)


def custom_exception_handler(exc: Exception, context: dict[str, Any]) -> Response | None:
    """Return API errors in a consistent JSON envelope."""
    response = exception_handler(exc, context)
    if response is None:
        return response

    details = _normalize_details(response.data)
    code = getattr(exc, "default_code", "error")

    response.data = {
        "success": False,
        "error": {
            "code": str(code),
            "message": str(getattr(exc, "detail", "An unexpected error occurred.")),
            "details": details,
        },
    }
    return response
