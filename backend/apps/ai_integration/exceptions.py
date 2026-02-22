"""Custom exceptions for AI integration."""

from __future__ import annotations

from rest_framework.exceptions import APIException


class AISummaryGenerationError(Exception):
    """Raised when AI summary generation fails."""


class AIConfigurationError(AISummaryGenerationError):
    """Raised for invalid AI service configuration."""


class AIServiceAPIException(APIException):
    """REST-friendly exception used when AI calls fail."""

    status_code = 503
    default_detail = "AI summary service is temporarily unavailable."
    default_code = "ai_service_unavailable"
