"""Consultation serializers."""

from __future__ import annotations

from rest_framework import serializers

from apps.patients.models import Patient

from .models import Consultation


class ConsultationPatientSerializer(serializers.ModelSerializer):
    """Compact nested serializer for patient fields used in consultation responses."""

    class Meta:
        model = Patient
        fields = ["id", "full_name", "email"]


class ConsultationListSerializer(serializers.ModelSerializer):
    """Read serializer for consultation listing."""

    patient = ConsultationPatientSerializer(read_only=True)

    class Meta:
        model = Consultation
        fields = ["id", "patient", "symptoms", "diagnosis", "ai_summary", "created_at"]


class ConsultationCreateSerializer(serializers.ModelSerializer):
    """Write serializer for consultation creation."""

    class Meta:
        model = Consultation
        fields = ["patient", "symptoms", "diagnosis"]

    def validate_symptoms(self, value: str) -> str:
        """Ensure symptoms field is not empty or whitespace."""
        if not value or not value.strip():
            raise serializers.ValidationError("Symptoms are required.")
        return value.strip()


class ConsultationSummarySerializer(serializers.ModelSerializer):
    """Read serializer for summary generation response."""

    patient = ConsultationPatientSerializer(read_only=True)

    class Meta:
        model = Consultation
        fields = [
            "id",
            "patient",
            "symptoms",
            "diagnosis",
            "ai_summary",
            "created_at",
            "updated_at",
        ]
