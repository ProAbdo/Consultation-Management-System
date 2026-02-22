"""Patients models."""

from __future__ import annotations

from datetime import date

from django.db import models

from core.models import TimeStampedModel


class Patient(TimeStampedModel):
    """Represents a patient profile."""

    full_name = models.CharField(max_length=255)
    date_of_birth = models.DateField()
    email = models.EmailField(unique=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        """Return readable object representation."""
        return f"{self.full_name} <{self.email}>"

    @property
    def age(self) -> int:
        """Calculate current age in years."""
        today = date.today()
        years = today.year - self.date_of_birth.year
        if (today.month, today.day) < (self.date_of_birth.month, self.date_of_birth.day):
            years -= 1
        return years
