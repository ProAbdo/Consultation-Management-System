"""Admin configuration for consultations."""

from __future__ import annotations

from django.contrib import admin

from .models import Consultation


@admin.register(Consultation)
class ConsultationAdmin(admin.ModelAdmin):
    """Consultation admin list configuration."""

    list_display = ("id", "patient", "created_at", "updated_at")
    search_fields = ("patient__full_name", "symptoms", "diagnosis")
    list_filter = ("created_at",)
    ordering = ("-created_at",)
