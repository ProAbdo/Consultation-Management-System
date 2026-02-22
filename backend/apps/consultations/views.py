"""Consultations API views."""

from __future__ import annotations

import logging
from typing import Any

from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.request import Request
from rest_framework.response import Response

from apps.ai_integration.exceptions import AIServiceAPIException, AISummaryGenerationError
from apps.ai_integration.services import get_ai_service

from .filters import ConsultationFilter
from .models import Consultation
from .serializers import (
    ConsultationCreateSerializer,
    ConsultationListSerializer,
    ConsultationSummarySerializer,
)

logger = logging.getLogger(__name__)


class ConsultationViewSet(mixins.ListModelMixin, mixins.CreateModelMixin, viewsets.GenericViewSet):
    """Expose consultation list/create and summary generation endpoints."""

    queryset = Consultation.objects.select_related("patient").all().order_by("-created_at")
    filterset_class = ConsultationFilter

    def get_serializer_class(
        self,
    ) -> type[ConsultationListSerializer | ConsultationCreateSerializer | ConsultationSummarySerializer]:
        """Select serializer by action."""
        if self.action == "create":
            return ConsultationCreateSerializer
        if self.action == "generate_summary":
            return ConsultationSummarySerializer
        return ConsultationListSerializer

    def create(self, request: Request, *args: Any, **kwargs: Any) -> Response:
        """Create consultation and return list serializer output."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        consultation = serializer.save()
        logger.info("Consultation created: consultation_id=%s", consultation.id)
        read_serializer = ConsultationListSerializer(
            consultation, context=self.get_serializer_context()
        )
        headers = self.get_success_headers(read_serializer.data)
        return Response(read_serializer.data, status=status.HTTP_201_CREATED, headers=headers)

    @action(detail=True, methods=["post"], url_path="generate-summary")
    def generate_summary(self, request: Request, *args: Any, **kwargs: Any) -> Response:
        """Generate and persist AI summary for the selected consultation."""
        consultation = self.get_object()
        if not consultation.can_generate_summary():
            raise ValidationError({"detail": "Summary cannot be generated for this consultation."})

        ai_service = get_ai_service()
        try:
            summary = ai_service.generate_summary(
                symptoms=consultation.symptoms,
                diagnosis=consultation.diagnosis or None,
            )
        except AISummaryGenerationError as exc:
            logger.exception(
                "Failed to generate AI summary for consultation_id=%s",
                consultation.id,
            )
            raise AIServiceAPIException(detail=str(exc)) from exc

        consultation.ai_summary = summary
        consultation.save(update_fields=["ai_summary", "updated_at"])
        output_serializer = ConsultationSummarySerializer(
            consultation,
            context=self.get_serializer_context(),
        )
        logger.info("AI summary generated: consultation_id=%s", consultation.id)
        return Response(output_serializer.data, status=status.HTTP_200_OK)
