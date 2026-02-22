"""API tests for authentication endpoints."""

from __future__ import annotations

import pytest
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient


@pytest.fixture
def api_client() -> APIClient:
    """Return DRF API client instance."""
    return APIClient()


@pytest.mark.django_db
def test_register_user_success(api_client: APIClient, django_user_model: type) -> None:
    """Register endpoint creates account and returns token."""
    payload = {
        "username": "new_user",
        "password": "StrongPass123!",
    }

    response = api_client.post(reverse("api-register"), payload, format="json")

    assert response.status_code == status.HTTP_201_CREATED
    assert "token" in response.data
    assert response.data["user"]["username"] == payload["username"]
    assert django_user_model.objects.filter(username=payload["username"]).exists()


@pytest.mark.django_db
def test_register_duplicate_username_rejected(
    api_client: APIClient, django_user_model: type
) -> None:
    """Register endpoint rejects duplicate usernames."""
    django_user_model.objects.create_user(username="existing_user", password="StrongPass123!")
    payload = {
        "username": "existing_user",
        "password": "AnotherStrongPass123!",
    }

    response = api_client.post(reverse("api-register"), payload, format="json")

    assert response.status_code == status.HTTP_400_BAD_REQUEST
    assert response.data["success"] is False

