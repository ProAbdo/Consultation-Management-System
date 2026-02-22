"""API tests for patients endpoints."""

from __future__ import annotations

import pytest
from django.urls import reverse
from rest_framework.authtoken.models import Token
from rest_framework import status
from rest_framework.test import APIClient

from apps.patients.tests.factories import PatientFactory


@pytest.fixture
def api_client(django_user_model: type) -> APIClient:
    """Return authenticated DRF API client instance."""
    user = django_user_model.objects.create_user(
        username="patients_test_user",
        password="patients_test_password",
    )
    token = Token.objects.create(user=user)
    client = APIClient()
    client.credentials(HTTP_AUTHORIZATION=f"Token {token.key}")
    return client


@pytest.mark.django_db
def test_create_patient_success(api_client: APIClient) -> None:
    """Create patient endpoint returns 201 and patient data."""
    payload = {
        "full_name": "John Doe",
        "email": "john.doe@example.com",
        "date_of_birth": "1992-04-11",
    }

    response = api_client.post(reverse("patient-list"), payload, format="json")

    assert response.status_code == status.HTTP_201_CREATED
    assert response.data["full_name"] == payload["full_name"]
    assert response.data["email"] == payload["email"]
    assert "age" in response.data


@pytest.mark.django_db
def test_list_patients_with_name_filter(api_client: APIClient) -> None:
    """List patients supports full_name icontains filtering."""
    PatientFactory(full_name="Alice Johnson")
    PatientFactory(full_name="Bob Carter")

    response = api_client.get(reverse("patient-list"), {"full_name": "alice"})

    assert response.status_code == status.HTTP_200_OK
    assert response.data["count"] == 1
    assert response.data["results"][0]["full_name"] == "Alice Johnson"


@pytest.mark.django_db
def test_duplicate_email_rejected(api_client: APIClient) -> None:
    """Duplicate email should return validation error envelope."""
    PatientFactory(email="duplicate@example.com")
    payload = {
        "full_name": "Other User",
        "email": "duplicate@example.com",
        "date_of_birth": "1998-10-10",
    }

    response = api_client.post(reverse("patient-list"), payload, format="json")

    assert response.status_code == status.HTTP_400_BAD_REQUEST
    assert response.data["success"] is False
    assert "email" in str(response.data["error"]["details"]).lower()
