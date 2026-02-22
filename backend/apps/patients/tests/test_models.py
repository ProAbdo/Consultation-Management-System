"""Model tests for patients app."""

from __future__ import annotations

from datetime import date

import pytest

from apps.patients.tests.factories import PatientFactory


@pytest.mark.django_db
def test_patient_age_property() -> None:
    """Patient age property returns expected age."""
    patient = PatientFactory(date_of_birth=date(1990, 5, 20))
    today = date.today()
    expected_age = today.year - 1990 - int((today.month, today.day) < (5, 20))
    assert patient.age == expected_age
