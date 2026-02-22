"""AI service factory and exports."""

from __future__ import annotations

from django.conf import settings
from django.core.exceptions import ImproperlyConfigured

from .base import BaseAISummaryService
from .gemini_service import GeminiSummaryService
from .mock_service import MockAISummaryService
from .openai_service import OpenAISummaryService


def get_ai_service() -> BaseAISummaryService:
    """Instantiate AI service implementation configured in settings."""
    if settings.USE_MOCK_AI_SUMMARY:
        return MockAISummaryService()

    provider_map: dict[str, type[BaseAISummaryService]] = {
        "mock": MockAISummaryService,
        "openai": OpenAISummaryService,
        "gemini": GeminiSummaryService,
    }

    provider = settings.AI_SUMMARY_PROVIDER
    service_class = provider_map.get(provider)
    if service_class is None:
        raise ImproperlyConfigured(
            "AI_SUMMARY_PROVIDER must be one of: mock, openai, gemini."
        )
    return service_class()
