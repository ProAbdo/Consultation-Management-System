"""AI integration app configuration."""

from __future__ import annotations

from django.apps import AppConfig


class AiIntegrationConfig(AppConfig):
    """Configuration for AI integration app."""

    default_auto_field = "django.db.models.BigAutoField"
    name = "apps.ai_integration"
