"""Google Gemini-backed AI summary service implementation."""

from __future__ import annotations

import logging
from typing import Any

import google.generativeai as genai
from google.api_core.exceptions import NotFound
from django.conf import settings

from apps.ai_integration.exceptions import (
    AIConfigurationError,
    AISummaryGenerationError,
)
from apps.ai_integration.prompts import (
    SUMMARY_SYSTEM_PROMPT,
    SUMMARY_USER_PROMPT_TEMPLATE,
)

from .base import BaseAISummaryService

logger = logging.getLogger(__name__)


class GeminiSummaryService(BaseAISummaryService):
    """Gemini strategy implementation for consultation summaries."""

    def __init__(self) -> None:
        """Initialize Gemini client from environment-backed settings."""
        if not settings.GEMINI_API_KEY:
            raise AIConfigurationError("GEMINI_API_KEY is not configured.")

        genai.configure(api_key=settings.GEMINI_API_KEY)
        self._configured_model = settings.GEMINI_MODEL.strip()

    def _call_model(self, model_name: str, prompt: str) -> Any:
        """Execute Gemini generate_content for a specific model."""
        model = genai.GenerativeModel(
            model_name=model_name,
            system_instruction=SUMMARY_SYSTEM_PROMPT,
        )
        return model.generate_content(
            prompt,
            generation_config={"temperature": 0.2},
        )

    @staticmethod
    def _extract_text(response: Any) -> str:
        """Extract text output from Gemini response payload."""
        response_text = getattr(response, "text", None)
        if response_text:
            return str(response_text).strip()

        candidates = getattr(response, "candidates", None) or []
        for candidate in candidates:
            candidate_content = getattr(candidate, "content", None)
            parts = getattr(candidate_content, "parts", None) or []
            merged = "".join(getattr(part, "text", "") for part in parts).strip()
            if merged:
                return merged
        return ""

    def generate_summary(self, symptoms: str, diagnosis: str | None = None) -> str:
        """Generate summary by calling Gemini API."""
        diagnosis_text = diagnosis.strip() if diagnosis else "Not provided"
        user_prompt = SUMMARY_USER_PROMPT_TEMPLATE.format(
            symptoms=symptoms.strip(),
            diagnosis=diagnosis_text,
        )

        attempted_models: list[str] = []
        not_found_error: Exception | None = None
        response = self._call_model(self._configured_model, user_prompt)
        summary = self._extract_text(response)

        logger.error(
            "No compatible Gemini model found. Attempted models: %s", attempted_models
        )
        raise AISummaryGenerationError(
            "No compatible Gemini model was found for this API key/project. "
            "Set GEMINI_MODEL to a supported model or enable USE_MOCK_AI_SUMMARY."
        ) from not_found_error
