"""Consultation models."""

from __future__ import annotations

from django.db import models

from apps.patients.models import Patient
from core.models import TimeStampedModel


class Consultation(TimeStampedModel):
    """Represents a patient consultation event."""

    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name="consultations")
    symptoms = models.TextField()
    diagnosis = models.TextField(blank=True, default="")
    ai_summary = models.TextField(blank=True, null=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        """Return readable object representation."""
        return f"Consultation #{self.id} - {self.patient.full_name}"

    def can_generate_summary(self) -> bool:
        """Return whether AI summary generation is allowed."""
        return bool(self.symptoms.strip()) and not bool(self.ai_summary)
