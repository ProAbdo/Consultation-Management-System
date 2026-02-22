"""Authentication app configuration."""

from __future__ import annotations

from django.apps import AppConfig


class AuthenticationConfig(AppConfig):
    """Application config for authentication endpoints."""

    default_auto_field = "django.db.models.BigAutoField"
    name = "apps.authentication"

