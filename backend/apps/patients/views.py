"""Patients API views."""

from __future__ import annotations

import logging
from typing import Any

from rest_framework import mixins, status, viewsets
from rest_framework.request import Request
from rest_framework.response import Response

from .filters import PatientFilter
from .models import Patient
from .serializers import PatientCreateSerializer, PatientListSerializer

logger = logging.getLogger(__name__)


class PatientViewSet(mixins.ListModelMixin, mixins.CreateModelMixin, viewsets.GenericViewSet):
    """Expose patient list and create endpoints."""

    queryset = Patient.objects.all().order_by("-created_at")
    filterset_class = PatientFilter

    def get_serializer_class(self) -> type[PatientListSerializer | PatientCreateSerializer]:
        """Select serializer by action."""
        if self.action == "create":
            return PatientCreateSerializer
        return PatientListSerializer

    def create(self, request: Request, *args: Any, **kwargs: Any) -> Response:
        """Create a patient and return list serializer output."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        patient = serializer.save()
        logger.info("Patient created: patient_id=%s", patient.id)
        read_serializer = PatientListSerializer(patient, context=self.get_serializer_context())
        headers = self.get_success_headers(read_serializer.data)
        return Response(read_serializer.data, status=status.HTTP_201_CREATED, headers=headers)
