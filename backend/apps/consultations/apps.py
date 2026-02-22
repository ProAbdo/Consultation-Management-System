"""Consultations app configuration."""

from __future__ import annotations

from django.apps import AppConfig


class ConsultationsConfig(AppConfig):
    """Configuration for consultations app."""

    default_auto_field = "django.db.models.BigAutoField"
    name = "apps.consultations"
