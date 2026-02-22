"""Consultation filters."""

from __future__ import annotations

import django_filters

from .models import Consultation


class ConsultationFilter(django_filters.FilterSet):
    """Filter consultations by patient and created date range."""

    patient = django_filters.NumberFilter(field_name="patient_id")
    created_at = django_filters.DateFromToRangeFilter(field_name="created_at")

    class Meta:
        model = Consultation
        fields = ["patient", "created_at"]
