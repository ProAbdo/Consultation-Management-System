"""API tests for consultations endpoints."""

from __future__ import annotations

import pytest
from django.test import override_settings
from django.urls import reverse
from rest_framework.authtoken.models import Token
from rest_framework import status
from rest_framework.test import APIClient

from apps.consultations.tests.factories import ConsultationFactory
from apps.patients.tests.factories import PatientFactory


@pytest.fixture
def api_client(django_user_model: type) -> APIClient:
    """Return authenticated DRF API client instance."""
    user = django_user_model.objects.create_user(
        username="consultations_test_user",
        password="consultations_test_password",
    )
    token = Token.objects.create(user=user)
    client = APIClient()
    client.credentials(HTTP_AUTHORIZATION=f"Token {token.key}")
    return client


@pytest.mark.django_db
def test_create_consultation_success(api_client: APIClient) -> None:
    """Create consultation endpoint persists and returns the object."""
    patient = PatientFactory()
    payload = {
        "patient": patient.id,
        "symptoms": "Persistent headache and nausea",
        "diagnosis": "Migraine",
    }

    response = api_client.post(reverse("consultation-list"), payload, format="json")

    assert response.status_code == status.HTTP_201_CREATED
    assert response.data["diagnosis"] == "Migraine"
    assert response.data["patient"]["id"] == patient.id


@pytest.mark.django_db
def test_list_consultations_with_patient_filter(api_client: APIClient) -> None:
    """List consultations supports filtering by patient id."""
    patient_a = PatientFactory()
    patient_b = PatientFactory()
    ConsultationFactory(patient=patient_a)
    ConsultationFactory(patient=patient_b)

    response = api_client.get(reverse("consultation-list"), {"patient": patient_a.id})

    assert response.status_code == status.HTTP_200_OK
    assert response.data["count"] == 1
    assert response.data["results"][0]["patient"]["id"] == patient_a.id


@pytest.mark.django_db
@override_settings(USE_MOCK_AI_SUMMARY=True)
def test_generate_summary_success(api_client: APIClient) -> None:
    """Generate summary action updates consultation with AI content."""
    consultation = ConsultationFactory(ai_summary=None, symptoms="Dry cough and sore throat")

    url = reverse("consultation-generate-summary", kwargs={"pk": consultation.id})
    response = api_client.post(url, {}, format="json")

    assert response.status_code == status.HTTP_200_OK
    assert response.data["ai_summary"] is not None
    assert "Clinical Summary" in response.data["ai_summary"]


@pytest.mark.django_db
def test_generate_summary_not_found(api_client: APIClient) -> None:
    """Generate summary on unknown consultation returns 404 envelope."""
    url = reverse("consultation-generate-summary", kwargs={"pk": 99999})
    response = api_client.post(url, {}, format="json")

    assert response.status_code == status.HTTP_404_NOT_FOUND
    assert response.data["success"] is False


@pytest.mark.django_db
def test_generate_summary_validation_error_when_already_summarized(api_client: APIClient) -> None:
    """Generate summary returns 400 when summary already exists."""
    consultation = ConsultationFactory(ai_summary="Existing summary")
    url = reverse("consultation-generate-summary", kwargs={"pk": consultation.id})

    response = api_client.post(url, {}, format="json")

    assert response.status_code == status.HTTP_400_BAD_REQUEST
    assert response.data["success"] is False


@pytest.mark.django_db
def test_create_consultation_validation_error(api_client: APIClient) -> None:
    """Create consultation validates required symptoms."""
    patient = PatientFactory()
    payload = {"patient": patient.id, "symptoms": "   ", "diagnosis": ""}

    response = api_client.post(reverse("consultation-list"), payload, format="json")

    assert response.status_code == status.HTTP_400_BAD_REQUEST
    assert response.data["success"] is False
