"""Tests for AI integration services."""

from __future__ import annotations

import pytest
from django.core.exceptions import ImproperlyConfigured
from django.test import override_settings

from apps.ai_integration.exceptions import AIConfigurationError
from apps.ai_integration.services import get_ai_service
from apps.ai_integration.services.base import BaseAISummaryService
from apps.ai_integration.services.gemini_service import GeminiSummaryService
from apps.ai_integration.services.mock_service import MockAISummaryService
from apps.ai_integration.services.openai_service import OpenAISummaryService


@pytest.mark.django_db
def test_mock_service_generate_summary() -> None:
    """Mock service should return deterministic summary content."""
    service = MockAISummaryService()
    summary = service.generate_summary(symptoms="Fatigue and dizziness", diagnosis="Anemia")
    assert "Clinical Summary" in summary
    assert "Anemia" in summary


@override_settings(USE_MOCK_AI_SUMMARY=True, AI_SUMMARY_PROVIDER="mock")
def test_get_ai_service_returns_configured_instance() -> None:
    """Factory should return configured strategy instance."""
    service = get_ai_service()
    assert isinstance(service, BaseAISummaryService)
    assert isinstance(service, MockAISummaryService)


@override_settings(USE_MOCK_AI_SUMMARY=False, AI_SUMMARY_PROVIDER="openai", OPENAI_API_KEY="test-key")
def test_get_ai_service_returns_openai_service_when_mock_disabled() -> None:
    """Factory returns OpenAI strategy when provider is openai."""
    service = get_ai_service()
    assert isinstance(service, OpenAISummaryService)


@override_settings(USE_MOCK_AI_SUMMARY=False, AI_SUMMARY_PROVIDER="openai", OPENAI_API_KEY="")
def test_get_ai_service_raises_when_openai_key_missing() -> None:
    """Factory raises configuration error when OpenAI mode is enabled without key."""
    with pytest.raises(AIConfigurationError):
        get_ai_service()


@override_settings(USE_MOCK_AI_SUMMARY=False, AI_SUMMARY_PROVIDER="gemini", GEMINI_API_KEY="test-key")
def test_get_ai_service_returns_gemini_service_when_provider_is_gemini() -> None:
    """Factory returns Gemini strategy when provider is gemini."""
    service = get_ai_service()
    assert isinstance(service, GeminiSummaryService)


@override_settings(USE_MOCK_AI_SUMMARY=False, AI_SUMMARY_PROVIDER="gemini", GEMINI_API_KEY="")
def test_get_ai_service_raises_when_gemini_key_missing() -> None:
    """Factory raises configuration error when Gemini mode is enabled without key."""
    with pytest.raises(AIConfigurationError):
        get_ai_service()


@override_settings(USE_MOCK_AI_SUMMARY=False, AI_SUMMARY_PROVIDER="invalid")
def test_get_ai_service_raises_for_invalid_provider() -> None:
    """Factory rejects unsupported provider names."""
    with pytest.raises(ImproperlyConfigured):
        get_ai_service()
