"""Authentication app URLs."""

from __future__ import annotations

from django.urls import path
from rest_framework.authtoken.views import obtain_auth_token

from .views import RegisterAPIView

urlpatterns = [
    path("auth/token/", obtain_auth_token, name="api-token-auth"),
    path("auth/register/", RegisterAPIView.as_view(), name="api-register"),
]

