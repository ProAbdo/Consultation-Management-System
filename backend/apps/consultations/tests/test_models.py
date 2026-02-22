"""Model tests for consultations app."""

from __future__ import annotations

import pytest

from apps.consultations.tests.factories import ConsultationFactory


@pytest.mark.django_db
def test_can_generate_summary_true_when_no_existing_summary() -> None:
    """Consultation allows generation when summary is absent."""
    consultation = ConsultationFactory(ai_summary=None, symptoms="Fever and cough")
    assert consultation.can_generate_summary() is True


@pytest.mark.django_db
def test_can_generate_summary_false_when_summary_exists() -> None:
    """Consultation disallows generation when summary already exists."""
    consultation = ConsultationFactory(ai_summary="Already generated.")
    assert consultation.can_generate_summary() is False
