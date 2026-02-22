"""Factories for consultations tests."""

from __future__ import annotations

import factory

from apps.consultations.models import Consultation
from apps.patients.tests.factories import PatientFactory


class ConsultationFactory(factory.django.DjangoModelFactory):
    """Factory for creating consultation instances in tests."""

    class Meta:
        model = Consultation

    patient = factory.SubFactory(PatientFactory)
    symptoms = factory.Faker("paragraph", nb_sentences=2)
    diagnosis = factory.Faker("sentence")
    ai_summary = None
