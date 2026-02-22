"""Patients serializers."""

from __future__ import annotations

from datetime import date

from rest_framework import serializers

from .models import Patient


class PatientListSerializer(serializers.ModelSerializer):
    """Read serializer for patient list output."""

    age = serializers.IntegerField(read_only=True)

    class Meta:
        model = Patient
        fields = ["id", "full_name", "email", "date_of_birth", "age"]


class PatientCreateSerializer(serializers.ModelSerializer):
    """Write serializer for patient creation."""

    class Meta:
        model = Patient
        fields = ["full_name", "date_of_birth", "email"]

    def validate_date_of_birth(self, value: date) -> date:
        """Ensure date of birth is not in the future."""
        if value > date.today():
            raise serializers.ValidationError("Date of birth cannot be in the future.")
        return value
