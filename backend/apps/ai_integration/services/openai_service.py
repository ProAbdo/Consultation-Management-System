"""OpenAI-backed AI summary service implementation."""

from __future__ import annotations

import logging

from django.conf import settings
from openai import OpenAI
from openai import OpenAIError

from apps.ai_integration.exceptions import AIConfigurationError, AISummaryGenerationError
from apps.ai_integration.prompts import SUMMARY_SYSTEM_PROMPT, SUMMARY_USER_PROMPT_TEMPLATE

from .base import BaseAISummaryService

logger = logging.getLogger(__name__)


class OpenAISummaryService(BaseAISummaryService):
    """OpenAI strategy implementation for consultation summaries."""

    def __init__(self) -> None:
        """Initialize OpenAI client from environment-backed settings."""
        if not settings.OPENAI_API_KEY:
            raise AIConfigurationError("OPENAI_API_KEY is not configured.")
        self._client = OpenAI(api_key=settings.OPENAI_API_KEY)
        self._model = settings.OPENAI_MODEL

    def generate_summary(self, symptoms: str, diagnosis: str | None = None) -> str:
        """Generate summary by calling OpenAI Chat Completions API."""
        diagnosis_text = diagnosis if diagnosis else "Not provided"
        user_prompt = SUMMARY_USER_PROMPT_TEMPLATE.format(
            symptoms=symptoms.strip(),
            diagnosis=diagnosis_text.strip(),
        )
        try:
            response = self._client.chat.completions.create(
                model=self._model,
                messages=[
                    {"role": "system", "content": SUMMARY_SYSTEM_PROMPT},
                    {"role": "user", "content": user_prompt},
                ],
                temperature=0.2,
            )
        except OpenAIError as exc:
            logger.exception("OpenAI API call failed.")
            raise AISummaryGenerationError("OpenAI summary generation failed.") from exc
        except Exception as exc:  # noqa: BLE001
            logger.exception("Unexpected AI provider error.")
            raise AISummaryGenerationError("Unexpected AI summary generation error.") from exc

        content = response.choices[0].message.content if response.choices else None
        if not content:
            raise AISummaryGenerationError("AI provider returned an empty summary.")
        return content.strip()
