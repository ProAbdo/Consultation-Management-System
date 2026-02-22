"""Admin configuration for patients."""

from __future__ import annotations

from django.contrib import admin

from .models import Patient


@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    """Patient admin list configuration."""

    list_display = ("id", "full_name", "email", "date_of_birth", "created_at")
    search_fields = ("full_name", "email")
    ordering = ("-created_at",)
