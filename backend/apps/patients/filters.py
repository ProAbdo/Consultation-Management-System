"""Patients filters."""

from __future__ import annotations

import django_filters

from .models import Patient


class PatientFilter(django_filters.FilterSet):
    """Filter patients by supported query params."""

    full_name = django_filters.CharFilter(field_name="full_name", lookup_expr="icontains")

    class Meta:
        model = Patient
        fields = ["full_name"]
